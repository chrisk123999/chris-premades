import {actorUtils, genericUtils, itemUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function hasSeal({workflow}) {
    if (actorUtils.getItemByIdentifier(workflow.actor, 'baleful-interdict')?.system.uses.value) return;
    genericUtils.notify('CHRISPREMADES.Macros.Legacy.TelekineticSeal.NoSeal', {type: 'info'});
    workflow.aborted = true;
    return true;
}
async function seal({macroClass: {identifier, source}, workflow}) {
    const target = workflow.targets.documents[0];
    const item = actorUtils.getItemByIdentifier(workflow.actor, 'baleful-interdict');
    const activity = item && itemUtils.getActivityByIdentifier(item, 'place-reaction');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Telekinetic Seal skipped without a Baleful Interdict place-reaction activity. (activity) ${workflow.activity.uuid}`);
    if (target) await workflowUtils.completeActivityUse(activity, [target]);
}
export const dispatersInterdictionTelekineticSeal = {
    name: 'Dispater\'s Interdiction: Telekinetic Seal',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'itemPreItemRoll',
            macro: hasSeal,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: seal,
            priority: 40
        }
    ]
};
