import {automationUtils, documentUtils, workflowUtils} from '../../../../proxy.mjs';
async function early({document: item, sourceToken, workflow}) {
    if (!workflow.item || !automationUtils.getConfigValue(item, 'spells').includes(documentUtils.getIdentifier(workflow.item))) return;
    await workflowUtils.removeTargets(workflow, [sourceToken]);
}
export const sentrysRest = {
    name: 'Sentry\'s Rest',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'targetPreambleComplete',
            macro: early,
            priority: 50
        }
    ],
    config: {
        spells: {
            default: ['sleep'],
            type: 'selectIdentifiers',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.SpellList',
            hint: 'CHRISPREMADES.Macros.Modern.SentrysRest.Spells.Hint'
        }
    }
};
