import {applyReduction} from './reduceMaxHP.mjs';
import {actorUtils, automationUtils, constants, rollUtils, workflowUtils} from '../../proxy.mjs';
function matchesItem(document, validItems, workflow) {
    return validItems.some(type => {
        switch (type) {
            case 'thisItem': return workflow.item.uuid === (document.documentName === 'ActiveEffect' ? document.parent : document).uuid;
            case 'spell':
            case 'feat': return workflow.item.type === type;
            case 'item': return !['spell', 'feat'].includes(workflow.item.type);
            default: return workflowUtils.isAttackType(workflow, type);
        }
    });
}
async function heal(token, amount, {excessAsTemp, healingType}) {
    if (amount <= 0) return;
    const {effectiveMax, value} = token.actor.system.attributes.hp;
    const excess = excessAsTemp && healingType === 'healing' && !actorUtils.checkTrait(token.actor, 'di', 'healing') ? Math.max(0, amount - Math.max(0, effectiveMax - value)) : 0;
    if (amount > excess) await workflowUtils.applyDamage([token], amount - excess, healingType);
    if (excess) await workflowUtils.applyDamage([token], excess, 'temphp');
}
async function use({document, workflow}) {
    if (!workflow.token || !workflow.damageList?.length) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'lifesteal', configKeys);
    if (document.documentName !== 'Activity' && !matchesItem(document, config.validItems, workflow)) return;
    if (config.criticalOnly && !workflow.isCritical) return;
    const drained = (workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets).documents.flatMap(token => {
        if (!token.actor || (config.checkSaves && !workflow.failedSaves.has(token)) || config.ignoredCreatureTypes.includes(actorUtils.typeOrRace(token.actor))) return [];
        const entry = workflow.damageList.find(ditem => ditem.targetUuid === token.uuid);
        const damage = (entry?.calculatedDamages ?? []).filter(part => !config.damageTypes.length || config.damageTypes.includes(part.type)).reduce((sum, part) => sum + Math.max(0, part.value ?? 0), 0);
        return damage > 0 ? [{token, damage, dealt: Math.min(damage, workflowUtils.getDamageDealt(workflow, token))}] : [];
    });
    if (!drained.length) return;
    if (config.formula) {
        const roll = await rollUtils.rollDice(config.formula, {document});
        if (config.displayFormulaRoll) await roll.toMessage({speaker: ChatMessage.implementation.getSpeaker({token: workflow.token.document}), flavor: (document.item ?? document).name});
        drained.forEach(entry => entry.damage = entry.dealt = roll.total);
    }
    if (config.reduceMaxHP) await Promise.all(drained.map(({token, damage}) => applyReduction(document, token, Math.floor(damage), {cure: config.maxHPCure})));
    await heal(workflow.token.document, Math.floor(drained.reduce((total, {dealt}) => total + dealt, 0) * config.percentage / 100), config);
}
async function actorUse(trigger) {
    if (trigger.document.documentName !== 'Activity') await use(trigger);
}
/**
 * Heals the attacker by a percentage of the damage dealt, or by a formula per target.
 */
export const lifesteal = {
    rules: 'all',
    version: '2.2.1',
    category: 'mechanics',
    generic: true,
    documents: ['activity', 'item', 'activeeffect'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        },
        {
            pass: 'actorRollFinished',
            macro: actorUse,
            priority: 50
        }
    ],
    genericConfig: {
        damageTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.DamageTypes.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        percentage: {
            default: 100,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.Percentage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.Percentage.Hint'
        },
        formula: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.Formula.Hint'
        },
        displayFormulaRoll: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.DisplayFormulaRoll.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.DisplayFormulaRoll.Hint'
        },
        healingType: {
            default: 'healing',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.HealingType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.HealingType.Hint',
            get options() { return constants.healingTypeOptions; }
        },
        excessAsTemp: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.ExcessAsTemp.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.ExcessAsTemp.Hint',
            showIf: config => config.healingType === 'healing'
        },
        criticalOnly: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.CriticalOnly.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.CriticalOnly.Hint'
        },
        checkSaves: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.CheckSaves.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.CheckSaves.Hint'
        },
        ignoredCreatureTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.IgnoredCreatureTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.IgnoredCreatureTypes.Hint',
            get options() { return constants.creatureTypeOptions; }
        },
        reduceMaxHP: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.ReduceMaxHP.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.ReduceMaxHP.Hint'
        },
        maxHPCure: {
            default: 'longRest',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.MaxHPCure.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.MaxHPCure.Hint',
            options: [
                {value: '', label: 'CHRISPREMADES.Config.None'},
                {value: 'shortRest', label: 'DND5E.REST.Short.Label'},
                {value: 'longRest', label: 'DND5E.REST.Long.Label'}
            ],
            showIf: config => config.reduceMaxHP
        },
        validItems: {
            default: ['thisItem'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Lifesteal.ValidItems.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.ValidItems.Hint',
            get options() {
                return [
                    {value: 'thisItem', label: 'CHRISPREMADES.Macros.Generic.Lifesteal.ThisItem'},
                    ...constants.attackTypeOptions,
                    {value: 'spell', label: 'CHRISPREMADES.Macros.Generic.Lifesteal.Spells'},
                    {value: 'feat', label: 'CHRISPREMADES.Macros.Generic.Lifesteal.Features'},
                    {value: 'item', label: 'CHRISPREMADES.Macros.Generic.Lifesteal.Items'}
                ];
            }
        }
    }
};
const configKeys = Object.keys(lifesteal.genericConfig);
