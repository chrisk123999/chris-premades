import {Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function late({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'psionic-revitalization') return;
    const burst = item.system.activities.find(activity => activity.identifier === 'psionic-burst');
    const healed = workflow.targets.documents[0];
    if (!healed) return;
    if (!burst) return Logging.addMacroWarning(source, identifier, `Psionic Revitalization skipped the burst because the psionic-burst activity is missing. (item) ${item.uuid}`);
    const targets = tokenUtils.findNearby(healed, 10, {includeToken: false});
    if (targets.length) await workflowUtils.syntheticActivityRoll(burst, targets);
}
export const psionicRevitalization = {
    name: 'Psionic Revitalization',
    version: '2.1.13',
    rules: '2014',
    monsterIdentifier: 'fragment-of-krokulmar',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: late,
            priority: 50
        }
    ]
};
