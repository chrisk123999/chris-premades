import {actorUtils, effectUtils, itemUtils, Logging, queryUtils, workflowUtils} from '../../../proxy.mjs';
async function icing({document: effect, macroClass: {identifier, source}, workflow}) {
    if (actorUtils.hasAntimagic(activity.actor)) return;
    if (!workflowUtils.isAttackType(workflow, 'meleeAttack')) return;
    if (!workflow.hitTargets.some(t => t.actor?.uuid === effect.actor.uuid)) return;
    const origin = await effectUtils.getOriginActivity(effect);
    if (!origin) return Logging.addMacroWarning(source, identifier, `Peppermint Plate could not locate its origin activity. (effect) ${effect.uuid}`);
    const activity = itemUtils.getActivityByIdentifier(origin.item, 'hot-icing');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Peppermint Plate could not locate its damage activity. (effect) ${effect.uuid} (item) ${origin.item.uuid} (activity identifier) hot-icing`);
    if (activity.uses.value) await workflowUtils.syntheticActivityRoll(activity, [workflow.tokenDocument], {
        atLevel: (effectUtils.getCastData(effect)?.scaling ?? 0) + 1,
        userId: queryUtils.firstOwner(effect.actor, true),
        spellSlot: false
    });
}
export const peppermintPlate = {
    name: 'Peppermint Plate',
    version: '2.2.0',
    rules: '2024',
    roll: [
        {
            pass: 'targetAttackRollComplete',
            macro: icing,
            priority: 300
        }
    ]
};
