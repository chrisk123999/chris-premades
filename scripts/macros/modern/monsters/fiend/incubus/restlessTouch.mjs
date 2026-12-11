import {documentUtils, effectUtils} from '../../../../../proxy.mjs';
async function damaged({document: item, sourceToken, workflow}) {
    const ditem = workflow.damageList?.find(entry => entry.actorUuid === item.actor.uuid);
    if (!ditem || ditem.oldHP <= 0 || ditem.newHP > 0) return;
    const scene = sourceToken?.parent ?? canvas.scene;
    if (!scene) return;
    await Promise.all(effectUtils.getSceneEffects(scene, 'restlessTouchCurse', {origin: item}).map(effect => documentUtils.deleteDocument(effect)));
}
export const incubusRestlessTouch = {
    name: 'Restless Touch',
    version: '2.1.14',
    rules: '2024',
    monsterIdentifier: 'incubus',
    roll: [
        {
            pass: 'targetRollFinished',
            macro: damaged,
            priority: 50
        }
    ]
};
