import {dialogUtils, documentUtils, effectUtils, itemUtils, Logging, queryUtils, workflowUtils} from '../../../proxy.mjs';
async function cast({macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'call-lightning') return;
    const concentration = effectUtils.getConcentrationEffect(workflow.actor, workflow.item);
    const bolt = itemUtils.getActivityByIdentifier(workflow.item, 'storm-bolt');
    if (!concentration || !bolt) return Logging.addMacroWarning(source, identifier, `Call Lightning exited early without concentration or its bolt activity. (item) ${workflow.item.uuid} (activity identifier) storm-bolt`);
    const storming = await dialogUtils.confirm(workflow.item.name, 'CHRISPREMADES.Macros.All.CallLightning.Storming', {userId: queryUtils.firstOwner(workflow.actor, true)});
    if (storming) await documentUtils.setFlag(concentration, 'cat', 'castLevelBonus', 1);
    workflowUtils.syntheticActivityRoll(bolt, [], {atLevel: workflowUtils.getCastLevel(workflow) + (storming ? 1 : 0), consumeResources: false, spellSlot: false});
}
export const callLightning = {
    name: 'Call Lightning',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {pass: 'itemRollFinished', macro: cast, priority: 50}
    ]
};
