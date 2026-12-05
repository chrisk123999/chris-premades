import {tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function late({document: item, workflow}) {
    if (workflow.activity.identifier !== 'psionic-revitalization') return;
    const burst = item.system.activities.find(activity => activity.identifier === 'psionic-burst');
    const healed = workflow.targets.documents[0];
    if (!burst || !healed) return;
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
