import {genericUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
function grappled(workflow) {
    return workflow.token ? tokenUtils.getGrappled(workflow.token.document) : [];
}
async function restrict({document: activity, workflow}) {
    const held = grappled(workflow);
    if (!held.length || workflow.targets.documents.every(target => held.includes(target))) return;
    genericUtils.notify('CHRISPREMADES.Macros.Legacy.Salamander.Grappling', {type: 'warn', format: {feature: activity.item.name}});
    workflow.aborted = true;
    return true;
}
async function autoHit({document: activity, workflow, hitData}) {
    if (hitData.isHit || !grappled(workflow).includes(hitData.target)) return;
    workflowUtils.changeHit(workflow, hitData, true, {document: activity.item});
}
export const salamanderTail = {
    name: 'Tail',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'salamander',
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: restrict,
            priority: 10
        },
        {
            pass: 'activityChangeHit',
            macro: autoHit,
            priority: 50
        }
    ]
};
