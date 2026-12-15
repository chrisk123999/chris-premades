import {automationUtils, compendiumUtils, constants, documentUtils, effectUtils, genericUtils, itemUtils, Logging} from '../../../../../proxy.mjs';
async function createItem({macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getConfigValues(workflow.item, Object.keys(minorConjuration.config));
    const data = {
        hint: _loc('CHRISPREMADES.Macros.Modern.TinkersMagic.Prompt'),
        title: workflow.item.name,
        icon: workflow.item.img,
        maxAmount: 1
    };
    if (config.compendium.length) data.packIds = config.compendium.map(c => c.split(':')[1]);
    if (config.nonmagic) genericUtils.setProperty(data, 'lockedFilters.additional.properties', {mgc: -1});
    if (config.itemTypes.length) genericUtils.setProperty(data, 'lockedFilters.types', new Set(config.itemTypes));
    const item = (await compendiumUtils.selectFromCompendiumBrowser('physical', data))?.[0]?.toObject();
    if (!item) return;
    genericUtils.setProperty(item, 'flags.cat.macros.roll', [{identifier: 'minorConjuredItem', rules: minorConjuration.rules, source}]);
    const effect = genericUtils.mergeObject(documentUtils.getBaseEffectData(workflow.activity, {identifier: 'minorConjuration'}), {
        flags: {dae: {expiryMode: 'delete', stackable: 'noneName'}}, showIcon: 0
    });
    const parentEntity = (await effectUtils.createEffects(workflow.actor, [effect]))?.[0];
    if (!parentEntity) return Logging.addMacroWarning(source, identifier, `Minor Conjuration failed to create its parent effect. (activity) ${workflow.activity.uuid} (chosen item) ${item.uuid}`);
    const created = (await itemUtils.createItems(workflow.actor, [item], {parentEntity}))?.[0];
    if (!created) return Logging.addMacroWarning(source, identifier, `Minor Conjuration failed to create an item. (activity) ${workflow.activity.uuid} (chosen item) ${item.uuid}`);
    await MidiQOL.addCardNote(workflow, _loc('CHRISPREMADES.Macros.Legacy.ArtisansBlessing.Note', {actor: workflow.actor.name, item: created.name}));
    await documentUtils.makeDependent(created, [parentEntity]);
}
async function destroyOnDamageDealt({workflow}) {
    if (!workflow.damageList.some(d => d.isHit && d.totalDamage > 0)) return;
    await documentUtils.deleteDocument(workflow.item);
}
export const minorConjuration = {
    name: 'Minor Conjuration',
    version: '2.2.0',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: createItem,
            priority: 50
        }
    ],
    config: {
        compendium: {
            default: [],
            type: 'packOrFolderMultiSelect',
            documentType: 'Item',
            mode: 'pack',
            category: 'behavior',
            label: 'CAT.Settings.Compendiums.Name',
            hint: 'CHRISPREMADES.Macros.Modern.TinkersMagic.CustomCompendium.Hint'
        },
        itemTypes: {
            default: ['consumable', 'container', 'equipment', 'loot', 'tool', 'weapon'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.ItemTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Common.ItemType.Hint',
            get options() { return constants.physicalItemTypes; }
        },
        nonmagic: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Legacy.BlessingOfTheForge.NonmagicalOnly'
        }
    }
};
export const minorConjuredItem = {
    version: minorConjuration.version,
    rules: minorConjuration.rules,
    roll: [
        {
            pass: 'itemCleanup',
            macro: destroyOnDamageDealt,
            priority: 100
        }
    ]
};

