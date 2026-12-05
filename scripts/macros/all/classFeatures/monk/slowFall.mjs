import {actorUtils, dialogUtils, Logging, queryUtils, workflowUtils} from '../../../../proxy.mjs';
async function fall({document: activity, ditem, macroClass: {identifier, source}, targetToken}) {
    if (ditem.newHP === ditem.oldHP || !ditem.isHit) return;
    if (!ditem.damages.some(damage => new Set(damage.properties ?? []).has('falling'))) return;
    if (actorUtils.hasUsedReaction(activity.actor)) return Logging.addMacroWarning(source, identifier, `Slow Fall skipped with a spent reaction. (activity) ${activity.uuid} (target) ${targetToken.uuid}`);
    const userId = queryUtils.firstOwner(activity.actor, true);
    if (!await dialogUtils.confirmUseItem(activity.item, {userId})) return;
    const reduction = (await workflowUtils.syntheticActivityRoll(activity, [targetToken], {userId}))?.utilityRoll.total;
    if (!reduction) return;
    workflowUtils.modifyDamageAppliedFlat(ditem, -reduction);
}
export const slowFall = {
    name: 'Slow Fall',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'targetDamageFlatReductions',
            macro: fall,
            priority: 200
        }
    ]
};
