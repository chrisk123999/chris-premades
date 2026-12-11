import {actorUtils} from '../../../../../proxy.mjs';
async function weary({workflow}) {
    for (const token of workflow.failedSaves.documents) await actorUtils.addExhaustion(token.actor);
}
export const waveOfWeariness = {
    name: 'Wave of Weariness',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'shadar-kai-soul-monger',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: weary,
            priority: 50
        }
    ]
};
