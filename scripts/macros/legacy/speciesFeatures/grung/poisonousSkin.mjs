import {dialogUtils, itemUtils, workflowUtils} from '../../../../proxy.mjs';
async function grappled({document: item, token}) {
    const activity = itemUtils.getActivityByIdentifier(item, 'skin-contact');
    if (activity && token) await workflowUtils.syntheticActivityRoll(activity, [token]);
}
async function damage({document: item, workflow}) {
    if (workflow.hitTargets.size !== 1 || workflow.item?.type !== 'weapon' || !workflowUtils.isAttackType(workflow, 'weaponAttack')) return;
    if (!workflowUtils.getDamageTypes(workflow.damageRolls).has('piercing')) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'weapon-poison');
    if (!activity || !await dialogUtils.confirmUseItem(item)) return;
    await workflowUtils.syntheticActivityRoll(activity, [workflow.hitTargets.first().document]);
}
export const poisonousSkin = {
    name: 'Poisonous Skin',
    version: '2.1.13',
    rules: '2014',
    grapple: [
        {
            pass: 'targetPostGrapple',
            macro: grappled,
            priority: 50
        }
    ],
    roll: [
        {
            pass: 'actorDamageRollComplete',
            macro: damage,
            priority: 50
        }
    ]
};
