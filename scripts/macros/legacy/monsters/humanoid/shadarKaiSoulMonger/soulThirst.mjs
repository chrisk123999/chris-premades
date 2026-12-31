import {actorUtils, dialogUtils, documentUtils, effectUtils, workflowUtils} from '../../../../../proxy.mjs';
async function thirst({document: item, workflow}) {
    const downed = workflow.damageList?.filter(ditem => ditem.oldHP > 0 && ditem.newHP === 0 && ditem.actorUuid !== item.actor.uuid);
    if (!downed?.length) return;
    const tempHP = Math.floor(Math.max(...downed.map(ditem => fromUuidSync(ditem.actorUuid).system.attributes.hp.max)) / 2);
    if (tempHP <= item.actor.system.attributes.hp.temp) return;
    const token = actorUtils.getFirstToken(item.actor);
    if (!token || !await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.SoulThirst.Prompt', {amount: tempHP}))) return;
    await workflowUtils.applyDamage([token], tempHP, 'temphp');
    if (actorUtils.getEffectByIdentifier(item.actor, 'soul-thirst')) return;
    const effectData = documentUtils.getEffectData(item, {identifier: 'soul-thirst', required: true});
    if (!effectData) return;
    await effectUtils.createEffects(item.actor, [effectData]);
}
export const soulThirst = {
    name: 'Soul Thirst',
    version: '2.2.2',
    rules: '2014',
    monsterIdentifier: 'shadar-kai-soul-monger',
    roll: [
        {
            pass: 'actorRollFinished',
            macro: thirst,
            priority: 50
        }
    ]
};
