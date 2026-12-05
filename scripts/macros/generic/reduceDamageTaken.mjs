import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, Logging, queryUtils, rollUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
import {attackTypeConfig} from './damageBonusToOneRoll.mjs';
function isMagical(workflow) {
    if (workflow.item?.type === 'spell' || workflow.item?.system.properties?.has('mgc')) return true;
    return !!(workflow.activity?.midiProperties?.magicEffect || workflow.activity?.midiProperties?.magicDamage);
}
async function damage({document: item, ditem, workflow, targetToken, macroClass: {identifier, source}}) {
    if (!ditem.isHit || ditem.totalDamage <= 0) return;
    const ownTarget = targetToken.actor === item.actor;
    if (!ownTarget && !Number(automationUtils.getGenericConfigValue(item, 'chris-premades', identifier, 'range'))) return;
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', identifier, configKeys);
    const bearerToken = ownTarget ? targetToken : actorUtils.getFirstToken(item.actor);
    if (!bearerToken || bearerToken.parent !== targetToken.parent) return;
    if (!ownTarget) {
        if (config.alliesOnly && tokenUtils.isEnemy(bearerToken, targetToken)) return;
        if (!tokenUtils.isWithinDistance(bearerToken, targetToken, Number(config.range))) return;
    }
    if (config.source === 'magical' && !isMagical(workflow)) return;
    if (config.source === 'attack' && !workflowUtils.isAttackType(workflow, 'attack')) return;
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    if (config.damageTypes.length && !workflowUtils.getDamageTypes(workflow.damageRolls).intersects(new Set(config.damageTypes))) return;
    if (config.skipIncapacitated && item.actor.statuses.has('incapacitated')) return;
    if (config.seeSource && (!workflow.token || !tokenUtils.canSee(bearerToken, workflow.token.document))) return Logging.addMacroWarning(source, identifier, `Reduce Damage Taken skipped: the bearer cannot see the source. (item) ${item.uuid} (self) ${bearerToken.uuid} (attacker) ${workflow.token?.document.uuid}`);
    const activity = config.rollActivity.map(id => item.system.activities.get(id)).find(candidate => candidate && activityUtils.checkCosts(candidate));
    if (!activity) return Logging.addMacroWarning(source, identifier, `Reduce Damage Taken skipped: no roll activity with uses or resources left. (item) ${item.uuid}`);
    if (activity.activation.type === 'reaction' && actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Reduce Damage Taken skipped: reaction already used. (activity) ${activity.uuid} (target) ${targetToken.uuid}`);
    if (config.confirm) {
        const userId = queryUtils.firstOwner(item.actor, true);
        const selection = ownTarget
            ? await dialogUtils.confirmUseItem(item, {userId})
            : await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.All.Interception.Prompt', {item: item.name, name: targetToken.name}), {userId});
        if (!selection) return;
    }
    const useWorkflow = await workflowUtils.completeActivityUse(activity, [], {fast: true});
    const amount = rollUtils.getRollsTotal(useWorkflow?.utilityRolls ?? []);
    if (amount > 0) workflowUtils.modifyDamageAppliedFlat(ditem, -amount);
}
/**
 * Rolls an activity to reduce damage taken by the owner, or by creatures near it, when a hit deals damage. The roll total
 * is subtracted from the damage. A reaction activity is skipped once the owner's reaction is spent.
 */
export const reduceDamageTaken = {
    rules: 'all',
    version: '2.1.13',
    category: 'damage',
    generic: true,
    documents: ['item'],
    roll: [
        {
            pass: 'sceneDamageFlatReductions',
            macro: damage,
            priority: 400,
            canOverlap: true
        }
    ],
    genericConfig: {
        rollActivity: {
            default: [],
            type: 'selectActivities',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.RollActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.RollActivity.Hint'
        },
        range: {
            default: '0',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Range',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Range.Hint'
        },
        alliesOnly: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.AlliesOnly.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.AlliesOnly.Hint'
        },
        source: {
            default: 'any',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Source.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Source.Hint',
            options: [
                {label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Any', value: 'any'},
                {label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Magical', value: 'magical'},
                {label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Attack', value: 'attack'}
            ]
        },
        attackType: attackTypeConfig,
        damageTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Common.DamageType.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        skipIncapacitated: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.SkipIncapacitated.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.SkipIncapacitated.Hint'
        },
        seeSource: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.SeeSource.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.SeeSource.Hint'
        },
        confirm: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Confirm.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceDamageTaken.Confirm.Hint'
        }
    }
};
const configKeys = Object.keys(reduceDamageTaken.genericConfig);
