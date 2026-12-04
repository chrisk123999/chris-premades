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
async function early({document: activity, workflow}) {
    const affected = workflow.targets.documents.filter(token => token.actor && isAffected(token.actor, activity.item));
    if (affected.length) await workflowUtils.removeTargets(workflow, affected);
}
async function late({document: activity, workflow}) {
    const saved = workflow.targets.documents.filter(token => token.actor && !workflow.failedSaves.has(token));
    for (const token of saved) await grantImmunity(token.actor, activity);
}
async function ended({document: effect}) {
    if (!(effect.parent instanceof Actor)) return;
    const activity = await effectUtils.getOriginActivity(effect);
    if (!activity?.item || isAffected(effect.parent, activity.item)) return;
    await grantImmunity(effect.parent, activity);
}
/**
 * Skips targets that already have an effect from this item. Targets that succeed on the save gain the chosen immunity
 * effect.
 */
export const effectImmunity = {
    rules: 'all',
    version: '2.1.12',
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
