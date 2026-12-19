import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, Logging, queryUtils, rollUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
function holdsWeapon(actor, type) {
    return actorUtils.getEquippedWeapons(actor).some(weapon => type === 'any' || weapon.system.attackType === type);
}
function protects(config, owner, target) {
    if (target === owner) return config.includeSelf;
    if (!config.range || !target.actor) return false;
    if (!tokenUtils.isWithinDistance(owner, target, config.range)) return false;
    return !config.canSee || tokenUtils.canSee(owner, target);
}
async function bonusAC({document: activity, macroClass: {identifier, source}, workflow, hitData}) {
    if (!hitData.isHit || hitData.hitOverriden || workflow.isCritical || workflow.actor === activity.actor || !workflow.token) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'defensiveReaction', configKeys);
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    const owner = actorUtils.getFirstToken(activity.actor);
    if (!owner || !protects(config, owner, hitData.target)) return;
    if (config.seeAttacker && !tokenUtils.canSee(owner, workflow.token.document)) return;
    if (config.heldWeapon && !holdsWeapon(activity.actor, config.heldWeapon)) return;
    if (actorUtils.hasUsedReaction(activity.actor) || activity.actor.statuses.has('incapacitated')) {
        return Logging.addMacroWarning(source, identifier, `Defensive Reaction skipped with a spent reaction or while incapacitated. (activity) ${activity.uuid}`);
    }
    if (!activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Defensive Reaction skipped without uses. (activity) ${activity.uuid}`);
    const userId = queryUtils.firstOwner(activity.actor, true);
    if (!await dialogUtils.confirm(activity.item.name, _loc('CHRISPREMADES.Macros.Generic.DefensiveReaction.Prompt', {item: activity.item.name, target: hitData.target.name, total: workflow.attackTotal}), {userId})) return;
    const used = await workflowUtils.completeActivityUse(activity, [hitData.target], {userId});
    if (!used) return;
    const bonus = (await rollUtils.rollDice(config.bonus, {document: activity})).total;
    workflowUtils.bonusAC(workflow, hitData, bonus, {document: activity.item});
    if (hitData.isHit || !config.missActivity) return;
    const pending = workflowUtils.getWorkflowProperty(workflow, 'defensiveReaction') ?? [];
    workflowUtils.setWorkflowProperty(workflow, 'defensiveReaction', [...pending, activity.uuid]);
}
async function missed({document: activity, workflow}) {
    const pending = workflowUtils.getWorkflowProperty(workflow, 'defensiveReaction') ?? [];
    if (!pending.includes(activity.uuid) || !workflow.token) return;
    workflowUtils.setWorkflowProperty(workflow, 'defensiveReaction', pending.filter(uuid => uuid !== activity.uuid));
    const missActivity = activity.item.system.activities.get(automationUtils.getGenericConfigValue(activity, 'chris-premades', 'defensiveReaction', 'missActivity'));
    if (!missActivity) return;
    const userId = queryUtils.firstOwner(activity.actor, true);
    if (!await dialogUtils.confirm(activity.item.name, _loc('CAT.Dialog.UseOn', {document: missActivity.name, target: workflow.token.name}), {userId})) return;
    await workflowUtils.completeActivityUse(missActivity, [workflow.token.document], {userId});
}
/**
 * Adds the bonus to AC against an attack that would hit the owner or a nearby creature, as a reaction.
 */
export const defensiveReaction = {
    rules: 'all',
    version: '2.2.1',
    category: 'rolls',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'sceneBonusAC',
            macro: bonusAC,
            priority: 50,
            canOverlap: true
        },
        {
            pass: 'sceneAttackRollComplete',
            macro: missed,
            priority: 50,
            canOverlap: true
        }
    ],
    genericConfig: {
        bonus: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.Bonus.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.Bonus.Hint'
        },
        includeSelf: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.IncludeSelf.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.IncludeSelf.Hint'
        },
        range: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Range',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.Range.Hint'
        },
        canSee: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.CanSee.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.CanSee.Hint'
        },
        seeAttacker: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.SeeAttacker.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.SeeAttacker.Hint'
        },
        heldWeapon: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.HeldWeapon.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.HeldWeapon.Hint',
            options: [
                {value: '', label: 'CHRISPREMADES.Config.None'},
                {value: 'any', label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.HeldWeapon.Any'},
                {value: 'melee', label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.HeldWeapon.Melee'}
            ]
        },
        attackType: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.attackTypeOptions]; }
        },
        missActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.MissActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DefensiveReaction.MissActivity.Hint'
        }
    }
};
const configKeys = Object.keys(defensiveReaction.genericConfig);
