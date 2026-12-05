import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, documentUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
async function push({document: activity, macroClass: {identifier, source}, sourceToken, workflow}) {
    if (!activity.item.system.uses.value) return;
    if (actorUtils.hasUsedReaction(activity.actor)) return;
    if (!itemUtils.getEquipmentState(activity.item)) return;
    if (!workflow.hitTargets.documents.some(t => t.actor?.uuid === activity.actor.uuid)) return;
    const config = automationUtils.getConfigValues(activity.item, Object.keys(repulsionShield.config));
    if (documentUtils.getIdentifier(activity.item) !== 'repulsion-shield') // is infusion, can't fetch config
        config.attackType ??= 'meleeAttack';
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    if (config.sizeLimit) {
        const limit = CONFIG.DND5E.actorSizes[config.sizeLimit]?.numerical ?? 0;
        if (actorUtils.getSize(workflow.actor) > limit) return;
    }
    const range = activityUtils.getRange(activity);
    if (range && (!sourceToken.object || !tokenUtils.isWithinDistance(sourceToken, workflow.token.document, range))) return Logging.addMacroWarning(source, identifier, `Repulsion Shield skipped an attacker out of range. (activity) ${activity.uuid} (attacker) ${workflow.token.document.uuid} (range) ${range}`);
    if (!await dialogUtils.confirmUseItem(activity.item, {userId: queryUtils.firstOwner(activity.actor, true)})) return;
    await workflowUtils.syntheticActivityRoll(activity, [workflow.token.document]);
}
export const repulsionShield = {
    name: 'Repulsion Shield',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'targetSavesComplete',
            macro: push,
            priority: 300
        }
    ],
    config: {
        attackType: {
            default: 'meleeAttack',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            get options() { return constants.attackTypeOptions; }
        },
        sizeLimit: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.SizeLimit',
            get options() { return [{label: 'COMMON.None', value: ''}, ...constants.sizeOptions]; }
        }
    }
};
