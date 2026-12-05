import {actorUtils, dialogUtils, Logging, queryUtils, workflowUtils} from '../../../../../proxy.mjs';
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    await Promise.all(workflow.targets.documents.map(async t => {
        if (!t.actor) return;
        if (actorUtils.hasUsedReaction(t.actor)) return Logging.addMacroWarning(source, identifier, `Mantle of Inspiration skipped a target with a spent reaction. (activity) ${activity.uuid} (target) ${t.uuid}`);
        if (t.actor.system.attributes.movement.max <= 0) return Logging.addMacroWarning(source, identifier, `Mantle of Inspiration skipped a target with no speed. (activity) ${activity.uuid} (target) ${t.uuid}`);
        const item = activity.item.toObject();
        const userId = queryUtils.firstOwner(t.actor, true);
        if (!await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.All.MantleOfInspiration'), {userId})) return;
        await workflowUtils.syntheticItemDataRoll(item, t.actor, [], {options: {activityIdentifier: 'mantle-move'}, userId});
    }));
}
export const mantleOfInspiration = {
    name: 'Mantle of Inspiration',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
