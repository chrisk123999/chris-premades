import {itemUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function nightmare({document: activity, macroClass: {identifier, source}, workflow}) {
    const sleep = itemUtils.getActivityByIdentifier(activity.item, 'nightmare-sleep');
    const damage = itemUtils.getActivityByIdentifier(activity.item, 'nightmare-damage');
    if (!sleep || !damage) return Logging.addMacroWarning(source, identifier, `Nightmare skipped: sleep or damage activity not found. (activity) ${activity.uuid}`);
    const sleepers = [];
    const others = [];
    for (const token of workflow.failedSaves.documents) (token.actor.system.attributes.hp.value <= 20 ? sleepers : others).push(token);
    if (sleepers.length) await workflowUtils.syntheticActivityRoll(sleep, sleepers);
    if (others.length) await workflowUtils.syntheticActivityRoll(damage, others);
}
export const incubusNightmare = {
    name: 'Nightmare',
    version: '2.1.14',
    rules: '2024',
    monsterIdentifier: 'incubus',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: nightmare,
            priority: 50
        }
    ]
};
