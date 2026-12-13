import {documentUtils, effectUtils, workflowUtils} from '../../proxy.mjs';
async function targeted({document: effect, sourceToken, workflow}) {
    if (!workflow.activity?.save || workflow.item?.type !== 'spell') return;
    if (!effectUtils.isFromActor(effect, workflow.actor)) return;
    workflowUtils.grantRollModifier(workflow, 'dis', sourceToken.id, 'source-save-disadvantage', effect.name);
    await documentUtils.deleteDocument(effect);
}
/**
 * The effect's bearer has disadvantage on its next save against a spell from the creature that applied the effect. The
 * effect then ends.
 */
export const sourceSaveDisadvantage = {
    rules: 'all',
    version: '2.2.0',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect'],
    roll: [
        {
            pass: 'targetPreambleComplete',
            macro: targeted,
            priority: 55
        }
    ]
};
