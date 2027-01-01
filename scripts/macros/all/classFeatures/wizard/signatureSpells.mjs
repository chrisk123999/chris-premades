import {automationUtils, compendiumUtils, constants, dialogUtils, documentUtils, effectUtils, genericUtils, itemUtils, Logging} from '../../../../proxy.mjs';
async function chooseSignatures({document: activity, macroClass: {identifier, source}}) {
    const config = automationUtils.getConfigValues(activity.item, Object.keys(signatureSpells.config));
    const choices = activity.item.system.activities.getByType('cast');
    if (!choices.length) return Logging.addMacroWarning(source, identifier, `Signature Spells needs at least one cast activity on the item. (activity) ${activity.uuid}`);
    const existing = new Set();
    const options = activity.actor.itemTypes.spell.filter(s => {
        if (s.system.linkedActivity?.item.uuid === activity.item.uuid) {
            existing.add(s.system.identifier);
            return;
        }
        return s.system.method === 'spell' &&
        s.system.level == config.level &&
        (!config.spellLists.length || config.spellLists.includes(itemUtils.getAdvancementSourceKey(s)));
    });
    if (!options.length) return Logging.addMacroWarning(source, identifier, `Signature Spells found no valid spell choices. (activity) ${activity.uuid} (level) ${config.level} (lists) ${config.spellLists.join(', ')}`);
    const checked = new Set(options.filter(o => existing.has(o.system.identifier)).map(o => o.id));
    const tags = options.reduce((obj, o) => (obj[o.id] = existing.has(o.system.identifier) ? _loc('DND5E.Current') : '', obj), {});
    const selections = await dialogUtils.selectDocumentDialog(
        activity.item.name,
        _loc('CHRISPREMADES.Macros.All.SignatureSpells', {max: choices.length, name: activity.item.name}),
        options,
        {max: choices.length, displayTooltips: true, tags, checked, combobox: true, sort: 'alphabetical'}
    );
    if (!selections?.length) return;
    const updates = {};
    const effect = documentUtils.getEffectData(activity, {identifier: 'signatureSpells', name: activity.item.name});
    genericUtils.setProperty(effect, 'flags.dae.stackable', 'noneName');
    const parent = (await effectUtils.createEffects(activity.actor, [genericUtils.duplicate(effect)]))?.[0];
    if (!parent) return Logging.addMacroWarning(source, identifier, `Signature Spells failed to create its parent effect. (activity) ${activity.uuid}`);
    effect.system.changes = [{key: 'system.prepared', type: 'override', value: 2}];
    genericUtils.setProperty(effect, 'flags.dnd5e.dependentOn', parent.uuid);
    await Promise.all(choices.map(async (cast, i) => {
        const choice = selections[i]?.document;
        const uuid = choice?.system.identifier ? (await compendiumUtils.getSpellUuid(choice.system.identifier) ?? choice?.uuid) : undefined;
        if (choice && !uuid) Logging.addMacroWarning(source, identifier, `Signature Spells failed to fetch a chosen spell. (activity) ${activity.uuid} (choice) ${choice.name} (identifier) ${choice.system.identifier}`);
        genericUtils.setProperty(updates, `system.activities.${cast.id}.spell.uuid`, uuid);
        if (choice) await itemUtils.enchantItem(choice, genericUtils.duplicate(effect));
    }));
    await documentUtils.update(activity.item, updates);
}
export const signatureSpells = {
    name: 'Signature Spells',
    version: '2.2.2',
    rules: 'all',
    notes: 'This automation offers a number of choices equal to the number of cast activities on the item.',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: chooseSignatures,
            priority: 50
        }
    ],
    config: {
        level: {
            default: 3,
            type: 'select',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.MaxLevel',
            get options() { return constants.spellSlotOptions; }
        },
        spellLists: {
            default: ['class:wizard'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.SpellList',
            get options() { return dnd5e.registry.spellLists.options; }
        }
    }
};
