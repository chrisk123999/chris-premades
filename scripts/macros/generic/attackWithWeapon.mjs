import {automationUtils, dialogUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
export function canAttackWithWeapon(activity, token, target) {
    if (!activity.flags.cat?.macros?.roll?.some(macro => macro.identifier === 'attackWithWeapon')) return true;
    return tokenUtils.getWeaponAttacksInReach(token, target, automationUtils.getGenericConfigValues(activity, 'chris-premades', 'attackWithWeapon', configKeys)).length > 0;
}
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity?.uuid !== activity.uuid || !workflow.token) return;
    const target = workflow.targets.documents[0];
    if (!target?.actor) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'attackWithWeapon', configKeys);
    const token = workflow.token.document;
    const attacks = tokenUtils.getWeaponAttacksInReach(token, target, config);
    if (!attacks.length) return Logging.addMacroWarning(source, identifier, `Attack With Weapon skipped with no equipped weapon that reaches the target. (activity) ${activity.uuid} (target) ${target.uuid}`, {notify: 'info'});
    const userId = queryUtils.firstOwner(workflow.actor, true);
    const weapon = attacks.length > 1 ? await dialogUtils.selectDocumentDialog(activity.item.name, 'CHRISPREMADES.Macros.Generic.AttackWithWeapon.Select', attacks.map(attack => attack.item), {userId}) : attacks[0].item;
    if (!weapon) return;
    await workflowUtils.completeActivityUse(attacks.find(attack => attack.item === weapon), [target], {userId, options: {workflowOptions: {notReaction: true}}});
}
/**
 * After the activity is used, its user attacks the first target with an equipped weapon that reaches it.
 */
export const attackWithWeapon = {
    rules: 'all',
    version: '2.2.1',
    category: 'targeting',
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
        melee: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackWithWeapon.Melee.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackWithWeapon.Melee.Hint'
        },
        unarmed: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackWithWeapon.Unarmed.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackWithWeapon.Unarmed.Hint'
        }
    }
};
const configKeys = Object.keys(attackWithWeapon.genericConfig);
