import {actorUtils, dialogUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
async function protect({document: item, macroClass: {identifier, source}, workflow}) {
    if (!workflow.isCritical || workflow.targets.count !== 1 || !workflowUtils.isAttackType(workflow, 'attack')) return;
    if (!itemUtils.getEquipmentState(item)) return;
    const token = actorUtils.getFirstToken(item.actor);
    const target = workflow.targets.documents[0];
    if (!item.system.uses.value) return Logging.addMacroWarning(source, identifier, `Guardian Emblem skipped a critical hit with no uses left. (item) ${item.uuid}, (target) ${target.uuid}`);
    if (!token || (token.inCombat && actorUtils.hasUsedReaction(item.actor))) return Logging.addMacroWarning(source, identifier, `Guardian Emblem skipped a critical hit with no placed token or a spent reaction. (item) ${item.uuid}, (target) ${target.uuid}`);
    if (actorUtils.hasAntimagic(target.actor)) return Logging.addMacroWarning(source, identifier, `Guardian Emblem skipped a target inside an antimagic field. (item) ${item.uuid}, (target) ${target.uuid}`);
    if (token !== target && (!target.object || !tokenUtils.isWithinDistance(token, target, 30) || !tokenUtils.canSee(token, target))) return Logging.addMacroWarning(source, identifier, `Guardian Emblem skipped a target out of range or out of sight. (item) ${item.uuid}, (self) ${token.uuid}, (target) ${target.uuid} (range) 30`);
    const userId = queryUtils.firstOwner(item.actor, true);
    if (!await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Legacy.GuardianEmblem.Protect', {item: item.name, name: target.name}), {userId})) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'protect');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Guardian Emblem exited early because the protect activity is missing. (item) ${item.uuid}`);
    if (!await workflowUtils.syntheticActivityRoll(activity, [target], {consumeResources: true, userId})) return;
    if (token.inCombat) await actorUtils.setReactionUsed(item.actor);
    workflow.isCritical = false;
}
export const guardianEmblem = {
    name: 'Guardian Emblem',
    version: '2.2.1',
    rules: '2014',
    roll: [
        {
            pass: 'sceneAttackRollComplete',
            macro: protect,
            priority: 100,
            canOverlap: true
        }
    ]
};
