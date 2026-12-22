import {actorUtils, combatUtils, documentUtils, effectUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
const bonusAttacks = ['bonus-melee', 'bonus-ranged'];
const rangedAttacks = ['ranged', 'bonus-ranged'];
async function additionalIdentifiers({document}) {
    return documentUtils.getIdentifier(document);
}
async function range({document, actor, token, activity, workflow}) {
    if (!rangedAttacks.includes(activity.identifier) || workflow.targets.count !== 1 || !token) return;
    if (!workflow.targets.tokens[0] || tokenUtils.isWithinDistance(token, workflow.targets.tokens[0].document, 60)) return;
    if (actorUtils.getItemByIdentifier(actor, 'sharpshooter')) return;
    workflow.tracker.disadvantage.add('psychic-blades', document.name);
}
async function late({document, actor, activity, macroClass: {identifier, source}, token}) {
    if (activity.type !== 'attack') return;
    const effect = documentUtils.getEffectByIdentifier(actor, 'psychicBladesBonus');
    const isBonus = bonusAttacks.includes(activity.identifier);
    if (effect && (isBonus || !effect.active)) await documentUtils.deleteDocument(effect);
    if (isBonus || effect?.active || actorUtils.hasUsedBonusAction(actor) || (token && !combatUtils.isOwnTurn(token))) return;
    const sourceEffect = documentUtils.getEffectByIdentifier(document, 'psychicBladesBonus');
    if (!sourceEffect) return Logging.addMacroWarning(source, identifier, `Psychic Blades exited early with a missing bonus effect on the item. (item) ${document.uuid} (effect identifier) psychicBladesBonus`);
    await effectUtils.createEffects(actor, [documentUtils.getEffectData(document, {id: sourceEffect.id, activityUuid: activity.uuid})]);
}
async function vex({document, workflow}) {
    if (!workflow.hitTargets.count || !workflowUtils.isAttackType(workflow, 'attack')) return;
    const vexActivity = itemUtils.getActivityByIdentifier(document, 'vex');
    if (!vexActivity) return Logging.addMacroWarning('chris-premades', 'psychic-blades', 'Vex activity missing from item.', {notify: 'warn'});
    await workflowUtils.syntheticActivityRoll(vexActivity, [workflow.hitTargets.documents[0]]);
}
export const psychicBlades = {
    name: 'Psychic Blades',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemAttackRollConfig',
            macro: range,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: late,
            priority: 50
        },
        {
            pass: 'itemCleanup',
            macro: vex,
            priority: 300
        }
    ],
    called: [
        {
            pass: 'actorSneakAttackAdditionalIdentifiers',
            macro: additionalIdentifiers,
            priority: 50
        }
    ]
};
