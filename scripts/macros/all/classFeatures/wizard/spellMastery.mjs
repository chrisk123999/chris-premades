import {applications, automationUtils, compendiumUtils, constants, documentUtils, effectUtils, genericUtils, itemUtils, Logging} from '../../../../proxy.mjs';
async function chooseMastery({document: activity, macroClass: {identifier, source}}) {
    const config = automationUtils.getConfigValues(activity.item, Object.keys(spellMastery.config));
    if (!config.levels.length) return Logging.addMacroWarning(source, identifier, `Spell Mastery needs at least one spell level option. (activity) ${activity.uuid}`);
    const options = {};
    const existing = new Set();
    for (const spell of activity.actor.itemTypes.spell) {
        if (spell.system.linkedActivity?.item.uuid === activity.item.uuid) {
            existing.add(spell.system.identifier);
            continue;
        }
        if (spell.system.method !== 'spell') continue;
        if (!config.levels.includes(String(spell.system.level))) continue;
        if (config.activation.length && !config.activation.includes(spell.system.activation.type)) continue;
        if (config.spellLists.length && !config.spellLists.includes(itemUtils.getAdvancementSourceKey(spell))) continue;

        options[spell.system.level] ??= [];
        options[spell.system.level].push(spell);
    }
    if (genericUtils.isEmpty(options)) return Logging.addMacroWarning(source, identifier, `Spell Mastery found no valid spell choices. (activity) ${activity.uuid} (levels) ${config.levels.join(', ')} (lists) ${config.spellLists.join(', ')} (activation) ${config.activation.join(', ')}`);
    const inputs = [['combobox', await Promise.all(Object.entries(options).map(async ([level, list]) => ({
        name: 'spell' + level,
        label: CONFIG.DND5E.spellLevels[level],
        options: {
            maxTotal: 1,
            value: list.find(s => existing.has(s.system.identifier))?.id,
            options: await Promise.all(list.map(async spell => ({
                tag: existing.has(spell.system.identifier) ? _loc('DND5E.Current') : '',
                label: spell.name,
                value: spell.id,
                image: spell.img
            })))
        }
    })))]];
    console.log('DATA', {config, existing, inputs});
    const selections = await applications.DialogApp.dialog(
        activity.item.name,
        'CHRISPREMADES.Macros.All.SpellMastery.Prompt',
        inputs,
        'okCancel'
    );
    if (!selections?.buttons) return;
    const results = Object.values(selections).map(id => activity.actor.items.get(id)).filter(Boolean);
    const updates = activity.item.system.activities.contents.reduce((obj, a) => {
        // eslint-disable-next-line no-undef
        if (a.uuid !== activity.uuid) genericUtils.setProperty(obj, 'system.activities.' + a.id, _del);
        return obj;
    }, {});
    let parent, effect;
    if (config.alwaysPrepared) {
        effect = documentUtils.getBaseEffectData(activity, {name: activity.item.name});
        genericUtils.setProperty(effect, 'flags.dae.stackable', 'noneName');
        parent = (await effectUtils.createEffects(activity.actor, [genericUtils.duplicate(effect)]))?.[0];
        if (!parent) return Logging.addMacroWarning(source, identifier, `Spell Mastery failed to create its parent effect. (activity) ${activity.uuid}`);
        effect.system.changes = [{key: 'system.prepared', type: 'override', value: 2}];
        genericUtils.setProperty(effect, 'flags.dnd5e.dependentOn', parent.uuid);
    }
    await Promise.all(results.map(async spell => {
        const uuid = await compendiumUtils.getSpellUuid(spell.system.identifier) ?? spell.uuid;
        if (!uuid) return Logging.addMacroWarning(source, identifier, `Spell Mastery failed to fetch a chosen spell. (activity) ${activity.uuid} (choice) ${spell.name} (identifier) ${spell.system.identifier}`);
        const _id = foundry.utils.randomID();
        genericUtils.setProperty(updates, 'system.activities.' + _id, {_id, type: 'cast', spell: {uuid, properties: []}});
        if (parent) await itemUtils.enchantItem(spell, genericUtils.duplicate(effect));
    }));
    await documentUtils.update(activity.item, updates);
}
export const spellMastery = {
    name: 'Spell Mastery',
    version: '2.2.0',
    rules: 'all',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: chooseMastery,
            priority: 50
        }
    ],
    config: {
        levels: {
            default: ['1', '2'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.SpellLevel',
            hint: 'CHRISPREMADES.Macros.All.SpellMastery.LevelsHint',
            get options() { return constants.spellSlotOptions; }
        },
        activation: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.All.ReadySpell.ActivationTypes.Label',
            get options() { return constants.activationTypeOptions; }
        },
        spellLists: {
            default: ['class:wizard'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.SpellList',
            get options() { return dnd5e.registry.spellLists.options; }
        },
        alwaysPrepared: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'DND5E.SpellPrepAlways',
            hint: 'CHRISPREMADES.Macros.All.SpellMastery.AlwaysPrepared'
        }
    }
};
