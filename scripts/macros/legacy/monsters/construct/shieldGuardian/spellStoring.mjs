import {actorUtils, automationUtils, dialogUtils, documentUtils, genericUtils, itemUtils, queryUtils, tokenUtils} from '../../../../../proxy.mjs';
import {releasedActivity, spendStoringSlot, storableSpells, storedSpellActivity} from '../../../../all/equipment/ringOfSpellStoring.mjs';
export function getWearer(guardian) {
    const bound = actorUtils.getItemByIdentifier(guardian, 'bound');
    const target = bound && automationUtils.getConfigValue(bound, 'target');
    if (target) return fromUuidSync(target);
    return canvas.scene?.tokens.find(token => token.actor?.items.some(item => documentUtils.getIdentifier(item) === 'masters-amulet' && itemUtils.getEquipmentState(item) && automationUtils.getConfigValue(item, 'guardian') === guardian.uuid))?.actor;
}
async function store({document: item, workflow}) {
    if (workflow.activity.identifier !== 'store-spell') return;
    const wearer = getWearer(item.actor);
    if (!wearer) {
        genericUtils.notify('CHRISPREMADES.Macros.Legacy.ShieldGuardian.NoWearer', {type: 'warn'});
        return;
    }
    if (documentUtils.getRules(item) === '2024') {
        const wearerToken = actorUtils.getFirstToken(wearer);
        if (!wearerToken || !workflow.token || !tokenUtils.isWithinDistance(workflow.token.document, wearerToken, 5)) {
            genericUtils.notify('CHRISPREMADES.Macros.Legacy.ShieldGuardian.TooFar', {type: 'warn', format: {name: wearer.name}});
            return;
        }
    }
    const spells = storableSpells(wearer, 0, 4);
    if (!spells.length) {
        genericUtils.notify('CHRISPREMADES.Macros.Legacy.ShieldGuardian.NoSpells', {type: 'info', format: {name: wearer.name}});
        return;
    }
    const userId = queryUtils.firstOwner(wearer, true);
    const spell = await dialogUtils.selectDocumentDialog(item.name, 'CHRISPREMADES.Macros.All.RingOfSpellStoring.SelectSpell', spells, {userId, showSpellLevel: true, sort: 'level'});
    if (!spell) return;
    const level = spell.system.level ? await spendStoringSlot(wearer, item.name, spell, 4, userId) : 0;
    if (level === undefined) return;
    const id = foundry.utils.randomID();
    const updates = Object.fromEntries(item.system.activities.filter(activity => activity.flags?.cat?.storedSpell).map(activity => [`system.activities.-=${activity.id}`, null]));
    updates[`system.activities.${id}`] = storedSpellActivity(id, spell, level, {identifier: 'stored-spell', properties: [], flags: {storedSpell: true}});
    await documentUtils.update(item, updates);
    genericUtils.notify('CHRISPREMADES.Macros.Legacy.ShieldGuardian.Stored', {format: {spell: spell.name}});
}
async function release({document: item, workflow}) {
    const activity = releasedActivity(item, workflow);
    if (!activity?.flags?.cat?.storedSpell) return;
    await documentUtils.update(activity.item, {[`system.activities.-=${activity.id}`]: null});
}
const roll = [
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
];
export const shieldGuardianSpellStoring = {
    name: 'Spell Storing',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'shield-guardian',
    roll
};
export const shieldGuardianSpellStoring2024 = {...shieldGuardianSpellStoring, rules: '2024'};
