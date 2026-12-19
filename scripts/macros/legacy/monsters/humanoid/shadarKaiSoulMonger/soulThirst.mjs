import {actorUtils, dialogUtils, documentUtils, effectUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function thirst({document: item, macroClass: {identifier, source}, workflow}) {
    const downed = workflow.damageList?.filter(ditem => ditem.oldHP > 0 && ditem.newHP === 0 && ditem.actorUuid !== item.actor.uuid);
    if (!downed?.length) return;
    const tempHP = Math.floor(Math.max(...downed.map(ditem => fromUuidSync(ditem.actorUuid).system.attributes.hp.max)) / 2);
    if (tempHP <= item.actor.system.attributes.hp.temp) return;
    const token = actorUtils.getFirstToken(item.actor);
    if (!token || !await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.SoulThirst.Prompt', {amount: tempHP}))) return;
    await workflowUtils.applyDamage([token], tempHP, 'temphp');
    if (actorUtils.getEffectByIdentifier(item.actor, 'soul-thirst')) return;
    const effect = documentUtils.getEffectByIdentifier(item, 'soul-thirst');
    if (!effect) return Logging.addMacroWarning(source, identifier, `Soul Thirst skipped its effect: soul-thirst effect not found. (item) ${item.uuid}`);
    await effectUtils.createEffects(item.actor, [documentUtils.getEffectData(item, {id: effect.id})]);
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
