import {actorUtils, automationUtils, constants, documentUtils, effectUtils, genericUtils, Logging, rollUtils} from '../../proxy.mjs';
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'abilityDrain', Object.keys(abilityDrain.genericConfig));
    const targets = (workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets).documents.filter(token => token.actor && (!workflow.activity.save || workflow.failedSaves.has(token)));
    if (!targets.length) return;
    if (!config.formula) return Logging.addMacroWarning(source, identifier, `Ability Drain skipped: no drain formula configured. (activity) ${activity.uuid}`, {notify: 'warn'});
    for (const token of targets) {
        const {roll} = await rollUtils.rollDice(config.formula, {document: activity, message: true, flavor: activity.item.name});
        const ability = token.actor.system.abilities[config.ability];
        const drain = Math.min(ability.value, roll.total);
        const effect = documentUtils.getEffectByIdentifier(token.actor, 'abilityDrain', {multiple: true}).find(effect => effect.origin === activity.uuid);
        const key = 'system.abilities.' + config.ability + '.value';
        if (effect) {
            await documentUtils.update(effect, {'system.changes': [{key, type: 'add', value: parseInt(effect.system.changes[0].value) - drain, priority: 20}]});
        } else {
            const effectData = {
                name: activity.item.name,
                img: activity.item.img,
                origin: activity.uuid,
                system: {changes: [{key, type: 'add', value: -drain, priority: 20}]},
                showIcon: 2,
                flags: {cat: {identifier: 'abilityDrain'}}
            };
            if (config.expire !== 'never') genericUtils.setProperty(effectData, 'flags.dae.specialDuration', config.expire === 'short' ? ['shortRest'] : ['longRest']);
            await effectUtils.createEffects(token.actor, [effectData]);
        }
        if (token.actor.system.abilities[config.ability].value <= 0) await actorUtils.applyConditions(token.actor, ['dead'], {overlay: true});
    }
}
/**
 * Lowers an ability score of each hit target, or each target that fails the save, by a rolled amount. Drains stack, and
 * a score of 0 marks the target dead.
 */
export const abilityDrain = {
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
        ability: {
            default: 'str',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Ability',
            hint: 'CHRISPREMADES.Macros.Generic.AbilityDrain.Ability.Hint',
            get options() { return constants.abilityOptions; }
        },
        formula: {
            default: '1d4',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula',
            hint: 'CHRISPREMADES.Macros.Generic.AbilityDrain.Formula.Hint'
        },
        expire: {
            default: 'short',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AbilityDrain.Expire.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AbilityDrain.Expire.Hint',
            options: [
                {value: 'short', label: 'DND5E.REST.Short.Label'},
                {value: 'long', label: 'DND5E.REST.Long.Label'},
                {value: 'never', label: 'CHRISPREMADES.Config.None'}
            ]
        }
    }
};
