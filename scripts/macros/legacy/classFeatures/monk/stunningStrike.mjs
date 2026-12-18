import {actorUtils, dialogUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
async function stun({document: activity, macroClass: {identifier, source}, workflow}) {
    if (!workflow.hitTargets.count) return;
    if (!workflowUtils.isAttackType(workflow, 'meleeWeaponAttack')) return;
    const valid = workflow.hitTargets.documents.filter(t => {
        if (t.actor.system.attributes.hp.value <= 0) return;
        if (actorUtils.getEffectByIdentifier(t.actor, 'stunning-strike')) return;
        return true;
    });
    if (!valid.length) return;
    const ki = actorUtils.getItemByIdentifier(activity.actor, 'monks-focus', {type: 'feat'});
    if (!ki?.system.uses.value) return Logging.addMacroWarning(source, identifier, `Stunning Strike skipped with no remaining ki. (activity) ${activity.uuid}`);
    if (!await dialogUtils.confirmUseItem(activity.item)) return;
    await workflowUtils.syntheticActivityRoll(activity, valid);
}
export const stunningStrike = {
    name: 'Stunning Strike',
    version: '2.2.1',
    rules: '2014',
    roll: [
        {
            pass: 'actorRollFinished',
            macro: stun,
            priority: 200
        }
    ]
};
