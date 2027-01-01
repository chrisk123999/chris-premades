import {actorUtils, automationUtils, constants, documentUtils, effectUtils, Logging} from '../../proxy.mjs';
// TODO can this be done without v13-style temporary active effects?
async function skip({ditem, document, macroClass: {source, identifier}, workflow}) {
    if (!ditem.isHit || !ditem.totalDamage) return;
    const concentration = Array.from(document.actor.concentration?.items ?? []);
    if (!concentration.length) return;
    const config = automationUtils.getGenericConfigValues(document, source, identifier, configKeys);
    if (config.creatureTypes.length && !config.creatureTypes.includes(actorUtils.typeOrRace(workflow.actor))) return;
    if (config.damageSources.length && !config.damageSources.includes(documentUtils.getIdentifier(workflow.item))) return;
    if (config.items.length && !concentration.some(item => config.items.includes(documentUtils.getIdentifier(item)))) return;
    if (config.damageTypes.length && !ditem.calculatedDamages.filter(d => d.value && config.damageTypes.includes(d.type)).length) return;
    if (config.spellSchools.length && !concentration.some(item => item.type === 'spell' && config.spellSchools.includes(item.system.school))) return;
    const effectData = documentUtils.getEffectData(document.item ?? document, {
        identifier: 'skipConcentration',
        defaults: {
            name: document.name,
            img: constants.tempConditionIcon,
            changes: [{key: 'system.attributes.concentration.roll.success', type: 'override', value: true, priority: 20}],
            specialDuration: ['isConcentrationSave']
        }
    });
    const effect = (await effectUtils.createEffects(document.actor, [effectData]))?.[0];
    if (!effect) return Logging.addMacroWarning(source, identifier, `Skip Concentration failed to create its active effect. (document) ${document.uuid}`);
}
/**
 * Grants automatic success on concentration checks triggered by item rolls when the configured conditions are met.
 */
export const skipConcentration = {
    rules: 'all',
    version: '2.2.2',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect', 'activity', 'item'],
    roll: [
        {
            pass: 'targetDamageComplete',
            macro: skip,
            priority: 300
        }
    ],
    genericConfig: {
        items: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SkipConcentration.Items',
            hint: 'CHRISPREMADES.Macros.Generic.Common.Identifier.Hint'
        },
        damageSources: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.SkipConcentration.Ignore'
        },
        damageTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageType',
            hint: 'CHRISPREMADES.Macros.Generic.Common.DamageType.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        spellSchools: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SummonModifier.SpellSchools.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SkipConcentration.School',
            get options() { return constants.spellSchoolOptions; }
        },
        creatureTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Generic.SkipConcentration.Creature',
            get options() { return constants.creatureTypeOptions; }
        }
    }
};
const configKeys = Object.keys(skipConcentration.genericConfig);