import {activityUtils, actorUtils, automationUtils, constants, DamageBonus, workflowUtils} from '../../../../proxy.mjs';
async function offerProne({document: activity, workflow}) {
    if (!workflow.hitTargets.count) return;
    if (!activityUtils.checkCosts(activity)) return;
    const config = automationUtils.getConfigValues(activity.item, Object.keys(hillsTumble.config));
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    const size = CONFIG.DND5E.actorSizes[config.sizeLimit]?.numerical;
    const targets = workflow.hitTargets.documents.filter(t =>
        t.actor && !t.actor.statuses.has('prone') && (size === undefined || actorUtils.getSize(t.actor) <= size)
    );
    if (!targets.length) return;
    return new DamageBonus(activity, {maxTargets: targets.length})
        .withDefaultCosts()
        .withDefaultOnUse();
}
export const hillsTumble = {
    name: 'Hill\'s Tumble',
    version: '2.1.12',
    rules: '2024',
    roll: [
        {
            pass: 'actorOptionalBonusDamage',
            macro: offerProne,
            priority: 200
        }
    ],
    config: {
        attackType: {
            default: 'attack',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
            get options() { return constants.attackTypeOptions; }
        },
        sizeLimit: {
            default: 'lg',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.AttackRider.MaxSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        }
    }
};
