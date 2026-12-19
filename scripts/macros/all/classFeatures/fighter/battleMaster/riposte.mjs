import {activityUtils, actorUtils, dialogUtils, documentUtils, effectUtils, Logging, queryUtils, rollUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function strike({macroClass: {identifier, source}, workflow}) {
    const activity = workflow.activity;
    const target = workflow.targets.documents[0];
    const actor = activity.actor;
    if (!target?.actor || !actor) return;
    const token = actorUtils.getFirstToken(actor);
    const attacks = token ? tokenUtils.getWeaponAttacksInReach(token, target, {melee: true}) : [];
    if (!attacks.length) return Logging.addMacroWarning(source, identifier, `${activity.item.name} skipped with no equipped melee weapon that reaches the target. (activity) ${activity.uuid}`);
    const userId = queryUtils.firstOwner(actor, true);
    const weapon = attacks.length > 1 ? await dialogUtils.selectDocumentDialog(activity.item.name, 'CHRISPREMADES.Macros.Legacy.Maneuvers.Weapon', attacks.map(attack => attack.item), {userId}) : attacks[0].item;
    if (!weapon) return;
    const amount = String(rollUtils.getRollsTotal(workflow.utilityRolls ?? []));
    const effectData = documentUtils.getBaseEffectData(activity, {
        name: activity.item.name,
        img: activity.item.img,
        origin: activity.uuid,
        duration: {value: 1, units: 'turns'},
        specialDuration: ['1Attack'],
        changes: [{key: 'system.rolls.damage.mwak.bonus', type: 'add', value: amount, phase: 'initial', priority: 20}]
    });
    const [effect] = await effectUtils.createEffects(actor, [effectData]) ?? [];
    await workflowUtils.completeActivityUse(attacks.find(attack => attack.item === weapon), [target], {userId, options: {workflowOptions: {notReaction: true}}});
    if (effect) await documentUtils.deleteDocument(effect);
}
async function missed({document: item, macroClass: {identifier, source}, workflow}) {
    const token = actorUtils.getFirstToken(item.actor);
    if (!token || !workflow.token || !workflow.targets.has(token) || workflow.hitTargets.has(token) || !workflowUtils.isAttackType(workflow, 'meleeAttack')) return;
    if (actorUtils.hasUsedReaction(item.actor) || item.actor.statuses.has('incapacitated')) return Logging.addMacroWarning(source, identifier, `Riposte skipped with a spent reaction or while incapacitated. (item) ${item.uuid} (attacker) ${workflow.token.document.uuid}`);
    const activity = item.system.activities.getByType('utility').find(candidate => activityUtils.checkCosts(candidate));
    if (!activity) return Logging.addMacroWarning(source, identifier, `Riposte skipped without superiority dice. (item) ${item.uuid}`);
    if (!await dialogUtils.confirmUseItem(item, {userId: queryUtils.firstOwner(item.actor, true)})) return;
    await workflowUtils.completeActivityUse(activity, [workflow.token.document]);
}
export const riposte = {
    name: 'Maneuvers: Riposte',
    version: '2.2.1',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: strike,
            priority: 50
        },
        {
            pass: 'targetAttackRollComplete',
            macro: missed,
            priority: 50
        }
    ]
};
export const brace = {
    name: 'Maneuvers: Brace',
    version: '2.2.1',
    rules: '2014',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: strike,
            priority: 50
        }
    ]
};
