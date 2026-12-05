import {activityUtils, actorUtils, automationUtils, constants, DamageBonus, dialogUtils, documentUtils, effectUtils, genericUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
function getDamageConfig(actor, document) {
    const foeSlayer = actorUtils.getItemByIdentifier(actor, 'foe-slayer');
    const source = foeSlayer && automationUtils.getConfigValue(foeSlayer, 'formula') ? foeSlayer : document;
    return automationUtils.getConfigValues(source, ['formula', 'damageType']);
}
function markedEffectData(activity, document, seconds) {
    const animation = automationUtils.getConfigValue(document, 'animation');
    return documentUtils.getBaseEffectData(activity, {
        name: _loc('CHRISPREMADES.Macros.Modern.HuntersMark.Marked'),
        img: document.img,
        origin: document.uuid,
        identifier: 'huntersMarkMarked',
        activityUuid: activity.uuid,
        duration: {value: seconds, units: 'seconds'},
        createAnimation: animation,
        deleteAnimation: animation
    });
}
async function use({document, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'hunters-mark') return;
    if (!workflow.targets.count) {
        await effectUtils.endConcentration(workflow.actor, workflow.item);
        return Logging.addMacroWarning(source, identifier, `Hunter's Mark ended concentration because no target was selected. (activity) ${workflow.activity.uuid}`);
    }
    const concentrationEffect = effectUtils.getConcentrationEffect(workflow.actor, workflow.item);
    const seconds = workflowUtils.getScaledDuration(workflow);
    const casterEffectData = documentUtils.getBaseEffectData(workflow.activity, {
        name: document.name,
        img: document.img,
        origin: document.uuid,
        identifier: 'huntersMark',
        activityUuid: workflow.activity.uuid,
        duration: {value: seconds, units: 'seconds'},
        unhideActivities: ['hunters-mark-move'],
        favoriteActivities: true,
        macros: [{type: 'roll', macros: [{source: 'chris-premades', rules: '2024', identifier: 'hunters-mark-attack'}]}]
    });
    genericUtils.setProperty(casterEffectData, 'flags.chris-premades.huntersMark', {
        targets: workflow.targets.uuids,
        ...getDamageConfig(workflow.actor, document)
    });
    const [casterEffect] = await effectUtils.createEffects(workflow.actor, [casterEffectData], {parentEntity: concentrationEffect});
    if (!casterEffect) return;
    for (const target of workflow.targets.documents) {
        await effectUtils.createEffects(target.actor, [markedEffectData(workflow.activity, document, seconds)], {parentEntity: casterEffect});
    }
    if (concentrationEffect) await documentUtils.update(concentrationEffect, {'duration.value': seconds, 'duration.units': 'seconds'});
}
function isValidTarget(token, marked) {
    return !!token && !marked.includes(token.uuid) && (token.actor?.system.attributes.hp.value ?? 0) > 0;
}
async function selectNewTarget(document, token, range, marked, prefix, {userId} = {}) {
    const candidates = tokenUtils.findNearby(token, range, {disposition: 'enemy', includeIncapacitated: false}).filter(candidate => isValidTarget(candidate, marked));
    if (!candidates.length) return Logging.addMacroWarning('chris-premades', 'hunters-mark', prefix + '.NoTargets', {notify: 'info'});
    const selection = await dialogUtils.selectTargetDialog(document.name, _loc(prefix + '.MoveSelect'), candidates, {userId});
    return selection?.result;
}
async function move({document, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'hunters-mark-move') return;
    const casterEffect = documentUtils.getEffectByIdentifier(workflow.actor, 'huntersMark');
    if (!casterEffect) return Logging.addMacroWarning(source, identifier, `Hunter's Mark skipped moving the mark because the caster effect is missing. (activity) ${workflow.activity.uuid}, (actor) ${workflow.actor.uuid}`);
    const markData = casterEffect.flags['chris-premades'].huntersMark;
    const current = markData.targets.map(uuid => fromUuidSync(uuid)).filter(token => token);
    let previous = current[0];
    if (current.length > 1) {
        const selection = await dialogUtils.selectTargetDialog(document.name, _loc('CHRISPREMADES.Macros.Modern.HuntersMark.Multiple'), current, {skipDeadAndUnconscious: false});
        previous = selection?.result ?? current[0];
    }
    if (previous?.actor) {
        const markedEffect = documentUtils.getEffectByIdentifier(previous.actor, 'huntersMarkMarked');
        if (markedEffect) await documentUtils.deleteDocument(markedEffect);
    }
    let newTarget = workflow.targets.count === 1 ? workflow.targets.documents[0] : undefined;
    if (!isValidTarget(newTarget, markData.targets)) newTarget = await selectNewTarget(document, workflow.token.document, activityUtils.getRange(workflow.activity), markData.targets, 'CHRISPREMADES.Macros.Modern.HuntersMark');
    if (!newTarget) return;
    const targets = markData.targets.filter(uuid => uuid !== previous?.uuid);
    targets.push(newTarget.uuid);
    await documentUtils.setFlag(casterEffect, 'chris-premades', 'huntersMark.targets', targets);
    const effectData = markedEffectData(workflow.activity, document, casterEffect.duration.secondsRemaining);
    await effectUtils.createEffects(newTarget.actor, [effectData], {parentEntity: casterEffect});
}
async function promptMove({document, macroClass: {identifier, source}, token}) {
    if (!automationUtils.getConfigValue(document, 'promptMove')) return;
    const casterEffect = documentUtils.getEffectByIdentifier(document.actor, 'huntersMark');
    if (!casterEffect) return;
    const markedUuids = casterEffect.flags['chris-premades']?.huntersMark?.targets ?? [];
    const marked = markedUuids.map(uuid => fromUuidSync(uuid)).filter(target => target?.actor);
    if (marked.some(target => target.actor.system.attributes.hp.value > 0)) return;
    const activity = itemUtils.getActivityByIdentifier(document, 'hunters-mark-move');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Hunter's Mark skipped the move prompt because the hunters-mark-move activity is missing. (item) ${document.uuid}`);
    const userId = queryUtils.firstOwner(document.actor, true);
    if (!await dialogUtils.confirm(document.name, _loc('CHRISPREMADES.Macros.Modern.HuntersMark.MovePrompt'), {userId})) return;
    const newTarget = await selectNewTarget(document, token, activityUtils.getRange(activity), markedUuids, 'CHRISPREMADES.Macros.Modern.HuntersMark', {userId});
    if (!newTarget) return;
    await workflowUtils.completeActivityUse(activity, [newTarget]);
}
async function damage({document, workflow}) {
    if (!workflow.hitTargets.count || !workflowUtils.isAttackType(workflow, 'attack')) return;
    const markData = document.flags['chris-premades']?.huntersMark;
    if (!markData) return;
    const targets = workflow.hitTargets.documents.filter(token => markData.targets.includes(token.uuid));
    if (!targets.length) return;
    const bonus = new DamageBonus(document, {formula: markData.formula, optional: false, maxTargets: 1, type: markData.damageType});
    bonus.targets = targets;
    return bonus;
}
export const huntersMark = {
    name: 'Hunter\'s Mark',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50},
        {pass: 'itemRollFinished', macro: move, priority: 50}
    ],
    combat: [
        {pass: 'actorTurnStart', macro: promptMove, priority: 50}
    ],
    config: {
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'huntersMark'
            },
            type: 'selectAnimation',
            inputs: ['targetToken'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        },
        promptMove: {
            default: true,
            type: 'checkbox',
            label: 'CHRISPREMADES.Config.PromptMove',
            category: 'mechanics'
        },
        formula: {
            default: '1d6',
            type: 'formula',
            label: 'CHRISPREMADES.Config.Formula',
            category: 'homebrew'
        },
        damageType: {
            default: 'force',
            type: 'select',
            label: 'CHRISPREMADES.Config.DamageType',
            category: 'homebrew',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
export const huntersMarkAttack = {
    name: 'Hunter\'s Mark: Attack',
    version: '2.0.0',
    rules: '2024',
    roll: [
        {pass: 'actorOptionalBonusDamage', phase: 'postResult', macro: damage, priority: 250}
    ]
};
