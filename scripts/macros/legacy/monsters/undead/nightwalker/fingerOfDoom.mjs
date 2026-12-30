import {actorUtils, documentUtils, effectUtils} from '../../../../../proxy.mjs';
async function late({document: activity, workflow}) {
    const effectData = documentUtils.getEffectData(activity.item, {identifier: 'fingerOfDoomParalyzed', required: true});
    if (!effectData) return;
    const targets = workflow.failedSaves.documents.filter(target => !actorUtils.checkTrait(target.actor, 'ci', 'frightened'));
    await Promise.all(targets.map(target => effectUtils.createEffects(target.actor, [effectData])));
}
export const nightwalkerFingerOfDoom = {
    name: 'Finger of Doom',
    version: '2.2.2',
    rules: '2014',
    monsterIdentifier: 'nightwalker',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ]
};
