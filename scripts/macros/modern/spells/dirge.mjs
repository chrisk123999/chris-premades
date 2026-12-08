import {actorUtils, documentUtils, effectUtils, regionUtils} from '../../../proxy.mjs';
async function save({document: item, workflow}) {
    if (workflow.activity.identifier !== 'dirge-save') return;
    const targets = workflow.targets.documents.filter(token => token.actor);
    const savedData = documentUtils.getEffectData(workflow.activity, documentUtils.getEffectByIdentifier(item, 'dirgeSlowed')?.id, {activityUuid: workflow.activity.uuid});
    const failed = targets.filter(token => workflow.failedSaves.has(token));
    if (savedData) await Promise.all(targets.filter(token => !failed.includes(token)).map(token => effectUtils.createEffects(token.actor, [savedData])));
    if (!failed.length || !regionUtils.getPlacedRegions(failed[0].parent, item).some(region => region.flags['chris-premades']?.circleSpell)) return;
    const curseData = documentUtils.getEffectData(workflow.activity, documentUtils.getEffectByIdentifier(item, 'dirgeCurse')?.id, {activityUuid: workflow.activity.uuid});
    for (const token of failed) {
        await actorUtils.addExhaustion(token.actor);
        if (curseData && !actorUtils.getEffectByIdentifier(token.actor, 'dirgeCurse')) await effectUtils.createEffects(token.actor, [curseData]);
    }
}
function preRestCompleted(actor, result, config) {
    const curse = config.type === 'long' && actorUtils.getEffectByIdentifier(actor, 'dirgeCurse');
    if (!curse) return;
    if (!actor.system.attributes.exhaustion) {
        documentUtils.deleteDocument(curse);
        return;
    }
    for (const key of ['system.attributes.hp.value', 'system.attributes.exhaustion']) {
        delete result.updateData[key];
        foundry.utils.deleteProperty(result.updateData, key);
    }
    result.deltas.hitPoints = 0;
    result.dhp = 0;
}
export const dirgeHooks = {preRestCompleted};
export const dirge = {
    name: 'Dirge',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {pass: 'itemRollFinished', macro: save, priority: 50}
    ]
};
