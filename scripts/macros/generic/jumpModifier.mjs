import {automationUtils, combatUtils, documentUtils, tokenUtils} from '../../proxy.mjs';
const configKeys = ['jumpTypes', 'ability', 'multiplier', 'bonus', 'distance', 'oncePerTurn'];
async function modify({document, data}) {
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'jumpModifier', configKeys, {rules: 'all'});
    if (config.jumpTypes.length && !config.jumpTypes.includes(data.jumpType)) return;
    const combatData = data.token ? tokenUtils.getCombatData(data.token) : {inCombat: false};
    const stamps = document.flags['chris-premades']?.jumpModifier ?? [];
    if (config.oncePerTurn && combatUtils.isStampedThisTurn(stamps, data.token.id, combatData)) return;
    if (config.ability) data.formula = data.formula.replaceAll('@abilities.str.', '@abilities.' + config.ability + '.');
    if (Number(config.distance) > 0) data.formula = config.distance + '[feet]';
    if (Number(config.multiplier) > 1) data.formula = config.multiplier + ' * ' + data.formula;
    if (config.bonus) data.formula = data.formula + ' + (' + config.bonus + ')';
    if (config.oncePerTurn && combatData.inCombat) await documentUtils.setFlag(document, 'chris-premades', 'jumpModifier', combatUtils.addTurnStamp(stamps, data.token.id, combatData));
}
/**
 * Changes the distance of the Jump action's jumps while the creature has this item or active effect.
 */
export const jumpModifier = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect', 'item'],
    called: [
        {
            pass: 'actorJump',
            macro: modify,
            priority: 100
        }
    ],
    genericConfig: {
        jumpTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.JumpModifier.JumpTypes.Label',
            hint: 'CHRISPREMADES.Macros.Generic.JumpModifier.JumpTypes.Hint',
            options: [
                {value: 'long-jump', label: 'CHRISPREMADES.Macros.Generic.JumpModifier.LongJump'},
                {value: 'running-high-jump', label: 'CHRISPREMADES.Macros.Generic.JumpModifier.RunningHighJump'},
                {value: 'standing-high-jump', label: 'CHRISPREMADES.Macros.Generic.JumpModifier.StandingHighJump'}
            ]
        },
        ability: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.JumpModifier.Ability.Label',
            hint: 'CHRISPREMADES.Macros.Generic.JumpModifier.Ability.Hint',
            get options() { return [{value: '', label: 'DND5E.AbilityStr'}, ...Object.entries(CONFIG.DND5E.abilities).filter(([key]) => key !== 'str').map(([value, {label}]) => ({value, label}))]; }
        },
        multiplier: {
            default: 1,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.JumpModifier.Multiplier.Label',
            hint: 'CHRISPREMADES.Macros.Generic.JumpModifier.Multiplier.Hint'
        },
        bonus: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.JumpModifier.Bonus.Label',
            hint: 'CHRISPREMADES.Macros.Generic.JumpModifier.Bonus.Hint'
        },
        distance: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.JumpModifier.Distance.Label',
            hint: 'CHRISPREMADES.Macros.Generic.JumpModifier.Distance.Hint'
        },
        oncePerTurn: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.JumpModifier.OncePerTurn.Label',
            hint: 'CHRISPREMADES.Macros.Generic.JumpModifier.OncePerTurn.Hint'
        }
    }
};
