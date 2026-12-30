import {documentUtils, effectUtils} from '../../../../../proxy.mjs';
async function halve({document: activity}) {
    const effectData = documentUtils.getEffectData(activity.item, {identifier: 'elementalRebuke', required: true});
    if (!effectData) return;
    await effectUtils.createEffects(activity.actor, [effectData]);
}
export const elementalRebuke = {
    name: 'Elemental Rebuke',
    version: '2.2.2',
    rules: '2024',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: halve,
            priority: 50
        }
    ]
};
