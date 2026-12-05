import {actorUtils, dialogUtils, itemUtils, Logging, queryUtils, workflowUtils} from '../../../proxy.mjs';
async function cast({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.item?.type !== 'spell' || !workflow.activity?.save) return;
    if (!item.system.uses.value) return Logging.addMacroWarning(source, identifier, `I Opened the Gate skipped Foul Arcana with no uses left. (item) ${item.uuid}, (spell) ${workflow.item.uuid}`);
    if (!await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Modern.IOpenedTheGate.Use', {name: workflow.item.name}), {userId: queryUtils.firstOwner(item.actor, true)})) return;
    const activityData = workflow.activity.toObject();
    activityData.save.dc = {calculation: '', formula: String(workflow.activity.save.dc.value + 2)};
    await workflowUtils.setActivity(workflow, activityData);
    workflowUtils.setWorkflowProperty(workflow, 'foulArcana', true);
}
async function paralyze({document: item, macroClass: {identifier, source}, workflow}) {
    if (!workflowUtils.getWorkflowProperty(workflow, 'foulArcana')) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'foul-arcana');
    const token = actorUtils.getFirstToken(item.actor);
    if (!activity) return Logging.addMacroWarning(source, identifier, `I Opened the Gate skipped the paralysis because the foul-arcana activity is missing. (item) ${item.uuid}`);
    await workflowUtils.completeActivityUse(activity, token ? [token] : [], {fast: true});
}
export const iOpenedTheGate = {
    name: 'I Opened the Gate',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorPreambleComplete',
            macro: cast,
            priority: 50
        },
        {
            pass: 'actorRollFinished',
            macro: paralyze,
            priority: 50
        }
    ]
};
