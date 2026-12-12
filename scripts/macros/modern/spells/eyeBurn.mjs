import {activityUtils, actorUtils, automationUtils, dialogUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
const warnings = {
    range: ctx => `Eye Burn skipped for an attacker out of range. (activity) ${ctx.activity.uuid} (attacker) ${ctx.attacker.uuid} (self) ${ctx.self.uuid} (range) ${ctx.range}`,
    sight: ctx => `Eye Burn skipped for an attacker than could not be seen. (activity) ${ctx.activity.uuid} (attacker) ${ctx.attacker.uuid} (self) ${ctx.self.uuid}`
};
async function doBurn({document: activity, macroClass: {identifier, source}, sourceToken, workflow}) {
    if (actorUtils.hasAntimagic(activity.actor)) return;
    if (!workflowUtils.isAttackType(workflow, 'attack')) return;
    if (actorUtils.hasUsedReaction(activity.actor)) return;
    const ctx = {activity, attacker: workflow.tokenDocument, self: sourceToken};
    const log = msg => Logging.addMacroWarning(source, identifier, msg(ctx));
    if (!tokenUtils.canSee(ctx.self, ctx.attacker)) return log(warnings.sight);
    ctx.range = activityUtils.getRange(activity);
    if (!tokenUtils.isWithinDistance(ctx.self, ctx.attacker, ctx.range)) return log(warnings.range);
    const userId = queryUtils.firstOwner(activity.actor, true);
    if (!await dialogUtils.confirmUseItem(activity.item, {userId})) return;
    const options = {};
    if (workflow.actor.system.attributes.senses.blindsight > 0)
        workflowUtils.grantRollModifier(options, 'succeed', workflow.tokenDocument.id, identifier, _loc('DND5E.SenseBlindsight'));
    const roll = await workflowUtils.syntheticActivityRoll(activity, [ctx.attacker], {options, userId});
    if (!roll?.saves.size) return;
    const penalty = automationUtils.getConfigValue(activity.item, 'penalty');
    if (penalty) workflowUtils.addAttackRollPart(workflow, penalty);
}
export const eyeBurn = {
    name: 'Eye Burn',
    version: '2.2.0',
    rules: '2024',
    roll: [
        {
            pass: 'targetPreambleComplete',
            macro: doBurn,
            priority: 400
        }
    ],
    config: {
        penalty: {
            default: '-1d4',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula'
        }
    }
};
