import {activityUtils, actorUtils, dialogUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
function grappled(item) {
    const token = actorUtils.getFirstToken(item.actor);
    return token ? tokenUtils.getGrappled(token) : [];
}
function cover({document: item, workflow, hitData}) {
    const targets = grappled(item);
    if (!targets.length || targets.some(token => token === workflow.token?.document)) return;
    workflowUtils.bonusAC(workflow, hitData, 2, {document: item});
}
async function missed({document: item, macroClass: {identifier, source}, workflow}) {
    const owner = actorUtils.getFirstToken(item.actor);
    if (!owner || !workflow.token || workflow.hitTargets.documents.includes(owner)) return;
    const targets = grappled(item);
    if (!targets.length || targets.includes(workflow.token.document)) return;
    if (actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Meat Shield skipped with a spent reaction. (item) ${item.uuid}, (attacker) ${workflow.token.document.uuid}`);
    const activity = itemUtils.getActivityByIdentifier(item, 'use');
    if (!activity || !activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Meat Shield skipped without its activity or uses. (item) ${item.uuid}`);
    const range = Number(workflow.activity.range?.reach ?? workflow.activity.range?.value ?? 5) || 5;
    const inRange = targets.filter(token => tokenUtils.isWithinDistance(workflow.token.document, token, range));
    if (!inRange.length) return;
    const target = (await dialogUtils.selectTargetDialog(item.name, 'CHRISPREMADES.Macros.Modern.MeatShield.Redirect', inRange, {userId: queryUtils.firstOwner(item.actor, true), buttons: 'yesNo', skipDeadAndUnconscious: false}))?.result;
    if (!target) return;
    if (!await workflowUtils.completeActivityUse(activity, [target])) return;
    await workflowUtils.syntheticActivityRoll(workflow.activity, [target]);
}
export const meatShield = {
    name: 'Meat Shield',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'targetBonusAC',
            macro: cover,
            priority: 50
        },
        {
            pass: 'targetAttackRollComplete',
            macro: missed,
            priority: 50
        }
    ]
};
