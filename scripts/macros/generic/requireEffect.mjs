import {actorUtils, automationUtils, documentUtils, genericUtils} from '../../proxy.mjs';
async function check({document: activity, workflow}) {
    const {effects, concentrationSpells, invert} = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'requireEffect', configKeys);
    if (!effects.length && !concentrationSpells.length) return;
    const active = effects.some(identifier => actorUtils.getEffectByIdentifier(workflow.actor, identifier)) || [...workflow.actor.concentration?.items ?? []].some(item => concentrationSpells.includes(documentUtils.getIdentifier(item)));
    if (active !== invert) return;
    genericUtils.notify(invert ? 'CHRISPREMADES.Macros.Generic.RequireEffect.Active' : 'CHRISPREMADES.Macros.Generic.RequireEffect.Missing', {type: 'warn', format: {feature: activity.item.name}});
    workflow.aborted = true;
    return true;
}
/**
 * Cancels the activity unless its user has an effect with one of the listed identifiers or is concentrating on one of
 * the listed spells. With Invert on, the activity is canceled while such an effect is active instead.
 */
export const requireEffect = {
    rules: 'all',
    version: '2.2.0',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreItemRoll',
            macro: check,
            priority: 10
        }
    ],
    genericConfig: {
        effects: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RequireEffect.Effects.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RequireEffect.Effects.Hint'
        },
        concentrationSpells: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RequireEffect.ConcentrationSpells.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RequireEffect.ConcentrationSpells.Hint'
        },
        invert: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RequireEffect.Invert.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RequireEffect.Invert.Hint'
        }
    }
};
const configKeys = Object.keys(requireEffect.genericConfig);
