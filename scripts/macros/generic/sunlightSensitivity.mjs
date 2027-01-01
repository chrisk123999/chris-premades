import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, effectUtils, itemUtils, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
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
async function initiative({document, actor, token}) {
    if (!itemUtils.getEquipmentState(document)) return;
    const settings = getConfig(document);
    if ((!settings.allRolls && !settings.check.includes('dex')) || !inLight(settings, token ?? actorUtils.getFirstToken(actor))) return;
    if (settings.confirm) {
        const content = _loc('CHRISPREMADES.Macros.Generic.SunlightSensitivity.ConfirmInitiative', {name: label(settings, document)});
        if (!await dialogUtils.confirm(document.name, content, {userId: queryUtils.firstOwner(actor, true)})) return;
    }
    const effectData = documentUtils.getEffectData(document, {
        identifier: 'sunlightSensitivityInitiative',
        defaults: {
            name: document.name,
            img: document.img,
            duration: {value: 1, units: 'seconds', expiry: 'combatStart'},
            changes: [{key: 'system.attributes.init.roll.mode', type: 'add', value: '-1', phase: 'initial', priority: 20}],
            specialDuration: ['isInitiative']
        }
    });
    await effectUtils.createEffects(actor, [effectData]);
}
async function moved({document, token}) {
    const actor = token?.actor;
    if (!actor) return;
    const settings = getConfig(document);
    const skills = Object.entries(CONFIG.DND5E.skills).filter(([id, skill]) => settings.allRolls || settings.check.includes(skill.ability) || settings.skill.includes(id)).map(([id]) => id);
    const active = skills.length && itemUtils.getEquipmentState(document) && inLight(settings, token);
    const effect = documentUtils.getEffectByIdentifier(actor, 'sunlightSensitivityPassive', {multiple: true}).find(effect => effect.origin === document.uuid);
    if (!active) {
        if (effect) await documentUtils.deleteDocument(effect);
        return;
    }
    if (effect) return;
    const effectData = documentUtils.getEffectData(document, {
        identifier: 'sunlightSensitivityPassive',
        changes: skills.map(id => ({key: 'system.skills.' + id + '.bonuses.passive', type: 'add', value: '-5', phase: 'initial', priority: 20})),
        defaults: {name: document.name, img: document.img}
    });
    await effectUtils.createEffects(actor, [effectData]);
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
 * Gives disadvantage on attacks and the chosen checks and saves while the owner's token stands in the chosen light,
 * and lowers the covered passive scores by 5. Initiative counts as a Dexterity check.
 */
export const sunlightSensitivity = {
    rules: 'all',
    version: '2.2.2',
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
    combat: [
        {
            pass: 'actorPreInitiative',
            macro: initiative,
            priority: 50
        }
    ],
    move: [
        {
            pass: 'actorMoved',
            macro: moved,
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
