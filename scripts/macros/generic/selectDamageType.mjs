import {automationUtils, constants, dialogUtils, documentUtils, tokenUtils} from '../../proxy.mjs';
import {identifiersConfig, matchesItem} from './rollFilter.mjs';
export function rememberCombat(token, document) {
    const scopeId = token ? tokenUtils.getCombatData(token).combatId : null;
    return scopeId ? {remember: 'combat', rememberKey: {scopeId, uuid: document.uuid}} : {};
}
export async function applyDamageType(workflow, type) {
    workflow.damageRolls.forEach(roll => roll.options.type = type);
    await workflow.setDamageRolls(workflow.damageRolls);
    workflow.defaultDamageType = type;
}
// The damage type chosen when the spell was cast, if the item chooses at casting.
export function getCastDamageType(item) {
    return item?.flags['chris-premades']?.selectedDamageType;
}
async function cast({document: item, workflow}) {
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'selectDamageType', configKeys);
    if (!config.atCast || workflow.activity.id !== item.system.activities.contents[0]?.id || config.damageType.length < 2) return;
    const type = await dialogUtils.selectDamageType(config.damageType, item.name, 'CHRISPREMADES.Generic.SelectDamageType') || config.damageType[0];
    await documentUtils.setFlag(item, 'chris-premades', 'selectedDamageType', type);
}
async function damageType({document: item, workflow}) {
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'selectDamageType', configKeys);
    const types = config.damageType.length ? config.damageType : Array.from(workflow.activity.damage?.parts?.[0]?.types ?? []);
    if (types.length < 2) return;
    if (config.atCast) {
        const chosen = getCastDamageType(item);
        if (types.includes(chosen)) return applyDamageType(workflow, chosen);
    }
    const options = config.rememberChoice ? rememberCombat(workflow.token?.document, item) : {};
    await applyDamageType(workflow, await dialogUtils.selectDamageType(types, workflow.item.name, 'CHRISPREMADES.Generic.SelectDamageType', options) || types[0]);
}
async function effectDamageType({document: effect, workflow}) {
    if (effect.documentName !== 'ActiveEffect' || !workflow.damageRolls?.length) return;
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'selectDamageType', configKeys);
    if (!config.damageType.length || !matchesItem(config, workflow)) return;
    const baseType = workflow.damageRolls[0].options.type;
    const type = config.damageType.length === 1 ? config.damageType[0] : await dialogUtils.selectDamageType(config.damageType, workflow.item.name, 'CHRISPREMADES.Generic.SelectDamageType', config.rememberChoice ? rememberCombat(workflow.token?.document, effect) : {}) || config.damageType[0];
    workflow.damageRolls.filter(roll => roll.options.type === baseType).forEach(roll => roll.options.type = type);
    await workflow.setDamageRolls(workflow.damageRolls);
}
function preRollDamage(config, dialog) {
    const activity = config.subject;
    if (!activity?.item?.flags.cat?.macros?.roll?.some(macro => macro.source === 'chris-premades' && macro.identifier === 'selectDamageType')) return;
    if (!activity.damage?.parts?.some(part => part.types.size > 1)) return;
    dialog.configure = false;
    config.isCritical ||= config.midiOptions?.isCritical;
}
export const selectDamageTypeHooks = {preRollDamage};
/**
 * Prompts for a damage type and applies it to every damage roll of the item. No prompt is shown when fewer than two types
 * are available. When a damage part has several types, the system's damage dialog is skipped so only this prompt asks.
 * On an effect, it converts the base damage type of the actor's matching items instead: a single type applies without a
 * prompt.
 */
export const selectDamageType = {
    rules: 'all',
    version: '2.2.0',
    category: 'damage',
    generic: true,
    documents: ['activeeffect', 'item'],
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: cast,
            priority: 45
        },
        {
            pass: 'itemDamageRoll',
            macro: damageType,
            priority: 50
        },
        {
            pass: 'actorDamageRoll',
            macro: effectDamageType,
            priority: 50
        }
    ],
    genericConfig: {
        damageType: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageType',
            hint: 'CHRISPREMADES.Macros.Generic.SelectDamageType.DamageType.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        rememberChoice: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SelectDamageType.RememberChoice.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SelectDamageType.RememberChoice.Hint'
        },
        atCast: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SelectDamageType.AtCast.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SelectDamageType.AtCast.Hint'
        },
        identifiers: identifiersConfig
    }
};
const configKeys = Object.keys(selectDamageType.genericConfig);
