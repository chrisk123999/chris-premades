import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, Logging, tokenUtils, workflowUtils} from '../../proxy.mjs';
function charged(activity, workflow, config) {
    const token = workflow.token?.document;
    const movementId = token?.movementHistory.at(-1)?.movementId;
    const used = activity.item.flags['chris-premades']?.movementBonusActivity?.movementId;
    if (!movementId || token.movementHistory.some(waypoint => waypoint.movementId === used)) return;
    if (tokenUtils.getLinearDistanceMoved(token, {toward: workflow.targets.documents[0]}) < Number(config.distance)) return;
    return movementId;
}
function inSize(token, config) {
    const limit = config.maxSize ? CONFIG.DND5E.actorSizes[config.maxSize]?.numerical : undefined;
    return !!token.actor && (limit === undefined || actorUtils.getSize(token.actor) <= limit);
}
async function damage({document: activity, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'movementBonusActivity', configKeys);
    if (!config.bonus || !workflow.hitTargets.count || !charged(activity, workflow, config)) return;
    if (config.sizeLimitsBonus && !workflow.hitTargets.documents.some(token => inSize(token, config))) return;
    await workflowUtils.bonusDamage(workflow, config.bonus, {source: activity.item.name});
}
async function late({document: activity, macroClass: {identifier, source}, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'movementBonusActivity', configKeys);
    const movementId = workflow.hitTargets.count || config.consumeOnMiss ? charged(activity, workflow, config) : undefined;
    if (!movementId) return;
    await documentUtils.setFlag(activity.item, 'chris-premades', 'movementBonusActivity.movementId', movementId);
    const targets = workflow.hitTargets.documents.filter(token => inSize(token, config) && token.actor.type !== 'vehicle');
    if (!targets.length) return;
    for (const id of config.triggerActivities) {
        const triggered = activity.item.system.activities.get(id);
        if (triggered) await workflowUtils.syntheticActivityRoll(triggered, targets);
        else Logging.addMacroWarning(source, identifier, `Movement Bonus Activity skipped a trigger activity that was not found. (activity) ${activity.uuid} (activityId) ${id}`);
    }
    const followUp = config.followUpItem ? actorUtils.getItemByIdentifier(activity.actor, config.followUpItem) : undefined;
    const prone = followUp ? targets.find(token => token.actor?.statuses.has('prone')) : undefined;
    if (!prone || !await dialogUtils.confirm(activity.item.name, _loc('CHRISPREMADES.Macros.Generic.MovementBonusActivity.FollowUpItem.Prompt', {item: followUp.name, target: prone.name}))) return;
    await workflowUtils.syntheticItemRoll(followUp, [prone]);
}
/**
 * After a straight-line move toward the target, a hit adds bonus damage and rolls follow-up activities, then offers the
 * Follow-Up Item against a prone target. One charge per turn, in combat only.
 */
export const movementBonusActivity = {
    rules: 'all',
    version: '2.1.13',
    category: 'damage',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityDamageRollBonuses',
            macro: damage,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ],
    genericConfig: {
        distance: {
            default: '20',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.Distance.Hint'
        },
        bonus: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageBonus',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.Bonus.Hint'
        },
        maxSize: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.MaxSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        },
        sizeLimitsBonus: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.SizeLimitsBonus.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.SizeLimitsBonus.Hint'
        },
        consumeOnMiss: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.ConsumeOnMiss.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.ConsumeOnMiss.Hint'
        },
        triggerActivities: {
            default: [],
            type: 'selectActivities',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.TriggerActivities.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.TriggerActivities.Hint'
        },
        followUpItem: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.FollowUpItem.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MovementBonusActivity.FollowUpItem.Hint'
        }
    }
};
const configKeys = Object.keys(movementBonusActivity.genericConfig);
