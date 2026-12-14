import {actorUtils, documentUtils, effectUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
function getVibrations(token, item) {
    if (!token.actor) return [];
    return actorUtils.getEffects(token.actor).filter(effect => documentUtils.getIdentifier(effect) === 'quiveringPalm' && effectUtils.getOriginActivitySync(effect)?.item?.uuid === item.uuid);
}
async function check({document: activity, macroClass: {identifier, source}, workflow}) {
    const missing = workflow.targets.documents.filter(token => !getVibrations(token, activity.item).length);
    if (!missing.length) return;
    if (missing.length === workflow.targets.count) {
        Logging.addMacroWarning(source, identifier, 'No target is under the vibrations of Quivering Palm.');
        return true;
    }
    await workflowUtils.removeTargets(workflow, missing);
}
async function end({document: activity, workflow}) {
    await Promise.all(workflow.targets.documents.flatMap(token => getVibrations(token, activity.item)).map(effect => documentUtils.deleteDocument(effect)));
}
export const quiveringPalm = {
    name: 'Quivering Palm',
    version: '2.2.0',
    rules: 'all',
    roll: [
        {
            pass: 'activityPreItemRoll',
            macro: check,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: end,
            priority: 60
        }
    ]
};
