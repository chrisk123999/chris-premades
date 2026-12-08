import {automationUtils, dialogUtils, documentUtils, effectUtils} from '../../proxy.mjs';
async function effectOriginItem(effect) {
    const origin = await effectUtils.getOrigin(effect);
    if (origin?.documentName === 'Item') return origin;
    if (origin?.item) return origin.item;
}
async function hitDieRoll({document, config, macroClass: {identifier, source}, options}) {
    const isActiveEffect = document.documentType === 'ActiveEffect';
    const origin = isActiveEffect ? await effectOriginItem(document) ?? document : document;
    const settings = automationUtils.getGenericConfigValues(origin, source, identifier, Object.keys(hitDice.genericConfig));
    if (settings.prompt && !await dialogUtils.confirmUseItem(document)) return;
    if (settings.maximize) options.maximize = true;
    if (settings.minimum >= 0) options.minimum = Number.isFinite(options.minimum) ? Math.max(settings.minimum, options.minimum) : settings.minimum;
    if (settings.multiplier >= 0) options.multiplier = Number.isFinite(options.multiplier) ? options.multiplier * settings.multiplier : settings.multiplier;
    if (!options.maximize && settings.modifier && !config.denomination.includes(settings.modifier))
        config.denomination += settings.modifier;
    if (settings.bonus) {
        options.parts ??= [];
        options.parts.push(settings.bonus);
    }
    if (isActiveEffect && settings.singleUse)
        await documentUtils.deleteDocument(document);
}
/**
 * Modifies the hit dice formula. Add roll modifiers, multipliers, a minimum, bonuses, or maximize
 * the base die rather than rolling.
 */
export const hitDice = {
    rules: 'all',
    version: '2.1.13',
    category: 'rolls',
    generic: true,
    documents: ['activeeffect', 'item'],
    hitDie: [
        {
            pass: 'actorSituational',
            macro: hitDieRoll,
            priority: 200
        }
    ],
    genericConfig: {
        prompt: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.PromptToUse'
        },
        modifier: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CAT.MEDKIT.DocProps.Props.RollModifier.Field',
            hint: 'CHRISPREMADES.Macros.Generic.HitDice.Modifier'
        },
        bonus: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CAT.Macros.Summon.HdBonus',
            hint: 'CHRISPREMADES.Macros.Generic.HitDice.Bonus'
        },
        minimum: {
            default: -1,
            type: 'number',
            category: 'behavior',
            label: 'DND5E.ROLL.Range.Minimum',
            hint: 'CHRISPREMADES.Macros.Generic.HitDice.Minimum'
        },
        maximize: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ModifyNextDamage.Maximize',
            hint: 'CHRISPREMADES.Macros.Generic.HitDice.Maxmimize'
        },
        multiplier: {
            default: -1,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Multiplier',
            hint: 'CHRISPREMADES.Macros.Generic.HitDice.Multiplier'
        },
        singleUse: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.HitDice.SingleUse',
            hint: 'CHRISPREMADES.Macros.Generic.HitDice.SingleUseHint'
        }
    }
};
