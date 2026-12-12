import {automationUtils, documentUtils, Logging, rollUtils, workflowUtils} from '../../proxy.mjs';
function hasUses(activity) {
    return !activity.uses?.max || activity.uses.value > 0;
}
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    const total = workflow.utilityRolls?.[0]?.total;
    if (total === undefined) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'rollForActivity', configKeys);
    const candidates = activity.item.system.activities.filter(other => other.id !== activity.id && (!config.activities.length || config.activities.includes(other.id)));
    if (config.maximum) {
        const maximum = rollUtils.rollDiceSync(config.maximum, {document: activity}).total;
        if (total > maximum) return;
        for (const outcome of candidates.filter(hasUses)) await workflowUtils.syntheticActivityRoll(outcome, workflow.targets.documents, {consumeResources: true});
        return;
    }
    const pattern = new RegExp('(?<!\\d)' + total + '(?!\\d)');
    const rolled = candidates.filter(other => pattern.test(other.name));
    if (!rolled.length) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'No activity name contains the rolled total ' + total + '.');
        return;
    }
    const targets = workflow.targets.documents;
    const usable = rolled.filter(hasUses);
    if (!usable.length) {
        const roll = workflow.utilityRolls[0];
        const numbered = candidates.filter(other => [...other.name.matchAll(/\d+/g)].some(match => Number(match[0]) >= roll.dice.reduce((sum, die) => sum + die.number, 0) && Number(match[0]) <= roll.dice.reduce((sum, die) => sum + die.number * die.faces, 0)));
        if (config.reroll && numbered.some(hasUses)) await workflowUtils.syntheticActivityRoll(activity, targets);
        else Logging.addMacroWarning(source, identifier, `Roll For Activity skipped: every rolled outcome is out of uses. (activity) ${activity.uuid} (total) ${total}`);
        return;
    }
    for (const outcome of usable) await workflowUtils.syntheticActivityRoll(outcome, targets, {consumeResources: true});
}
/**
 * Rolls the other activities of the item whose names contain the activity's utility roll total, against the same
 * targets. With Reroll on, an outcome with no uses left rolls the activity again. With a Maximum formula, the chosen
 * activities roll instead when the total is at or below it.
 */
export const rollForActivity = {
    rules: 'all',
    version: '2.2.0',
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
        activities: {
            default: [],
            type: 'selectActivities',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Activities',
            hint: 'CHRISPREMADES.Macros.Generic.RollForActivity.Activities.Hint'
        },
        maximum: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RollForActivity.Maximum.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RollForActivity.Maximum.Hint'
        },
        reroll: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RollForActivity.Reroll.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RollForActivity.Reroll.Hint'
        }
    }
};
const configKeys = Object.keys(rollForActivity.genericConfig);
