import {actorUtils, automationUtils, documentUtils, effectUtils, genericUtils, Logging, workflowUtils} from '../../proxy.mjs';
function isAffected(actor, item) {
    return actorUtils.getEffects(actor).some(effect => effect.origin?.startsWith(item.uuid));
}
const configKeys = ['effect', 'skipAffected', 'anySource', 'handling'];
async function grantImmunity(activity, actors) {
    if (!actors.length) return;
    const {effect: effectId, untilLongRest} = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'effectImmunity', ['effect', 'untilLongRest']);
    const duration = untilLongRest ? activity.item.effects.get(effectId)?.toObject().duration : undefined;
    const effectData = documentUtils.getEffectData(activity, {id: effectId, duration});
    if (!effectData) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'Configured immunity effect not found.');
        return;
    }
    for (const actor of actors) await effectUtils.createEffects(actor, [effectData]);
    if (untilLongRest) await track(activity, actors, effectData.origin);
}
async function track(activity, actors, immunity) {
    const uuids = actors.map(actor => actor.uuid);
    const tracker = documentUtils.getEffectByIdentifier(activity.actor, 'effectImmunityTracker', {multiple: true}).find(effect => effect.origin === activity.uuid);
    if (tracker) {
        const tracked = new Set([...tracker.flags['chris-premades'].effectImmunity.actors, ...uuids]);
        await documentUtils.setFlag(tracker, 'chris-premades', 'effectImmunity.actors', [...tracked]);
        return;
    }
    const effectData = documentUtils.getEffectData(activity.item, {
        identifier: 'effectImmunityTracker',
        origin: activity.uuid,
        defaults: {
            specialDuration: ['longRest'],
            macros: [{type: 'effect', macros: [{source: 'chris-premades', rules: 'all', identifier: 'effectImmunityTracker'}]}]
        }
    });
    genericUtils.setProperty(effectData, 'flags.chris-premades.effectImmunity', {actors: uuids, immunity});
    genericUtils.setProperty(effectData, 'flags.dae.expiryMode', 'delete');
    await effectUtils.createEffects(activity.actor, [effectData]);
}
function immuneTargets(activity, workflow, {effect: effectId, skipAffected, anySource}) {
    const immunityUuid = activity.item.effects.get(effectId)?.uuid;
    const isImmunity = effect => anySource ? !!effectId && effect.origin?.endsWith('.ActiveEffect.' + effectId) : effect.origin === immunityUuid;
    const isSkipped = skipAffected ? actor => isAffected(actor, activity.item) : actor => actorUtils.getEffects(actor).some(isImmunity);
    return workflow.targets.documents.filter(token => token.actor && isSkipped(token.actor));
}
async function removeImmune({document: activity, macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, source, identifier, configKeys);
    if (config.handling !== 'remove') return;
    const affected = immuneTargets(activity, workflow, config);
    if (affected.length) await workflowUtils.removeTargets(workflow, affected);
}
async function early({document: activity, macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, source, identifier, configKeys);
    if (!['adv', 'succeed'].includes(config.handling)) return;
    immuneTargets(activity, workflow, config).forEach(token =>
        workflowUtils.grantRollModifier(workflow, config.handling, token.id, identifier, _loc('CHRISPREMADES.Macros.Generic.EffectImmunity.Name'))
    );
}
async function late({document: activity, workflow}) {
    const alwaysImmune = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'effectImmunity', 'alwaysImmune');
    const collection = alwaysImmune ? workflow.targets.documents : workflow.saves.documents;
    await grantImmunity(activity, collection.map(token => token.actor));
}
async function trackerEnded({document: effect}) {
    const {actors, immunity} = effect.flags['chris-premades'].effectImmunity;
    await Promise.all(actors.map(uuid => fromUuidSync(uuid, {strict: false})).filter(actor => actor).map(async actor => {
        const ids = actor.effects.filter(immunityEffect => immunityEffect.origin === immunity).map(immunityEffect => immunityEffect.id);
        if (ids.length) await documentUtils.deleteEmbeddedDocuments(actor, 'ActiveEffect', ids);
    }));
}
async function ended({document: effect}) {
    if (!(effect.parent instanceof Actor)) return;
    const activity = await effectUtils.getOriginActivity(effect);
    if (!activity?.item || isAffected(effect.parent, activity.item)) return;
    await grantImmunity(activity, [effect.parent]);
}
/**
 * Skips targets that already have an effect from this item, or only the immunity effect with Skip Affected off. With Any
 * Source on, an immunity effect granted by another copy of this item also counts. Targets that succeed on the save gain
 * the chosen immunity effect. With Until Long Rest on, the immunity lasts until the owner finishes a long rest, tracked by an effect on the owner.
 */
export const effectImmunity = {
    rules: 'all',
    version: '2.2.2',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityTargeting',
            macro: removeImmune,
            priority: 50
        },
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
        },
        untilLongRest: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.EffectImmunity.UntilLongRest.Label',
            hint: 'CHRISPREMADES.Macros.Generic.EffectImmunity.UntilLongRest.Hint'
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
/**
 * Removes the immunity effects it tracks when it ends.
 */
export const effectImmunityTracker = {
    rules: 'all',
    version: effectImmunity.version,
    effect: [
        {
            pass: 'deleted',
            macro: trackerEnded,
            priority: 50
        }
    ]
};
