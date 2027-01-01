import {documentUtils, effectUtils} from '../../../../../proxy.mjs';
async function use({workflow}) {
    const casterEffectData = documentUtils.getEffectData(workflow.activity, {identifier: 'telepathicSpeech', required: true});
    const targetEffectData = documentUtils.getEffectData(workflow.activity, {identifier: 'telepathicSpeechTarget', required: true});
    if (!casterEffectData || !targetEffectData) return;
    const [effect] = await effectUtils.createEffects(workflow.actor, [casterEffectData]);
    if (!effect) return;
    await Promise.all(workflow.targets.documents.map(async target => await effectUtils.createEffects(target.actor, [targetEffectData], {parentEntity: effect})));
}
export const telepathicSpeech = {
    name: 'Telepathic Speech',
    version: '2.2.2',
    rules: '2014',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ]
};
