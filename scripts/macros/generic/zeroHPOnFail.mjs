import {workflowUtils} from '../../proxy.mjs';
function damage({workflow, ditem, targetToken}) {
    if (!workflow.failedSaves.documents.some(token => token.id === targetToken.id)) return;
    const hp = targetToken.actor?.system.attributes.hp;
    if (!hp?.value) return;
    workflowUtils.negateDamageItemDamage(ditem);
    workflowUtils.modifyDamageAppliedFlat(ditem, hp.value + (hp.temp ?? 0));
}
async function failed({workflow}) {
    await workflowUtils.dropToZero(workflow.failedSaves.documents);
}
/**
 * Drops each target that fails the activity's save to 0 hit points. A failed target takes no other damage from the
 * activity.
 */
export const zeroHPOnFail = {
    rules: 'all',
    version: '2.2.0',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityDamageComplete',
            macro: damage,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: failed,
            priority: 50
        }
    ]
};
