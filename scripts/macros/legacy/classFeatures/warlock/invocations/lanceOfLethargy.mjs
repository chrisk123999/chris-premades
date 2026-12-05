import {automationUtils, combatUtils, dialogUtils, documentUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function late({document, macroClass: {identifier, source}, workflow}) {
    if (!workflow.hitTargets.count || !workflow.token) return;
    if (documentUtils.getIdentifier(workflow.activity) !== automationUtils.getConfigValue(document, 'activityIdentifier')) return;
    if (!combatUtils.isOwnTurn(workflow.token.document)) return;
    if (!document.system.uses.value) return Logging.addMacroWarning(source, identifier, `Lance of Lethargy skipped because it has no uses left this turn. (item) ${document.uuid}, (activity) ${workflow.activity.uuid}`);
    const targetToken = workflow.hitTargets.documents[0];
    const selection = await dialogUtils.confirmUseItem(document);
    if (!selection) return;
    await workflowUtils.completeItemUse(document, [targetToken]);
}
export const lanceOfLethargy = {
    name: 'Eldritch Invocations: Lance of Lethargy',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'actorRollFinished',
            macro: late,
            priority: 450
        }
    ],
    config: {
        activityIdentifier: {
            default: 'eldritch-blast-beam',
            type: 'text',
            label: 'CHRISPREMADES.Config.Activity',
            category: 'homebrew'
        }
    }
};
