import {documentUtils, effectUtils, itemUtils, Logging} from '../../../../../proxy.mjs';
async function create({effect, macroClass: {identifier, source}}) {
    const activity = await effectUtils.getOriginActivity(effect);
    if (!activity) return Logging.addMacroWarning(source, identifier, `Hypnotic Gaze failed to find origin activity! (effect) ${effect.uuid}`);
    const extend = itemUtils.getActivityByIdentifier(activity.item, 'hg-extend');
    if (!extend) return Logging.addMacroWarning(source, identifier, `Hypnotic Gaze failed to find extend activity! (item) ${activity.item.uuid} (identifier) hg-extend`);
    await documentUtils.update(extend, {[`flags.${source}.previousHG`]: effect.uuid});
}
async function extend({document: activity, macroClass: {identifier, source}}) {
    const effect = await fromUuid(activity.flags[source]?.previousHG);
    if (!effect) return Logging.addMacroWarning(source, identifier, `Hypnotic Gaze: Extend Duration failed to find the target effect! (activity) ${activity.uuid} (effect) ${activity.flags[source]?.previousHG}`);
    await effectUtils.resetDuration(effect);
}
export const hypnoticGazeEffect = {
    name: 'Hypnotic Gaze',
    version: '2.2.2',
    rules: '2014',
    effect: [
        {
            pass: 'created',
            macro: create,
            priority: 50
        }
    ]
};
export const hypnoticGazeExtend = {
    version: hypnoticGazeEffect.rules,
    rules: hypnoticGazeEffect.rules,
    roll: [
        {
            pass: 'activityRollFinished',
            macro: extend,
            priority: 50
        }
    ]
};
