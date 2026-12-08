import {dialogUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
async function mace({document, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier === 'temp-hp' || !workflow.hitTargets.count || !workflow.token) return;
    const activity = itemUtils.getActivityByIdentifier(document, 'temp-hp');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Summon Celestial exited early with a missing activity. (item) ${document.uuid} (activity identifier) temp-hp`);
    const nearby = [workflow.token.document, ...tokenUtils.findNearby(workflow.token.document, 10, {disposition: 'ally'})];
    const selection = nearby.length > 1 ? await dialogUtils.selectTargetDialog(document.name, 'CHRISPREMADES.Macros.All.SummonCelestial.Temp', nearby, {skipDeadAndUnconscious: false, userId: queryUtils.firstOwner(workflow.actor, true)}) : {result: nearby[0]};
    if (!selection?.result) return;
    await workflowUtils.syntheticActivityRoll(activity, [selection.result]);
}
export const summonCelestialMace = {
    name: 'Radiant Mace',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {pass: 'itemRollFinished', macro: mace, priority: 50}
    ]
};
