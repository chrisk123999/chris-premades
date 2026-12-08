import {actorUtils, automationUtils, combatUtils, DamageBonus, dialogUtils, documentUtils, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
function getCharge(item, workflow) {
    const token = workflow.token?.document;
    const target = workflow.hitTargets.documents[0];
    if (!token || !target?.actor || workflow.hitTargets.count !== 1) return;
    if (workflow.activity.activation?.type !== 'action' || !workflowUtils.isAttackType(workflow, 'meleeWeaponAttack')) return;
    const movementId = token.movementHistory.at(-1)?.movementId;
    const flags = item.flags['chris-premades']?.charger ?? {};
    if (!movementId || token.movementHistory.some(waypoint => waypoint.movementId === flags.movementId)) return;
    if (combatUtils.isStampedThisTurn(flags.stamps, token.id, tokenUtils.getCombatData(token))) return;
    if (tokenUtils.getLinearDistanceMoved(token, {toward: target}) < automationUtils.getConfigValue(item, 'distance')) return;
    return {token, target, movementId};
}
async function spendCharge(item, {token, movementId}) {
    const stamps = combatUtils.addTurnStamp(item.flags['chris-premades']?.charger?.stamps ?? [], token.id, tokenUtils.getCombatData(token));
    await documentUtils.setFlag(item, 'chris-premades', 'charger', {movementId, stamps});
}
async function damage({document: item, workflow}) {
    const charge = getCharge(item, workflow);
    if (!charge) return;
    const bonus = new DamageBonus(item, {formula: automationUtils.getConfigValue(item, 'formula'), type: workflow.defaultDamageType})
        .withOnUse(() => spendCharge(item, charge));
    bonus.targets = [charge.target];
    return bonus;
}
async function push({document: item, workflow}) {
    const charge = getCharge(item, workflow);
    if (!charge || charge.target.actor.type === 'vehicle') return;
    const config = automationUtils.getConfigValues(item, ['pushDistance', 'sizeLimit']);
    if (config.pushDistance < 5 || actorUtils.getSize(charge.target.actor) > actorUtils.getSize(workflow.actor) + config.sizeLimit) return;
    const distances = Array.from({length: Math.floor(config.pushDistance / 5)}, (_, index) => (index + 1) * 5);
    const distance = await dialogUtils.distanceDialog(item.name, _loc('CHRISPREMADES.Macros.Modern.Charger.Push', {target: dialogUtils.getTokenName(charge.target)}), distances, {none: _loc('CHRISPREMADES.Config.None'), scene: charge.token.parent, userId: queryUtils.firstOwner(workflow.actor, true)});
    if (!distance) return;
    await spendCharge(item, charge);
    await tokenUtils.slideToken(charge.target, {sourceToken: charge.token, distance});
}
export const charger = {
    name: 'Charger',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorOptionalBonusDamage',
            macro: damage,
            priority: 50
        },
        {
            pass: 'actorRollFinished',
            macro: push,
            priority: 50
        }
    ],
    config: {
        formula: {
            default: '1d8',
            type: 'text',
            label: 'CHRISPREMADES.Config.Formula',
            category: 'homebrew'
        },
        distance: {
            default: 10,
            type: 'number',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.Modern.Charger.Distance.Hint',
            category: 'homebrew'
        },
        pushDistance: {
            default: 10,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Modern.Charger.PushDistance.Label',
            hint: 'CHRISPREMADES.Macros.Modern.Charger.PushDistance.Hint',
            category: 'homebrew'
        },
        sizeLimit: {
            default: 1,
            type: 'number',
            label: 'CHRISPREMADES.Config.SizeLimit',
            hint: 'CHRISPREMADES.Macros.Modern.Charger.SizeLimit.Hint',
            category: 'homebrew'
        }
    }
};
