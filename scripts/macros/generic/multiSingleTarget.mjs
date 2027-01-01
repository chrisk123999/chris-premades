import {activityUtils, actorUtils, automationUtils, dialogUtils, documentUtils, Logging, queryUtils, rollUtils, workflowUtils} from '../../proxy.mjs';
const castAnimations = new Map();
export function resolveCastFormula(formula, castData) {
    if (castData?.castLevel) formula = formula.replaceAll('@item.level', castData.castLevel);
    if (castData?.scaling) formula = formula.replaceAll('@scaling', castData.scaling);
    return formula;
}
function getCantripIncrease({actor, item}) {
    const level = actor.system.cantripLevel?.(item) || actorUtils.getLevelOrCR(actor);
    return Math.floor((level + 1) / 6);
}
async function use({document, workflow}) {
    const activityId = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'activityId');
    if (activityId != workflow.activity.id || !workflow.targets.count) return;
    const configFormula = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'formula');
    const isCantrip = workflow.item.type === 'spell' && workflow.item.system.level === 0;
    const formula = resolveCastFormula(isCantrip ? configFormula.replaceAll('@scaling.increase', getCantripIncrease(workflow)) : configFormula, workflow.castData);
    const bonusKey = 'flags.chris-premades.multiSingleTarget.' + documentUtils.getIdentifier(workflow.item);
    const bonus = actorUtils.getEffects(workflow.actor).filter(effect => effect.active).flatMap(effect => effect.system.changes ?? []).filter(change => change.key === bonusKey).reduce((total, change) => total + (Number(change.value) || 0), 0);
    const totalTargets = (await rollUtils.rollDice(formula, {document: workflow.activity})).total + bonus;
    if (!totalTargets) return;
    const skipDeadAndUnconscious = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'skipDeadAndUnconscious');
    const attackActivityId = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'attackActivityId');
    if (!attackActivityId) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(workflow.item), 'Attack activity not found.', {notify: 'warn'});
    let attackActivity = workflow.item.system.activities.get(attackActivityId);
    if (!attackActivity) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(workflow.item), 'Attack activity not found.', {notify: 'warn'});
    const {animation, options: animationOptions} = automationUtils.getResolvedAnimation(document, 'animation', {source: 'chris-premades', identifier: 'multiSingleTarget'});
    if (animation?.macros?.start) await animation.macros.start(workflow.token.document, animationOptions);
    const reactionItemIdentifiers = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'reactionItemIdentifiers');
    const reactionEffectIdentifiers = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'reactionEffectIdentifiers');
    let remainingAttacks = totalTargets;
    let validTargets = new Set(workflow.targets.documents.filter(token => token.actor));
    const utilityRollAsDamage = workflow.utilityRolls ? automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'utilityRollAsDamage') : false;
    if (utilityRollAsDamage) {
        let total = rollUtils.getRollsTotal(workflow.utilityRolls);
        if (workflowUtils.getWorkflowProperty(workflow, 'maxDamage')) {
            const formula = workflow.utilityRolls.map(r => r.formula).join(' + ');
            total = (await rollUtils.rollDice(formula, {document, options: {maximize: true}}))?.total ?? total;
        }
        const activityData = activityUtils.getDamageModifiedActivityData(attackActivity, total);
        attackActivity = activityUtils.syntheticActivity(activityData, workflow.item);
    }
    const combineAttacks = automationUtils.getGenericConfigValue(document, 'chris-premades', 'multiSingleTarget', 'combineAttacks');
    const rollID = document.uuid + '|' + workflow.id;
    const attackData = {rollID, remainingAttacks};
    const options = {
        spellSlot: false,
        atLevel: workflow.castData?.castLevel,
        options: {workflowOptions: {'chris-premades': {multiSingleTarget: attackData}}}
    };
    if (animation?.macros?.attack) castAnimations.set(rollID, {animation, options: animationOptions});
    while (remainingAttacks > 0 && validTargets.size > 0) {
        const dialogResult = validTargets.size === 1
            ? {result: [{document: validTargets.first(), value: remainingAttacks}], skip: skipDeadAndUnconscious}
            : await dialogUtils.selectTargetDialog(
                workflow.item.name,
                _loc('CHRISPREMADES.Macros.Generic.MultiSingleTarget.Context', {totalTargets: remainingAttacks, skipDeadAndUnconscious}),
                validTargets,
                {
                    type: 'selectAmount',
                    maxAmount: remainingAttacks,
                    requireTotal: true,
                    skipDeadAndUnconscious: skipDeadAndUnconscious,
                    coverToken: workflow.token.document
                }
            );
        if (!dialogResult) break;
        let { result: selection, skip: currentSkip } = dialogResult;
        if (!selection || !selection.length) break;
        for (let s = 0; s < selection.length; s++) {
            const targetDoc = selection[s].document;
            const attacks = selection[s].value;
            if (isNaN(attacks) || attacks === 0) continue;
            if (currentSkip && targetDoc.actor.system.attributes.hp.value <= 0) {
                validTargets = validTargets.filter(t => t.id !== targetDoc.id);
                continue;
            }
            let reacted = false;
            const reactionItems = reactionItemIdentifiers.length ? actorUtils.getCastableSpells(targetDoc.actor, {identifiers: reactionItemIdentifiers}) : [];
            let reactionEffect = reactionEffectIdentifiers.find(identifier => actorUtils.getEffectByIdentifier(targetDoc.actor, identifier));
            if (reactionEffect) {
                reacted = true;
            } else if (!actorUtils.hasUsedReaction(targetDoc.actor) && reactionItems.length) {
                const selectedReactionItem = await dialogUtils.selectDocumentDialog(workflow.item.name, _loc('CHRISPREMADES.Macros.Generic.MultiSingleTarget.Reaction'), reactionItems, {addNoneDocument: true, userId: queryUtils.firstOwner(targetDoc, true)});
                if (selectedReactionItem) {
                    await workflowUtils.completeItemUse(selectedReactionItem, [targetDoc]);
                    reactionEffect = reactionEffectIdentifiers.find(identifier => actorUtils.getEffectByIdentifier(targetDoc.actor, identifier));
                    if (reactionEffect) reacted = true;
                }
            }
            Object.assign(attackData, {reacted, shots: combineAttacks ? attacks : 1});
            if (combineAttacks) {
                attackData.remainingAttacks = remainingAttacks;
                const part = attackActivity.damage.parts[0];
                const activityData = activityUtils.getDamageModifiedActivityData(attackActivity, {number: attacks, denomination: part?.denomination, bonus: part?.bonus});
                await workflowUtils.syntheticActivityDataRoll(activityData, workflow.item, [targetDoc], options);
                remainingAttacks -= attacks;
                if (currentSkip && targetDoc.actor.system.attributes.hp.value <= 0) validTargets = validTargets.filter(t => t.id !== targetDoc.id);
                continue;
            }
            for (let i = 0; i < attacks; i++) {
                if (currentSkip && targetDoc.actor.system.attributes.hp.value <= 0) {
                    validTargets = validTargets.filter(t => t.id !== targetDoc.id);
                    break;
                }
                attackData.remainingAttacks = remainingAttacks;
                if (utilityRollAsDamage) await workflowUtils.syntheticActivityRoll(attackActivity, [targetDoc], options);
                else await workflowUtils.completeActivityUse(attackActivity, [targetDoc], {autoDamage: true, ...options});
                remainingAttacks--;
                if (currentSkip && targetDoc.actor.system.attributes.hp.value <= 0) {
                    validTargets = validTargets.filter(t => t.id !== targetDoc.id);
                    break;
                }
            }
        }
    }
    castAnimations.delete(rollID);
    if (animation?.macros?.end) animation.macros.end(workflow.token.document);
}
async function shoot({workflow}) {
    const {rollID, reacted, shots} = workflow.workflowOptions['chris-premades']?.multiSingleTarget ?? {};
    const cast = castAnimations.get(rollID);
    const targetToken = workflow.targets.documents[0];
    if (!cast || !targetToken?.object) return;
    const missed = reacted || (!!workflow.attackRoll && !workflow.hitTargets.count);
    await targetToken.object.movementAnimationPromise;
    const impacts = Array.from({length: shots}, () => cast.animation.macros.attack(workflow.token.document, targetToken, {missed, waitForImpact: true, ...cast.options}));
    workflowUtils.setWorkflowProperty(workflow, 'multiSingleTargetImpact', Promise.all(impacts));
}
async function shootWithoutAttack({workflow}) {
    if (!workflow.activity.attack) await shoot({workflow});
}
async function impact({workflow}) {
    await workflowUtils.getWorkflowProperty(workflow, 'multiSingleTargetImpact');
}
/**
 * Splits a rolled number of single-target attacks among the activity's targets and rolls the attack activity once per
 * attack. Active effects on the user that add to `flags.chris-premades.multiSingleTarget.<item identifier>` add to the
 * number of attacks.
 * Each target can be offered a reaction spell before its attacks. The rolled attacks carry the
 * `chris-premades.multiSingleTarget` workflow option with the number of attacks remaining.
 * The attack animation starts once the attack roll is final, or right away without one, and the damage waits until the
 * promise of the animation's `attack` macro resolves. That macro receives `waitForImpact`.
 */
