import {combatUtils, itemUtils, workflowUtils} from '../../../../../proxy.mjs';
async function cast({workflow, document}) {
    if (!workflow.targets.count || !itemUtils.isSpell(workflow.item)) return;
    if (!workflow.actor.statuses.has('invisible')) return;
    if (workflow.token.document.inCombat && !combatUtils.isOwnTurn(workflow.token.document)) return;
    workflow.targets.documents.forEach(token => workflowUtils.grantRollModifier(workflow, 'dis', token.id, 'magical-ambush', document.name));
}
export const magicalAmbush = {
    name: 'Magical Ambush',
    version: '2.1.14',
    rules: '2024',
    roll: [
        {
            pass: 'actorPreambleComplete',
            macro: cast,
            priority: 100
        }
    ]
};
