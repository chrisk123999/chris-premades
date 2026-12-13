import {automationUtils, compendiumUtils, documentUtils, genericUtils, itemUtils, Logging} from '../../proxy.mjs';
async function removeGranted(item, keep = []) {
    const stale = item.actor.itemTypes.spell.filter(spell => spell.flags['chris-premades']?.grantSpells === item.id && !keep.includes(spell.system.identifier));
    if (stale.length) await documentUtils.deleteEmbeddedDocuments(item.actor, 'Item', stale.map(spell => spell.id));
}
async function grant(document, {identifier, source}, classItem) {
    const {spells, classIdentifier} = automationUtils.getGenericConfigValues(document, 'chris-premades', 'grantSpells', configKeys);
    if (classItem && (!classIdentifier || classItem.system.identifier !== classIdentifier)) return;
    const actor = document.actor;
    const item = document.item ?? document;
    const classLevel = classIdentifier ? actor.classes[classIdentifier]?.system.levels ?? 0 : Infinity;
    const entries = spells.split(',').map(entry => entry.split(':').map(part => part.trim()).reverse());
    const wanted = entries.filter(([spellIdentifier, level = 0]) => spellIdentifier && Number(level) <= classLevel).map(([spellIdentifier]) => spellIdentifier);
    await removeGranted(item, wanted);
    const missing = wanted.filter(spellIdentifier => !actor.itemTypes.spell.some(spell => spell.system.identifier === spellIdentifier && !spell.getFlag('dnd5e', 'cachedFor')));
    const spellDatas = await Promise.all(missing.map(spellIdentifier => compendiumUtils.getSpell(spellIdentifier, {object: true, rules: documentUtils.getRules(item)})));
    missing.filter((spellIdentifier, index) => !spellDatas[index]).forEach(spellIdentifier => Logging.addMacroWarning(source, identifier, `Grant Spells skipped a spell that was not found. (item) ${item.uuid} (spell) ${spellIdentifier}`));
    const items = spellDatas.filter(Boolean).map(spellData => {
        delete spellData._id;
        spellData.system.method = 'spell';
        spellData.system.prepared = 2;
        if (classIdentifier) spellData.system.sourceItem = 'class:' + classIdentifier;
        genericUtils.setProperty(spellData, 'flags.chris-premades.grantSpells', item.id);
        return spellData;
    });
    if (items.length) await itemUtils.createItems(actor, items);
}
async function use({document: activity, macroClass}) {
    await grant(activity, macroClass);
    await documentUtils.setFlag(activity.item, 'chris-premades', 'grantSpells', activity.id);
}
async function created({document: item, macroClass}) {
    await grant(item, macroClass);
}
async function levelChanged({document: item, item: classItem, macroClass}) {
    await grant(item.system.activities.get(item.flags['chris-premades']?.grantSpells) ?? item, macroClass, classItem);
}
async function removed({document: item}) {
    await removeGranted(item);
}
/**
 * Grants the listed spells, always prepared, up to the owner's level in the chosen class. On an activity it grants
 * them when used; on the item when added. Set on the item to update them on level up and remove them on delete.
 */
export const grantSpells = {
    rules: 'all',
    version: '2.2.0',
    category: 'mechanics',
    generic: true,
    documents: ['activity', 'item'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    item: [
        {
            pass: 'created',
            macro: created,
            priority: 50
        },
        {
            pass: 'actorLevelChanged',
            macro: levelChanged,
            priority: 50
        },
        {
            pass: 'deleted',
            macro: removed,
            priority: 50
        }
    ],
    genericConfig: {
        spells: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.GrantSpells.Spells.Label',
            hint: 'CHRISPREMADES.Macros.Generic.GrantSpells.Spells.Hint'
        },
        classIdentifier: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.ClassIdentifier',
            hint: 'CHRISPREMADES.Macros.Generic.GrantSpells.ClassIdentifier.Hint'
        }
    }
};
const configKeys = Object.keys(grantSpells.genericConfig);
