import {actorUtils, dialogUtils, documentUtils, genericUtils, itemUtils, queryUtils, tokenUtils} from '../../../proxy.mjs';
export function storableSpells(actor, minLevel, maxLevel) {
    return actor.items.filter(item => item.type === 'spell' && item.system.level >= minLevel && item.system.level <= maxLevel && itemUtils.canCast(item));
}
export function spellChallenge(spell) {
    const caster = spell.actor.system;
    const ability = caster.abilities[spell.system.availableAbilities.first() ?? caster.attributes.spellcasting];
    return {attack: ability?.attack.value ?? caster.attributes.spell.attack, save: ability?.dc ?? caster.attributes.spell.dc, override: true};
}
export async function spendStoringSlot(caster, name, spell, maxLevel, userId) {
    const [slot] = await dialogUtils.selectSpellSlots(caster, name, 'CHRISPREMADES.Macros.All.RingOfSpellStoring.SelectSlot', {maxAmount: 1, maxAmountMode: 'count', minLevel: spell.system.level, maxLevel, userId}) || [];
    if (!slot) return;
    const level = slot.key === 'pact' ? caster.system.spells.pact.level : Number(slot.key.replace('spell', ''));
    await actorUtils.spendSpellSlots(caster, slot.key);
    return level;
}
export function storedSpellActivity(id, spell, level, {identifier, properties, flags}) {
    return {
        _id: id,
        type: 'cast',
        name: spell.name,
        img: spell.img,
        identifier,
        activation: {type: spell.system.activation?.type ?? 'action', value: spell.system.activation?.value ?? 1, override: true},
        consumption: {targets: [{type: 'activityUses', value: '1', target: ''}], scaling: {allowed: false, max: ''}, spellSlot: false},
        uses: {spent: 0, max: '1', recovery: []},
        spell: {uuid: spell.uuid, level, spellbook: false, properties, challenge: spellChallenge(spell)},
        flags: {cat: flags}
    };
}
export function releasedActivity(item, workflow) {
    const linked = workflow.item.system.linkedActivity;
    return linked?.item.id === item.id ? linked : undefined;
}
const spellsOf = (actor, capacity) => storableSpells(actor, 1, capacity);
async function chooseCaster(ring, token, capacity) {
    const casters = [ring.actor, ...(token ? tokenUtils.findNearby(token, 5, {disposition: 'all'}).map(nearby => nearby.actor) : [])].filter(actor => actor && spellsOf(actor, capacity).length);
    if (casters.length < 2) return casters[0];
    return await dialogUtils.selectDocumentDialog(ring.name, 'CHRISPREMADES.Macros.All.RingOfSpellStoring.Caster', Array.from(new Set(casters)));
}
async function store({document: ring, workflow}) {
    if (workflow.activity.identifier !== 'store-spell') return;
    const capacity = ring.system.uses.value;
    if (!capacity) {
        genericUtils.notify('CHRISPREMADES.Macros.All.RingOfSpellStoring.Full', {type: 'info'});
        return;
    }
    const caster = await chooseCaster(ring, workflow.token?.document, capacity);
    if (!caster) {
        genericUtils.notify('CHRISPREMADES.Macros.All.RingOfSpellStoring.NoSpells', {type: 'info'});
        return;
    }
    const userId = queryUtils.firstOwner(caster, true);
    const spell = await dialogUtils.selectDocumentDialog(ring.name, 'CHRISPREMADES.Macros.All.RingOfSpellStoring.SelectSpell', spellsOf(caster, capacity), {userId, showSpellLevel: true, sort: 'level'});
    if (!spell) return;
    const level = await spendStoringSlot(caster, ring.name, spell, capacity, userId);
    if (!level) return;
    const id = foundry.utils.randomID();
    const activity = storedSpellActivity(id, spell, level, {identifier: 'stored-spell-' + id.toLowerCase(), properties: ['vocal', 'somatic', 'material'], flags: {storedLevel: level}});
    await documentUtils.update(ring, {[`system.activities.${id}`]: activity, 'system.uses.spent': ring.system.uses.spent + level});
}
async function release({document: ring, workflow}) {
    const activity = releasedActivity(ring, workflow);
    const level = activity?.flags?.cat?.storedLevel;
    if (!level) return;
    await documentUtils.update(activity.item, {[`system.activities.-=${activity.id}`]: null, 'system.uses.spent': Math.max(activity.item.system.uses.spent - level, 0)});
}
export const ringOfSpellStoring = {
    name: 'Ring of Spell Storing',
    version: '2.1.14',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: store,
            priority: 50
        },
        {
            pass: 'actorRollFinished',
            macro: release,
            priority: 60
        }
    ]
};
