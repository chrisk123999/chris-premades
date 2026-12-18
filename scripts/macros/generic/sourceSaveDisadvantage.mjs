import {activityUtils, automationUtils, dataUtils, documentUtils, effectUtils, itemUtils, workflowUtils} from '../../proxy.mjs';
function isChannelDivinity(activity) {
    return activity.item.system.type?.subtype === 'channelDivinity' || activityUtils.getConsumedIdentifiers(activity).includes('channel-divinity');
}
function qualifies(config, workflow) {
    if (workflow.item?.type === 'spell') {
        return !config.sourceClasses || dataUtils.toArray(config.sourceClasses).includes(workflow.item.system.classIdentifier);
    }
    if (!config.channelDivinity || !isChannelDivinity(workflow.activity)) return false;
    const sourceClass = config.sourceClasses && itemUtils.getAdvancementSourceItem(workflow.item)?.identifier;
    return !sourceClass || dataUtils.toArray(config.sourceClasses).includes(sourceClass);
}
async function targeted({document: effect, sourceToken, workflow}) {
    if (!workflow.activity?.save) return;
    if (!effectUtils.isFromActor(effect, workflow.actor)) return;
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'sourceSaveDisadvantage', configKeys);
    if (!qualifies(config, workflow)) return;
    workflowUtils.grantRollModifier(workflow, 'dis', sourceToken.id, 'source-save-disadvantage', effect.name);
    if (!config.persistent) await documentUtils.deleteDocument(effect);
}
/**
 * Gives the bearer disadvantage on saves against the applier's spells or Channel Divinity.
 */
export const sourceSaveDisadvantage = {
    rules: 'all',
    version: '2.2.1',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect'],
    roll: [
        {
            pass: 'targetPreambleComplete',
            macro: targeted,
            priority: 55
        }
    ],
    genericConfig: {
        persistent: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SourceSaveDisadvantage.Persistent.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SourceSaveDisadvantage.Persistent.Hint'
        },
        channelDivinity: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SourceSaveDisadvantage.ChannelDivinity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SourceSaveDisadvantage.ChannelDivinity.Hint'
        },
        sourceClasses: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.SourceClasses.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.SourceClasses.Hint'
        }
    }
};
const configKeys = Object.keys(sourceSaveDisadvantage.genericConfig);
