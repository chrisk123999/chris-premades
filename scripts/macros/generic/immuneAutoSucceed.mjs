import {activityUtils, actorUtils, automationUtils, constants, Logging, workflowUtils} from '../../proxy.mjs';
function checkImmunities({document: activity, macroClass: {identifier, source}, workflow}) {
    if (!workflow.targets.count) return;
    if (!['check', 'save'].includes(workflow.activity.type))
        return Logging.addMacroWarning(source, identifier, `${identifier} is attached to an activity with no check or save! (activity) ${activity.uuid}`);
    const conditions = activityUtils.getConditions(workflow.activity).union(new Set(automationUtils.getGenericConfigValue(activity, 'chris-premades', 'immuneAutoSucceed', 'conditions')));
    if (!conditions.size)
        return Logging.addMacroWarning(source, identifier, `${identifier} is attached to an activity that does not apply any conditions! (activity) ${activity.uuid}`);
    for (const target of workflow.targets.documents) {
        if (!target.actor) continue;
        const immunities = conditions.filter(c => actorUtils.checkTrait(target.actor, 'ci', c));
        if (!immunities.size) continue;
        const matched = new Set();
        for (const effect of actorUtils.getEffects(target.actor)) {
            if (!effect.active) continue;
            const changes = effect.system.changes?.filter(c => c.type === 'add' && c.key === 'system.traits.ci.value' && immunities.has(c.value));
            for (const change of changes) {
                workflowUtils.grantRollModifier(workflow, 'succeed', target.id, 'condition-immunity-' + change.value, effect.name);
                matched.add(change.value);
            }
        }
        for (const c of immunities) {
            if (matched.has(c)) continue;
            const display = _loc('CAT.DAE.CI.Name', {condition: CONFIG.DND5E.conditionTypes[c]?.name ?? c.capitalize()});
            workflowUtils.grantRollModifier(workflow, 'succeed', target.id, 'condition-immunity-' + c, display);
        }
    }
}
/**
 * Targets immune to a condition this activity applies automatically succeed on its check or save. The roll card names
 * the effect that grants the immunity when one does. Set it only on check or save activities that apply a condition.
 */
export const immuneAutoSucceed = {
    rules: 'all',
    version: '2.1.14',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: checkImmunities,
            priority: 55
        }
    ],
    genericConfig: {
        conditions: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ImmuneAutoSucceed.Conditions.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ImmuneAutoSucceed.Conditions.Hint',
            get options() { return constants.statusOptions; }
        }
    }
};
