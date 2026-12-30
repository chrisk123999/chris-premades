import {documentUtils, effectUtils} from '../../../proxy.mjs';
async function use({workflow}) {
    const savedTargets = workflow.targets.documents.filter(token => token.actor && !workflow.failedSaves.has(token));
    if (!savedTargets.length) return;
    const effectData = documentUtils.getEffectData(workflow.activity, {identifier: 'rayOfEnfeeblementBrief', required: true});
    if (!effectData) return;
    await Promise.all(savedTargets.map(token => effectUtils.createEffects(token.actor, [effectData])));
}
export const rayOfEnfeeblement = {
    name: 'Ray of Enfeeblement',
    version: '2.2.2',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
