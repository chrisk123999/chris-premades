import {dialogUtils, documentUtils, effectUtils, actorUtils, itemUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function use({workflow}) {
    const target = workflow.targets.documents[0];
    if (!target) return Logging.addMacroWarning('chris-premades', 'awakened-mind', 'No target selected.');
    let failedSave = false;
    const clairvoyant = actorUtils.getItemByIdentifier(workflow.actor, 'clairvoyant-combatant');
    const clairvoyantActivity = clairvoyant ? itemUtils.getActivityByIdentifier(clairvoyant, 'use') : undefined;
    if (clairvoyantActivity && clairvoyant.system.uses.value && await dialogUtils.confirmUseItem(clairvoyant)) {
        const featureWorkflow = await workflowUtils.completeActivityUse(clairvoyantActivity, [target]);
        failedSave = featureWorkflow?.failedSaves.count > 0;
    }
    const [sourceEffect] = await effectUtils.createEffects(workflow.actor, [documentUtils.getEffectData(workflow.activity, {identifier: 'awakenedMind'})]);
    if (!sourceEffect) return;
    const targetData = documentUtils.getEffectData(workflow.activity, {
        identifier: 'awakenedMind',
        changes: failedSave ? ['disadvantage.attack.all', 'grants.advantage.attack.all'].map(key => ({key: 'flags.midi-qol.' + key, type: 'override', value: 'targetId === "' + workflow.token.id + '"', priority: 20})) : []
    });
    await effectUtils.createEffects(target.actor, [targetData], {parentEntity: sourceEffect});
}
export const awakenedMind = {
    name: 'Awakened Mind',
    version: '2.2.2',
    rules: '2024',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ]
};
