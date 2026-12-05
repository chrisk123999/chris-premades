import {automationUtils, constants, dialogUtils, documentUtils, effectUtils, Logging} from '../../proxy.mjs';
function getChoices(actor, traits, proficiency, options, limit) {
    return traits.flatMap(trait => options[trait].filter(({value}) => !limit.length || limit.includes(value)).map(({value, label, image}) => ({
        id: trait + '.' + value,
        name: label,
        img: image,
        trait,
        key: value,
        current: (trait === 'abilities' ? actor.system.abilities?.[value]?.proficient : actor.system[trait]?.[value]?.value) ?? 0
    }))).filter(choice => {
        if (proficiency === 'lacking') return choice.current < 1;
        if (proficiency === 'proficient') return choice.current === 1;
        return true;
    });
}
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'proficiencyChoice', configKeys);
    if (!config.effect) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'No proficiency effect configured.', {notify: 'warn'});
    const actors = workflow.targets.count ? workflow.targets.documents.map(token => token.actor).filter(Boolean) : [workflow.actor];
    const parentEntity = effectUtils.getConcentrationEffect(workflow.actor, activity.item);
    const options = {skills: constants.skillOptions, tools: constants.toolOptions, abilities: constants.abilityOptions};
    for (const actor of actors) {
        const choices = getChoices(actor, config.traits, config.proficiency, options, config.limit);
        if (!choices.length) {
            Logging.addMacroWarning(source, identifier, `Proficiency Choice skipped an actor with no eligible proficiencies. (activity) ${activity.uuid} (actor) ${actor.uuid}`);
            continue;
        }
        const tags = Object.fromEntries(choices.filter(choice => choice.current).map(choice => [choice.id, CONFIG.DND5E.proficiencyLevels[choice.current]]));
        const selection = await dialogUtils.selectDocumentDialog(activity.item.name, _loc('CHRISPREMADES.Macros.Generic.ProficiencyChoice.Prompt', {name: actor.name}), choices, {combobox: true, sort: 'alphabetical', tags});
        if (!selection) continue;
        const effectData = documentUtils.getEffectData(activity, config.effect);
        effectData.system.changes = effectData.system.changes.map(change => ({...change, key: change.key.replaceAll('{key}', selection.id)}));
        if (selection.trait === 'tools' && !actor.system.tools?.[selection.key]) {
            effectData.system.changes.push({
                key: 'system.tools.' + selection.key + '.ability',
                value: CONFIG.DND5E.tools[selection.key].ability,
                priority: 20,
                type: 'override'
            });
        }
        await effectUtils.createEffects(actor, [effectData], {parentEntity});
    }
}
/**
 * Prompts for a skill, tool or saving throw for each target once the roll finishes, then applies an effect built around the choice.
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
        traits: {
            default: ['skills'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Traits.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Traits.Hint',
            get options() { return [
                {value: 'skills', label: _loc('CHRISPREMADES.Config.Skills')},
                {value: 'tools', label: _loc('CHRISPREMADES.Config.Tools')},
                {value: 'abilities', label: _loc('DND5E.ClassSaves')}
            ]; }
        },
        limit: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Limit.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProficiencyChoice.Limit.Hint',
            get options() { return [...constants.abilityOptions, ...constants.skillOptions, ...constants.toolOptions]; }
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
