import {automationUtils, constants, workflowUtils} from '../../proxy.mjs';
async function use({document: activity, workflow}) {
    if (!workflow.token || !workflow.damageList?.length) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'lifesteal', Object.keys(lifesteal.genericConfig));
    const targets = (workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets).documents.filter(token => token.actor);
    const healing = Math.floor(targets.reduce((total, token) => {
        const entry = workflow.damageList.find(ditem => ditem.targetUuid === token.uuid);
        if (!entry) return total;
        const typed = (entry.calculatedDamages ?? []).filter(part => !config.damageTypes.length || config.damageTypes.includes(part.type)).reduce((sum, part) => sum + Math.max(0, part.value ?? 0), 0);
        return total + Math.min(typed, workflowUtils.getDamageDealt(workflow, token));
    }, 0));
    if (healing > 0) await workflowUtils.applyDamage([workflow.token.document], healing, 'healing');
}
/**
 * Heals the attacker by the damage of the chosen types that the activity's targets take, up to the hit points each
 * target actually lost. On an attack activity, only targets it hit count.
 */
export const lifesteal = {
    rules: 'all',
    version: '2.1.12',
    category: 'mechanics',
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
        damageTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageType',
            hint: 'CHRISPREMADES.Macros.Generic.Lifesteal.DamageTypes.Hint',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
