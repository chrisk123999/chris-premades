import {actorUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function triggerSurge({document: activity, macroClass: {identifier, source}}) {
    const feature = actorUtils.getItemByIdentifier(activity.actor, 'wild-surge', {type: 'feat'});
    if (!feature) return Logging.addMacroWarning(source, identifier, `Unstable Backlash skipped without a Wild Surge feature. (activity) ${activity.uuid}, (actor) ${activity.actor.uuid}`);
    await workflowUtils.syntheticItemRoll(feature, [], {options: {activityIdentifier: 'wild-surge'}});
}
export const unstableBacklash = {
    name: 'Unstable Backlash',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: triggerSurge,
            priority: 50
        }
    ]
};
