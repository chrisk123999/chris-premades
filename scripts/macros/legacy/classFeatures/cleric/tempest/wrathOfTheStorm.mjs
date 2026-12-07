import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
const warnings = {
    range: ctx => `Wrath of the Storm skipped an attacker out of range. (activity) ${ctx.activity.uuid} (self) ${ctx.token.uuid} (attacker) ${ctx.attacker.uuid} (range) ${ctx.range}`,
    sight: ctx => `Wrath of the Storm skipped an attacker that could not be seen. (activity) ${ctx.activity.uuid} (self) ${ctx.token.uuid} (attacker) ${ctx.attacker.uuid}`
};
async function onHit({document: activity, macroClass: {identifier, source}, sourceToken: token, workflow}) {
    if (!workflow.hitTargets.has(token)) return;
    const attackType = automationUtils.getConfigValue(activity.item, 'attack');
    if (attackType && !workflowUtils.isAttackType(workflow, attackType)) return;
    const ctx = {activity, token, attacker: workflow.tokenDocument};
    const log = msg => Logging.addMacroWarning(source, identifier, msg(ctx));
    if (!activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Wrath of the Storm skipped with no uses remaining. (activity) ${activity.uuid}, (attacker) ${workflow.tokenDocument.uuid}`);
    if (actorUtils.hasUsedReaction(activity.actor)) return Logging.addMacroWarning(source, identifier, `Wrath of the Storm skipped on a character with a spent reaction. (activity) ${activity.uuid}, (attacker) ${workflow.tokenDocument.uuid}`);
    if (!tokenUtils.canSee(token, ctx.attacker)) return log(warnings.sight);
    ctx.range = activityUtils.getRange(activity, {token});
    if (!tokenUtils.isWithinDistance(token, ctx.attacker, ctx.range)) return log(warnings.range);
    const userId = queryUtils.firstOwner(activity.actor, true);
    const types = Array.from(activity.damage.parts.reduce((all, part) => (part.types.forEach(t => all.add(t)), all), new Set()));
    const choice = await dialogUtils.selectDamageType(types, activity.item.name, _loc('CAT.Dialog.UseOn', {
        target: dialogUtils.getTokenName(ctx.attacker),
        document: activity.item.name
    }), {addNo: true, userId});
    if (!choice) return;
    const data = activityUtils.getDamageModifiedActivityData(activity, undefined, {types: [choice]});
    await workflowUtils.syntheticActivityDataRoll(data, activity.item, [ctx.attacker], {userId});
}
export const wrathOfTheStorm = {
    name: 'Wrath of the Storm',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'targetAttackRollComplete',
            macro: onHit,
            priority: 300
        }
    ],
    config: {
        attack: {
            default: 'attack',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
            get options() { return constants.attackTypeOptions; }
        }
    }
};
