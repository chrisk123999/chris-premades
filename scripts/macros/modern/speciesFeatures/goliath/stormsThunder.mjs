import {activityUtils, actorUtils, dialogUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../../proxy.mjs';
const warnings = {
    uses: ctx => `Storm's Thunder skipped with no uses remaining. (activity) ${ctx.activity.uuid}, (attacker) ${ctx.attacker.uuid}`,
    reaction: ctx => `Storm's Thunder skipped on a character with a spent reaction. (activity) ${ctx.activity.uuid}, (attacker) ${ctx.attacker.uuid}`,
    range: ctx => `Storm's Thunder skipped an attacker out of range. (activity) ${ctx.activity.uuid} (self) ${ctx.token.uuid} (attacker) ${ctx.attacker.uuid} (range) ${ctx.range}`
};
async function damaged({document: activity, ditem, macroClass: {identifier, source}, sourceToken: token, workflow}) {
    if (!ditem.isHit || (ditem.oldHP <= ditem.newHP && ditem.oldTempHP <= ditem.newTempHP)) return;
    const ctx = {activity, token, attacker: workflow.tokenDocument};
    const log = msg => Logging.addMacroWarning(source, identifier, msg(ctx));
    if (!activityUtils.checkCosts(activity)) return log(warnings.uses);
    if (actorUtils.hasUsedReaction(activity.actor)) return log(warnings.reaction);
    ctx.range = activityUtils.getRange(activity, {token});
    if (!tokenUtils.isWithinDistance(token, ctx.attacker, ctx.range)) return log(warnings.range);
    const userId = queryUtils.firstOwner(activity.actor, true);
    if (!await dialogUtils.confirm('COMMON.Confirm', _loc('CAT.Dialog.UseOn', {
        target: dialogUtils.getTokenName(ctx.attacker),
        document: activity.item.name
    }), {userId})) return;
    await workflowUtils.syntheticActivityRoll(activity, [ctx.attacker], {userId});
}
export const stormsThunder = {
    name: 'Storm\'s Thunder',
    version: '2.1.12',
    rules: '2024',
    roll: [
        {
            pass: 'targetDamageComplete',
            macro: damaged,
            priority: 350
        }
    ]
};
