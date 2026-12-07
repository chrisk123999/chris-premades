import {itemUtils, workflowUtils} from '../../../../proxy.mjs';
async function hit({workflow}) {
    if (!workflow.hitTargets.size) return;
    const activity = itemUtils.getActivityByIdentifier(workflow.item, 'temp-hp');
    if (activity) await workflowUtils.syntheticActivityRoll(activity, [workflow.token.document]);
}
export const hungryJaws = {
    name: 'Hungry Jaws',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: hit,
            priority: 50
        }
    ]
};
