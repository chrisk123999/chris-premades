import {actorUtils, automationUtils, constants, dialogUtils, itemUtils, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
const configKeys = ['lightLevel', 'confirm', 'attack', 'allRolls', 'check', 'save', 'skill', 'tool', 'label'];
function getConfig(document) {
    return automationUtils.getGenericConfigValues(document, 'chris-premades', 'sunlightSensitivity', configKeys);
}
function inLight(config, token) {
    if (!config.lightLevel || !token) return true;
    return tokenUtils.getLightLevel(token) === config.lightLevel;
}
function rollSettings({actor, config, document, options, saveId, skillId, toolId}) {
    if (config.disadvantage || options?.disadvantage || !itemUtils.getEquipmentState(document)) return;
    const settings = getConfig(document);
    const matches = settings.allRolls || (saveId ? settings.save.includes(saveId) : settings.check.includes(config.ability) || settings.skill.includes(skillId) || settings.tool.includes(toolId));
    if (!matches || !inLight(settings, actorUtils.getFirstToken(actor))) return;
    return settings;
}
function label(settings, document) {
    return settings.label ? _loc(settings.label, {name: document.name}) : document.name;
}
function context(data) {
    const settings = rollSettings(data);
    if (!settings?.confirm) return;
    return {label: label(settings, data.document), type: 'disadvantage'};
}
function situational(data) {
    const settings = rollSettings(data);
    if (!settings || settings.confirm) return;
    data.options.disadvantage = true;
}
async function attack({document, workflow}) {
    if (!workflow.token || !workflowUtils.isAttackType(workflow, 'attack') || !itemUtils.getEquipmentState(document)) return;
    const settings = getConfig(document);
    if (!settings.attack || !inLight(settings, workflow.token.document)) return;
    if (settings.confirm) {
        const content = _loc('CHRISPREMADES.Macros.Generic.SunlightSensitivity.Confirm', {name: label(settings, document)});
        if (!await dialogUtils.confirm(document.name, content, {userId: queryUtils.firstOwner(document.actor, true)})) return;
    }
    workflow.tracker.disadvantage.add('sunlightSensitivity', document.name);
}
const rollPass = [
    {
        pass: 'actorContext',
        macro: context,
        priority: 50
    },
    {
        pass: 'actorSituational',
        macro: situational,
        priority: 50
    }
];
/**
 * Gives the owner disadvantage on attack rolls and on the chosen ability checks, saving throws, skill checks and tool
 * checks while it stands in sunlight. With a light level set, it applies only while the owner's token stands in that
 * light. All Rolls covers every ability check, saving throw, skill check and tool check. With confirm on, checks and
 * saves offer disadvantage as a roll option and attacks ask the owner first. With confirm off, disadvantage applies on
 * its own.
 */
export const sunlightSensitivity = {
    rules: 'all',
    version: '2.1.12',
    category: 'rolls',
    generic: true,
    documents: ['activeeffect', 'item'],
    check: rollPass,
    save: rollPass,
    skill: rollPass,
    tool: rollPass,
    roll: [
        {
            pass: 'actorAttackRollConfig',
            macro: attack,
            priority: 50
        }
    ],
    genericConfig: {
        lightLevel: {
            default: 'bright',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.LightLevel.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.LightLevel.Hint',
            get options() { return [
                {label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.LightLevel.Any', value: ''},
                {label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.LightLevel.Bright', value: 'bright'},
                {label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.LightLevel.Dim', value: 'dim'}
            ]; }
        },
        confirm: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.ConfirmOption.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.ConfirmOption.Hint'
        },
        attack: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Attack.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Attack.Hint'
        },
        allRolls: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.AllRolls.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.AllRolls.Hint'
        },
        check: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ContextAdvantage.CheckAbilities',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Check.Hint',
            get options() { return constants.abilityOptions; }
        },
        save: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ContextAdvantage.SaveAbilities',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Save.Hint',
            get options() { return constants.abilityOptions; }
        },
        skill: {
            default: ['prc'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Skills',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Skill.Hint',
            get options() { return constants.skillOptions; }
        },
        tool: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Tools',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Tool.Hint',
            get options() { return constants.toolOptions; }
        },
        label: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ContextAdvantage.Label.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SunlightSensitivity.Label.Hint'
        }
    }
};
