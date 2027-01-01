import {automationUtils, constants, dialogUtils, documentUtils, effectUtils, Logging} from '../../proxy.mjs';
function getProficiency(actor, trait, value) {
    switch(trait) {
        case 'abilities': return actor.system.abilities?.[value]?.proficient ?? 0;
        case 'skills':
        case 'tools': return actor.system[trait]?.[value]?.value ?? 0;
        case 'weapons': return Number(actor.system.traits.weaponProf.value.has(value));
    }
    return 0;
}
function getChoices(actor, traits, proficiency, options, limit) {
    return traits.flatMap(trait => options[trait].filter(({value}) => !limit.length || limit.includes(value)).map(({value, label, image}) => ({
        id: trait + '.' + value,
        name: label,
        img: image,
        trait,
        key: value,
        current: getProficiency(actor, trait, value)
    }))).filter(choice => {
        if (proficiency === 'lacking') return choice.current < 1;
        if (proficiency === 'proficient') return choice.current === 1;
        return true;
    });
}
function makeEffect(actor, data, selections) {
    for (const selection of selections) {
        if (selection.trait === 'weapons') {
            data.system.changes.push({key: 'system.traits.weaponProf.value', type: 'add', value: selection.key});
            continue;
        }
        const changes = data.system.changes.filter(c => c.key.includes('{key}'));
        if (changes.length) changes.forEach(c => c.key = c.key.replaceAll('{key}', selection.id));
        else switch (selection.trait) {
            case 'skills':
            case 'tools': data.system.changes.push({key: `system.${selection.id}.value`, type: 'override', value: 1}); break;
            case 'abilities': data.system.changes.push({key: `system.${selection.id}.proficient`, type: 'override', value: 1}); break;
        }
        if (selection.trait === 'tools' && !actor.system.tools?.[selection.key]) {
            data.system.changes.push({
                key: 'system.tools.' + selection.key + '.ability',
                value: CONFIG.DND5E.tools[selection.key].ability,
                priority: 20,
                type: 'override'
            });
        }
    }
    return data;
}
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'proficiencyChoice', configKeys);
    config.count = config.count >= 1 ? config.count : 1;
    if (!config.effect) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'No proficiency effect configured.', {notify: 'warn'});
    const actors = workflow.targets.count ? workflow.targets.documents.map(token => token.actor).filter(Boolean) : [workflow.actor];
    const parentEntity = effectUtils.getConcentrationEffect(workflow.actor, activity.item);
    const options = {skills: constants.skillOptions, tools: constants.toolOptions, abilities: constants.abilityOptions, weapons: constants.weaponOptions};
    for (const actor of actors) {
        const choices = getChoices(actor, config.traits, config.proficiency, options, config.limit);
        if (!choices.length) {
            Logging.addMacroWarning(source, identifier, `Proficiency Choice skipped an actor with no eligible proficiencies. (activity) ${activity.uuid} (actor) ${actor.uuid}`);
            continue;
        }
        const tags = Object.fromEntries(choices.filter(choice => choice.current).map(choice => [choice.id, CONFIG.DND5E.proficiencyLevels[choice.current]]));
        const dialogOptions = {max: config.count, combobox: true, sort: 'alphabetical', tags};
        if (config.count > 1) dialogOptions.maxes = choices.reduce((obj, c) => (obj[c.id] = 1, obj), {});
        const selection = await dialogUtils.selectDocumentDialog(activity.item.name, _loc('CHRISPREMADES.Macros.Generic.ProficiencyChoice.Prompt', {name: actor.name}), choices, dialogOptions);
        if (!selection) continue;
        const selections = config.count == 1 ? [selection] : selection.map(s => s.document);
        const effectData = makeEffect(actor, documentUtils.getEffectData(activity, {id: config.effect}), selections);
        await effectUtils.createEffects(actor, [effectData], {parentEntity});
    }
}
/**
 * Prompts for a skill, tool, weapon or saving throw for each target once the roll finishes, then applies an effect built around the choice.
 * With no targets, the user makes the choice for themselves. A chosen tool the target does not have yet is added with
 * its default ability. The effect ends with the item's concentration when it has one.
 */
export const proficiencyChoice = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Effect.Hint'
        },
        count: {
            default: 1,
            type: 'number',
            category: 'behavior',
            label: 'DND5E.ADVANCEMENT.ItemChoice.FIELDS.choices.label',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Count'
        },
        traits: {
            default: ['skills'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Traits.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Traits.Hint',
            get options() { return [
                {value: 'skills', label: _loc('CHRISPREMADES.Config.Skills')},
                {value: 'tools', label: _loc('CHRISPREMADES.Config.Tools')},
                {value: 'abilities', label: _loc('DND5E.ClassSaves')},
                {value: 'weapons', label: _loc('CHRISPREMADES.Config.Weapon')}
            ]; }
        },
        limit: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Limit.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Limit.Hint',
            get options() { return [...constants.abilityOptions, ...constants.skillOptions, ...constants.toolOptions, ...constants.weaponOptions]; }
        },
        proficiency: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Proficiency.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Proficiency.Hint',
            get options() { return [
                {value: '', label: _loc('CHRISPREMADES.Macros.Generic.Common.All')},
                {value: 'lacking', label: _loc('DND5E.NotProficient')},
                {value: 'proficient', label: _loc('DND5E.Proficient')}
            ]; }
        }
    }
};
const configKeys = Object.keys(proficiencyChoice.genericConfig);
