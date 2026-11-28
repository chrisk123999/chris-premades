import {actorUtils, automationUtils, constants, workflowUtils} from '../../../../../proxy.mjs';
async function push({document: activity, workflow}) {
    const types = automationUtils.getConfigValue(activity.item, 'types');
    const size = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'pushOnHit', 'maxSize') ?? 'lg';
    const targets = workflow.hitTargets.documents.filter(t => {
        if (!t.actor || actorUtils.getSize(t.actor) > CONFIG.DND5E.actorSizes[size]?.numerical) return false;
        return workflow.damageList.find(d => d.targetUuid === t.uuid)?.calculatedDamages
            .some(c => c.value > 0 && (!types.length || types.includes(c.type)));
    });
    if (targets.length) return await workflowUtils.syntheticActivityRoll(activity, targets);
}
export const thunderboltStrike = {
    name: 'Thunderbolt Strike',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'actorOnHit',
            macro: push,
            priority: 200
        }
    ],
    config: {
        types: {
            default: ['lightning'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Common.DamageType.Hint',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