export const multiSingleTarget = {
    rules: 'all',
    version: '2.2.2',
    category: 'targeting',
    generic: true,
    documents: ['item'],
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: shootWithoutAttack,
            priority: 90
        },
        {
            pass: 'itemAttackRollComplete',
            macro: shoot,
            priority: 50
        },
        {
            pass: 'itemDamageRollComplete',
            macro: impact,
            priority: 90
        },
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        activityId: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Activity',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.ActivityId.Hint'
        },
        formula: {
            default: '@item.level',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.Formula.Hint'
        },
        skipDeadAndUnconscious: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.SkipDeadAndUnconscious',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.SkipDeadAndUnconscious.Hint'
        },
        attackActivityId: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.AttackActivity',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.AttackActivityId.Hint'
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'magicMissile'
            },
            type: 'selectAnimation',
            category: 'animations',
            inputs: ['sourceToken', 'targetToken', 'options'],
            label: 'CHRISPREMADES.Config.Animation',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.Animation.Hint'
        },
        reactionItemIdentifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.ReactionItemIdentifiers.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.ReactionItemIdentifiers.Hint'
        },
        reactionEffectIdentifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.ReactionEffectIdentifiers.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.ReactionEffectIdentifiers.Hint'
        },
        utilityRollAsDamage: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.UtilityRollAsDamage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.UtilityRollAsDamage.Hint'
        },
        combineAttacks: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.CombineAttacks.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MultiSingleTarget.CombineAttacks.Hint'
        }
    }
};
