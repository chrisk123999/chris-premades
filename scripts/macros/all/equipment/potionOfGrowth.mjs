import {automationUtils, documentUtils, effectUtils} from '../../../proxy.mjs';
async function drink({workflow}) {
    const actor = (workflow.targets.documents[0] ?? workflow.tokenDocument)?.actor ?? workflow.actor;
    const effectData = documentUtils.getEffectData(workflow.item, {identifier: 'enlarge', required: true, copyConfigs: automationUtils.getConfigValues(workflow.item, configKeys)});
    if (effectData) await effectUtils.createEffects(actor, [effectData]);
}
export const potionOfGrowth = {
    name: 'Potion of Growth',
    version: '2.2.2',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: drink,
            priority: 50
        }
    ],
    config: {
        sizeSteps: {
            default: 1,
            type: 'number',
            label: 'CHRISPREMADES.Macros.All.EnlargeReduce.SizeSteps',
            category: 'homebrew'
        }
    }
};
export const potionOfDiminution = {
    ...potionOfGrowth,
    name: 'Potion of Diminution'
};
const configKeys = Object.keys(potionOfGrowth.config);
