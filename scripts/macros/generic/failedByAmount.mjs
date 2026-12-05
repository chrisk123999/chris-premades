import {automationUtils, documentUtils, Logging, workflowUtils} from '../../proxy.mjs';
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    if (!workflow.failedSaves?.count) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'failedByAmount', configKeys);
    if (!config.triggerActivities.length) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'No trigger activities configured.');
        return;
    }
    const dc = workflow.saveActivity?.save?.dc.value;
    if (dc === undefined) return;
    const targets = workflow.failedSaves.documents.filter(token => (workflow.tokenSaves?.[token.uuid]?.total ?? dc) <= dc - Number(config.amount));
    if (!targets.length) return;
    for (const id of config.triggerActivities) {
        const triggered = activity.item.system.activities.get(id);
        if (triggered) await workflowUtils.syntheticActivityRoll(triggered, targets);
        else Logging.addMacroWarning(source, identifier, `Failed By Amount skipped a trigger activity that was not found. (activity) ${activity.uuid} (activityId) ${id}`);
    }
}
/**
 * Rolls the trigger activities against each target that failed the activity's save by at least the configured amount.
 * A failed save with no rolled total, such as an automatic failure, does not count.
 */
export const failedByAmount = {
    rules: 'all',
    version: '2.1.13',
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
        amount: {
            default: 5,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FailedByAmount.Amount.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FailedByAmount.Amount.Hint'
        },
        triggerActivities: {
            default: [],
            type: 'selectActivities',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FailedByAmount.TriggerActivities.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FailedByAmount.TriggerActivities.Hint'
        }
    }
};
const configKeys = Object.keys(failedByAmount.genericConfig);
