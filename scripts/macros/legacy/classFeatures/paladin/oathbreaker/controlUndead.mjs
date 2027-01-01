import {actorUtils, automationUtils, documentUtils, effectUtils, workflowUtils} from '../../../../../proxy.mjs';
async function early({document, workflow}) {
    if (!workflow.targets.count) return;
    const classLevels = workflow.actor.classes[automationUtils.getConfigValue(document, 'classIdentifier')]?.system.levels ?? 0;
    const immuneTokens = workflow.targets.documents.filter(token => actorUtils.getLevelOrCR(token.actor) >= classLevels);
    if (!immuneTokens.length) return;
    immuneTokens.forEach(token => workflowUtils.grantRollModifier(workflow, 'succeed', token.id, 'control-undead', _loc('CHRISPREMADES.Macros.Legacy.ControlUndead.InvalidTarget')));
}
async function use({workflow}) {
    const existingEffect = documentUtils.getEffectByIdentifier(workflow.actor, 'controlUndead');
    if (existingEffect) await documentUtils.deleteDocument(existingEffect);
    if (!workflow.failedSaves.count) return;
    const targetToken = workflow.failedSaves.documents[0];
    const casterEffectData = documentUtils.getEffectData(workflow.activity, {identifier: 'controlUndead', required: true});
    const targetEffectData = documentUtils.getEffectData(workflow.activity, {identifier: 'controlUndeadControlled', required: true});
    if (!casterEffectData || !targetEffectData) return;
    const [effect] = await effectUtils.createEffects(workflow.actor, [casterEffectData]);
    if (!effect) return;
    await effectUtils.createEffects(targetToken.actor, [targetEffectData], {parentEntity: effect});
}
export const controlUndead = {
    name: 'Channel Divinity: Control Undead',
    version: '2.2.2',
    rules: '2014',
    roll: [
        {pass: 'itemPreambleComplete', macro: early, priority: 100},
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ],
    config: {
        classIdentifier: {
            default: 'paladin',
            type: 'text',
            label: 'CHRISPREMADES.Config.ClassIdentifier',
            category: 'homebrew'
        }
    }
};
