import {actorUtils, automationUtils, documentUtils, effectUtils, Logging, workflowUtils} from '../../proxy.mjs';
function isAffected(actor, item) {
    return actorUtils.getEffects(actor).some(effect => effect.origin?.startsWith(item.uuid));
}
async function grantImmunity(actor, activity) {
    const effectId = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'effectImmunity', 'effect');
    const effectData = effectId ? documentUtils.getEffectData(activity, effectId) : undefined;
    if (!effectData) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'Configured immunity effect not found.');
        return;
    }
    await effectUtils.createEffects(actor, [effectData]);
}
async function early({document: activity, macroClass: {identifier, source}, workflow}) {
    const {effect: effectId, skipAffected, anySource, handling} = automationUtils.getGenericConfigValues(activity, source, identifier, ['effect', 'skipAffected', 'anySource', 'handling']);
    const immunityUuid = activity.item.effects.get(effectId)?.uuid;
    const isImmunity = effect => anySource ? !!effectId && effect.origin?.endsWith('.ActiveEffect.' + effectId) : effect.origin === immunityUuid;
    const isSkipped = skipAffected ? actor => isAffected(actor, activity.item) : actor => actorUtils.getEffects(actor).some(isImmunity);
    const affected = workflow.targets.documents.filter(token => token.actor && isSkipped(token.actor));
    if (affected.length) switch (handling) {
        case 'adv':
        case 'succeed': return affected.forEach(t =>
            workflowUtils.grantRollModifier(workflow, handling, t.id, identifier, _loc('CHRISPREMADES.Macros.Generic.EffectImmunity.Name'))
        );
        case 'remove': return await workflowUtils.removeTargets(workflow, affected);
    }
}
async function late({document: activity, workflow}) {
    const alwaysImmune = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'effectImmunity', 'alwaysImmune');
    const collection = alwaysImmune ? workflow.targets.documents : workflow.saves.documents;
    for (const token of collection) await grantImmunity(token.actor, activity);
}
async function ended({document: effect}) {
    if (!(effect.parent instanceof Actor)) return;
    const activity = await effectUtils.getOriginActivity(effect);
    if (!activity?.item || isAffected(effect.parent, activity.item)) return;
    await grantImmunity(effect.parent, activity);
}
/**
 * Skips targets that already have an effect from this item, or only the immunity effect with Skip Affected off. With Any
 * Source on, an immunity effect granted by another copy of this item also counts. Targets that succeed on the save gain
 * the chosen immunity effect.
 */
export const effectImmunity = {
    rules: 'all',
    version: '2.1.14',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: early,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ],
    genericConfig: {
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CAT.Config.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.EffectImmunity.Effect.Hint'
        },
        skipAffected: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.SkipAffected.Label',
            hint: 'CHRISPREMADES.Macros.Generic.EffectImmunity.SkipAffected.Hint'
        },
        anySource: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.AnySource.Label',
            hint: 'CHRISPREMADES.Macros.Generic.EffectImmunity.AnySource.Hint'
        },
        alwaysImmune: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.Always',
            hint: 'CHRISPREMADES.Macros.Generic.EffectImmunity.AlwaysHint'
        },
        handling: {
            default: 'remove',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.ImmuneHandling.Label',
            hint: 'CHRISPREMADES.Macros.Generic.EffectImmunity.ImmuneHandling.Hint',
            options: [
                {value: 'adv', label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.ImmuneHandling.Advantage'},
                {value: 'succeed', label: 'CHRISPREMADES.Macros.Generic.ImmuneAutoSucceed.Name'},
                {value: 'remove', label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.ImmuneHandling.Remove'}
            ]
        }
    }
};
/**
 * Grants the origin activity's immunity effect to the creature when this effect ends, unless the creature still has
 * another effect from the same item.
 */
export const effectImmunityEffect = {
    rules: 'all',
    version: effectImmunity.version,
    effect: [
        {
            pass: 'deleted',
            macro: ended,
            priority: 50
        }
    ]
};
