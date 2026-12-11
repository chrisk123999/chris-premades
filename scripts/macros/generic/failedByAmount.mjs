import {actorUtils, automationUtils, constants, documentUtils, effectUtils, Logging, workflowUtils} from '../../proxy.mjs';
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    if (!workflow.failedSaves?.count) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'failedByAmount', configKeys);
    if (!config.triggerActivities.length && !config.dropToZero) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'No trigger activities configured.');
        return;
    }
    const dc = workflow.saveActivity?.save?.dc.value;
    if (dc === undefined) return;
    const targets = workflow.failedSaves.documents.filter(token => (workflow.tokenSaves?.[token.uuid]?.total ?? dc) <= dc - Number(config.amount));
    if (!targets.length) return;
    if (config.replaceEffects) {
        await Promise.all(targets.flatMap(token => actorUtils.getEffects(token.actor).filter(effect => effectUtils.getOriginActivitySync(effect)?.uuid === activity.uuid)).map(effect => documentUtils.deleteDocument(effect)));
    }
    if (config.dropToZero) await workflowUtils.dropToZero(targets.filter(token => !actorUtils.checkTrait(token.actor, 'ci', config.exemptCondition)));
    for (const id of config.triggerActivities) {
        const triggered = activity.item.system.activities.get(id);
        if (triggered) await workflowUtils.syntheticActivityRoll(triggered, targets);
        else Logging.addMacroWarning(source, identifier, `Failed By Amount skipped a trigger activity that was not found. (activity) ${activity.uuid} (activityId) ${id}`);
    }
}
/**
 * Rolls the trigger activities against each target that failed the activity's save by at least the configured amount.
 * A failed save with no rolled total, such as an automatic failure, does not count. With Drop to 0 on, those targets
 * also drop to 0 hit points unless they are immune to the Exempt Condition.
 */
export const failedByAmount = {
    rules: 'all',
    version: '2.1.14',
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
        },
        replaceEffects: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FailedByAmount.ReplaceEffects.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FailedByAmount.ReplaceEffects.Hint'
        },
        dropToZero: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FailedByAmount.DropToZero.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FailedByAmount.DropToZero.Hint'
        },
        exemptCondition: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FailedByAmount.ExemptCondition.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FailedByAmount.ExemptCondition.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.statusOptions]; }
        }
    }
};
const configKeys = Object.keys(failedByAmount.genericConfig);
