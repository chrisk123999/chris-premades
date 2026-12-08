import {actorUtils, documentUtils} from '../../../../proxy.mjs';
async function revert({workflow}) {
    await Promise.all(actorUtils.getEffectByIdentifier(workflow.actor, 'shifting', {multiple: true}).map(effect => documentUtils.deleteDocument(effect)));
}
export const shiftingRevert = {
    name: 'Shifting: Revert',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: revert,
            priority: 50
        }
    ]
};
