import {activityUtils, actorUtils, dialogUtils, itemUtils, Logging, queryUtils, workflowUtils} from '../../../../../proxy.mjs';
async function damaged({document: item, macroClass: {identifier, source}, workflow}) {
    if (!workflow.token || !workflowUtils.isAttackType(workflow, 'attack')) return;
    const dealt = workflow.damageList?.find(ditem => ditem.actorUuid === item.actor.uuid)?.totalDamage ?? 0;
    if (!dealt) return;
    if (actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Invoke Hell: Punishment skipped with a spent reaction. (item) ${item.uuid}, (attacker) ${workflow.token.document.uuid}`);
    const activity = itemUtils.getActivityByIdentifier(item, 'punish');
    if (!activity || !activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Invoke Hell: Punishment skipped without a punish activity or remaining uses. (item) ${item.uuid}`);
    if (!await dialogUtils.confirmUseItem(item, {userId: queryUtils.firstOwner(item.actor, true)})) return;
    const activityData = activity.toObject();
    activityData.damage.parts[0].custom = {enabled: true, formula: String(dealt)};
    await workflowUtils.syntheticActivityDataRoll(activityData, item, [workflow.token.document], {consumeResources: true});
}
export const invokeHellPunishment = {
    name: 'Invoke Hell: Punishment',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'targetRollFinished',
            macro: damaged,
            priority: 100
        }
    ]
};
