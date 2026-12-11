import {automationUtils, itemUtils, workflowUtils} from '../../../../../proxy.mjs';
function isStrike(workflow) {
    return workflow.hitTargets.count && workflowUtils.getWorkflowProperty(workflow, 'extraAttack.thunderous-strike');
}
async function damage({document: item, workflow}) {
    if (!isStrike(workflow)) return;
    await workflowUtils.bonusDamage(workflow, automationUtils.getConfigValue(item, 'formula'), {damageType: 'thunder'});
}
async function prone({document: item, workflow}) {
    if (!isStrike(workflow)) return;
    const save = itemUtils.getActivityByIdentifier(item, 'thunderous-strike-prone');
    if (save) await workflowUtils.syntheticActivityRoll(save, workflow.hitTargets.documents);
}
export const earthElementalMyrmidonThunderousStrike = {
    name: 'Thunderous Strike',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'earth-elemental-myrmidon',
    roll: [
        {
            pass: 'actorDamageRollComplete',
            macro: damage,
            priority: 50
        },
        {
            pass: 'actorRollFinished',
            macro: prone,
            priority: 50
        }
    ],
    config: {
        formula: {
            default: '4d10',
            type: 'formula',
            label: 'CHRISPREMADES.Config.Formula',
            category: 'homebrew'
        }
    }
};
