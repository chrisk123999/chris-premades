import {actorUtils, automationUtils, dialogUtils, documentUtils, effectUtils, genericUtils, itemUtils, Logging, rollUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
function getSpirits(item, max) {
    return Array.from({length: Math.clamp(max, 0, 12)}, (_, i) => itemUtils.getActivityByIdentifier(item, 'spirit-' + (i + 1))).filter(Boolean);
}
async function chooseSpirit(item, spirits) {
    const choice = await dialogUtils.buttonDialog(item.name, _loc('CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Select'), spirits.map(spirit => [spirit.name, spirit.identifier]));
    return spirits.find(spirit => spirit.identifier === choice);
}
async function rollSpirit(item) {
    const die = automationUtils.getConfigValue(item, 'die');
    const count = actorUtils.getItemByIdentifier(item.actor, 'mystical-connection', {type: 'feat'}) ? 2 : 1;
    const totals = [];
    for (let i = 0; i < count; i++) totals.push((await rollUtils.rollDice(die, {document: item, message: true, flavor: item.name})).roll.total);
    const all = getSpirits(item, 12);
    if (count > 1 && totals[0] === totals[1]) return chooseSpirit(item, all);
    const spirits = all.filter(spirit => totals.includes(Number(spirit.identifier.split('-')[1])));
    if (spirits.length < 2) return spirits[0];
    return chooseSpirit(item, spirits);
}
async function channel(item, spirit) {
    const effectData = documentUtils.getBaseEffectData(item, {
        name: `${item.name}: ${spirit.name}`,
        img: spirit.img || item.img,
        origin: item.uuid,
        identifier: 'spiritsFromBeyondChanneled',
        specialDuration: ['shortRest', 'longRest']
    });
    genericUtils.setProperty(effectData, 'flags.chris-premades.spiritsFromBeyond', spirit.identifier);
    await effectUtils.createEffects(item.actor, [effectData]);
}
async function inspired({data, document: item, macroClass: {identifier, source}}) {
    if (data.activity?.activation?.type !== 'bonus') return;
    if (automationUtils.getConfigValue(item, 'prompt') && !await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Channel'))) return;
    const spirit = await rollSpirit(item);
    if (!spirit) return Logging.addMacroWarning(source, identifier, `Spirits from Beyond exited early without a spirit to channel. (item) ${item.uuid}`);
    await channel(item, spirit);
}
async function controlledPre({config, document: activity, macroClass: {identifier, source}}) {
    const max = rollUtils.rollDiceSync(automationUtils.getConfigValue(activity.item, 'die'), {document: activity.item, options: {maximize: true}}).total;
    const spirits = getSpirits(activity.item, max);
    if (!spirits.length) {
        Logging.addMacroWarning(source, identifier, `Controlled Channeling exited early with no spirits up to the die maximum. (item) ${activity.item.uuid} (max) ${max}`);
        return true;
    }
    const spirit = await chooseSpirit(activity.item, spirits);
    if (!spirit) {
        Logging.addMacroWarning(source, identifier, `Controlled Channeling exited early due to a declined spirit prompt. (item) ${activity.item.uuid}`);
        return true;
    }
    workflowUtils.setWorkflowProperty(config.workflow, 'spiritsFromBeyond', spirit.identifier);
}
async function controlled({document: activity, macroClass: {identifier, source}, workflow}) {
    const spirit = itemUtils.getActivityByIdentifier(activity.item, workflowUtils.getWorkflowProperty(workflow, 'spiritsFromBeyond'));
    if (!spirit) return Logging.addMacroWarning(source, identifier, `Controlled Channeling exited early without its chosen spirit. (item) ${activity.item.uuid}`);
    await channel(activity.item, spirit);
}
async function unleashPre({config, document: activity, macroClass: {identifier, source}}) {
    const channeled = actorUtils.getEffectByIdentifier(activity.actor, 'spiritsFromBeyondChanneled', {multiple: true}) ?? [];
    if (!channeled.length) {
        Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.NoSpirits', {notify: 'warn'});
        return true;
    }
    let effect = channeled[0];
    if (channeled.length > 1) {
        const choice = await dialogUtils.buttonDialog(activity.item.name, _loc('CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Unleash'), channeled.map(channeledEffect => [channeledEffect.name, channeledEffect.id]));
        effect = channeled.find(channeledEffect => channeledEffect.id === choice);
    }
    if (!effect) {
        Logging.addMacroWarning(source, identifier, `Unleash exited early due to a declined spirit prompt. (item) ${activity.item.uuid}`);
        return true;
    }
    workflowUtils.setWorkflowProperty(config.workflow, 'spiritsFromBeyond', effect.uuid);
}
async function getSpiritTargets(spirit, target, sourceToken) {
    if (!['spirit-10', 'spirit-11'].includes(spirit.identifier)) return [target];
    const nearby = tokenUtils.findNearby(target, automationUtils.getConfigValue(spirit.item, 'range'));
    let chosen = [];
    if (nearby.length) {
        const selection = await dialogUtils.selectTargetDialog(spirit.item.name, _loc('CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Creatures', {spirit: spirit.name}), nearby, {
            type: 'multiple',
            maxAmount: nearby.length,
            coverToken: target,
            preselected: Object.fromEntries(nearby.map(token => [token.id, token.disposition !== sourceToken.disposition]))
        });
        chosen = selection?.result ?? [];
    }
    return spirit.identifier === 'spirit-10' ? [target, ...chosen] : chosen;
}
async function unleash({document: activity, macroClass: {identifier, source}, workflow}) {
    const target = workflow.targets.documents[0];
    if (!target || !workflow.token) return Logging.addMacroWarning(source, identifier, `Unleash exited early without a target or an active token. (item) ${activity.item.uuid}`);
    const effect = await fromUuid(workflowUtils.getWorkflowProperty(workflow, 'spiritsFromBeyond') ?? '');
    const spirit = effect ? itemUtils.getActivityByIdentifier(activity.item, effect.flags['chris-premades']?.spiritsFromBeyond) : undefined;
    if (!spirit) return Logging.addMacroWarning(source, identifier, `Unleash exited early without locating the channeled spirit. (item) ${activity.item.uuid} (effect) ${effect?.uuid}`);
    if (spirit.identifier === 'spirit-4' && actorUtils.hasUsedReaction(target.actor))
        return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.NoReaction', {notify: 'warn'});
    const targets = await getSpiritTargets(spirit, target, workflow.token.document);
    if (!targets.length) return Logging.addMacroWarning(source, identifier, `Unleash ended without creatures chosen for the spirit. (item) ${activity.item.uuid} (spirit) ${spirit.identifier}`);
    await documentUtils.deleteDocument(effect);
    await workflowUtils.syntheticActivityRoll(spirit, targets, {consumeResources: false, spellSlot: false});
    if (spirit.identifier === 'spirit-4') await actorUtils.setReactionUsed(target.actor);
}
async function shadeEnded({document: effect, macroClass: {identifier, source}, options}) {
    if (options?.existing === 'effect-stacking') return;
    const actor = effectUtils.getActor(effect);
    const token = actor ? actorUtils.getFirstToken(actor) : undefined;
    if (!token) return Logging.addMacroWarning(source, identifier, `Shade exited early without a token for the invisible creature. (effect) ${effect.uuid}`);
    const origin = await effectUtils.getOriginActivity(effect);
    const burst = origin ? itemUtils.getActivityByIdentifier(origin.item, 'shade-burst') : undefined;
    if (!burst) return Logging.addMacroWarning(source, identifier, `Shade exited early without locating its burst activity. (effect) ${effect.uuid}`);
    const nearby = tokenUtils.findNearby(token, 5);
    if (!nearby.length) return;
    await workflowUtils.syntheticActivityRoll(burst, nearby, {consumeResources: false, spellSlot: false});
}
export const spiritsFromBeyond = {
    name: 'Spirits from Beyond',
    version: '2.1.13',
    rules: '2024',
    called: [
        {
            pass: 'actorCreatedBardicInspiration',
            macro: inspired,
            priority: 200
        }
    ],
    config: {
        prompt: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Prompt.Label',
            hint: 'CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Prompt.Hint'
        },
        die: {
            default: '@scale.bard.inspiration',
            type: 'formula',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Formula',
            hint: 'CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Die.Hint'
        },
        range: {
            default: 30,
            type: 'number',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Range',
            hint: 'CHRISPREMADES.Macros.Modern.SpiritsFromBeyond.Range.Hint'
        }
    }
};
export const spiritsFromBeyondControlled = {
    name: spiritsFromBeyond.name,
    version: spiritsFromBeyond.version,
    rules: spiritsFromBeyond.rules,
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: controlledPre,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: controlled,
            priority: 50
        }
    ]
};
export const spiritsFromBeyondUnleash = {
    name: spiritsFromBeyond.name,
    version: spiritsFromBeyond.version,
    rules: spiritsFromBeyond.rules,
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: unleashPre,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: unleash,
            priority: 50
        }
    ]
};
export const spiritsFromBeyondShade = {
    name: spiritsFromBeyond.name,
    version: spiritsFromBeyond.version,
    rules: spiritsFromBeyond.rules,
    effect: [
        {
            pass: 'deleted',
            macro: shadeEnded,
            priority: 50
        }
    ]
};
export const mysticalConnection = {
    name: 'Mystical Connection',
    version: spiritsFromBeyond.version,
    rules: spiritsFromBeyond.rules
};
