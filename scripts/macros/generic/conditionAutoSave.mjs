import {activityUtils, automationUtils, constants, workflowUtils} from '../../proxy.mjs';
async function save({config, options, document, token, saveId}) {
    const {conditions: validConditions, activityIdentifiers, abilities, magical, mode, display} = automationUtils.getGenericConfigValues(document, 'chris-premades', 'conditionAutoSave', configKeys);
    if (!activityIdentifiers.length && !validConditions.length) return;
    const activity = workflowUtils.getSaveSource(config)?.activity;
    if (!activity) return;
    if (abilities.length && !abilities.includes(saveId)) return;
    if (magical && !(activity.item.type === 'spell' || activity.item.system.properties?.has('mgc'))) return;
    if (!activityIdentifiers.includes(activity.identifier)) {
        if (!validConditions.length) return;
        const workflow = workflowUtils.getWorkflow(config.midiOptions?.workflowId);
        const conditions = new Set([...activityUtils.getConditions(activity), ...workflowUtils.getMacroConditions(workflow ?? config)]);
        if (!validConditions.some(condition => conditions.has(condition))) return;
    }
    if (mode === 'advantage') {
        options.advantage = true;
    } else {
        options.minimum = Math.max(options.minimum ?? 0, options.successValue ?? 99);
        options.auto = true;
    }
    if (display) await workflowUtils.completeItemUse(document, [token]);
}
/**
 * Makes the actor automatically succeed on saving throws against activities that apply one of the chosen conditions, or
 * against activities with one of the chosen identifiers. The save's minimum result is raised to its success value. With
 * Mode set to Advantage, those saves have advantage instead.
 */
export const conditionAutoSave = {
    rules: 'all',
    version: '2.1.14',
    category: 'mechanics',
    generic: true,
    documents: ['item'],
    save: [
        {
            pass: 'actorTargetSituational',
            macro: save,
            priority: 25
        }
    ],
    genericConfig: {
        conditions: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Conditions',
            hint: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Conditions.Hint',
            get options() {return constants.statusOptions;}
        },
        activityIdentifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'homebrew',
            label: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.ActivityIdentifiers.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.ActivityIdentifiers.Hint'
        },
        abilities: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Abilities.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Abilities.Hint',
            get options() {return constants.abilityOptions;}
        },
        mode: {
            default: 'succeed',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Mode.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Mode.Hint',
            options: [
                {value: 'succeed', label: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Mode.Succeed'},
                {value: 'advantage', label: 'DND5E.Advantage'}
            ]
        },
        magical: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.Magical',
            hint: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Magical.Hint'
        },
        display: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.Display',
            hint: 'CHRISPREMADES.Macros.Generic.ConditionAutoSave.Display.Hint'
        }
    }
};
const configKeys = Object.keys(conditionAutoSave.genericConfig);
