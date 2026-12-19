import {actorUtils, documentUtils, effectUtils, itemUtils, Logging, rollUtils, workflowUtils} from '../../../proxy.mjs';
async function undead({document: item, workflow}) {
    if (workflow.activity.identifier !== 'blackrazor' || workflow.hitTargets.count !== 1 || !itemUtils.getEquipmentState(item) || actorUtils.hasAntimagic(workflow.hitTargets.documents[0].actor)) return;
    if (actorUtils.typeOrRace(workflow.hitTargets.documents[0].actor) !== 'undead') return;
    await workflow.setDamageRolls([await rollUtils.damageRoll('1d10', workflow.activity, {type: 'healing'})]);
    const backlash = itemUtils.getActivityByIdentifier(item, 'blackrazor-backlash');
    if (backlash) await workflowUtils.syntheticActivityRoll(backlash, [workflow.token.document], {consumeResources: false});
}
async function devour({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'blackrazor' || workflow.hitTargets.count !== 1 || !itemUtils.getEquipmentState(item) || actorUtils.hasAntimagic(workflow.hitTargets.documents[0].actor)) return;
    const [entry] = workflow.damageList ?? [];
    const target = workflow.hitTargets.documents[0].actor;
    if (!entry || entry.newHP || !entry.oldHP || ['construct', 'undead'].includes(actorUtils.typeOrRace(target))) return;
    const maxHP = target.system.attributes.hp.max;
    await workflowUtils.applyDamage([workflow.token.document], maxHP, 'temphp');
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'blackrazorDevoured');
    if (actorUtils.getEffectByIdentifier(workflow.actor, 'blackrazorDevoured')) return;
    if (!sourceEffect) return Logging.addMacroWarning(source, identifier, `Blackrazor skipped Devour Soul with a missing effect on the item. (item) ${item.uuid} (effect identifier) blackrazorDevoured`);
    await effectUtils.createEffects(workflow.actor, [documentUtils.getEffectData(item, {id: sourceEffect.id})]);
}
async function faded({document: effect, ditem}) {
    if (!ditem.newTempHP) await documentUtils.deleteDocument(effect);
}
export const blackrazor = {
    name: 'Blackrazor',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemDamageRollComplete',
            macro: undead,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: devour,
            priority: 50
        }
    ]
};
export const blackrazorDevoured = {
    name: 'Blackrazor: Devoured',
    version: blackrazor.version,
    rules: blackrazor.rules,
    roll: [
        {
            pass: 'targetDamageComplete',
            macro: faded,
            priority: 50
        }
    ]
};
