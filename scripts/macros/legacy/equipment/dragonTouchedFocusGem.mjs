import {dialogUtils, itemUtils, Logging, workflowUtils} from '../../../proxy.mjs';
async function teleport({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.item.type !== 'spell' || !itemUtils.getEquipmentState(item) || !workflow.token) return;
    if (!['spell', 'pact'].includes(workflow.item.system.method) || !workflowUtils.getCastLevel(workflow)) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'gem-teleport');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Dragon-Touched Focus Gem skipped teleport because the gem-teleport activity is missing. (item) ${item.uuid}`);
    if (!await dialogUtils.confirmUseItem(activity)) return;
    await workflowUtils.syntheticActivityRoll(activity, [workflow.token.document], {consumeResources: false});
}
export const dragonTouchedFocusGem = {
    name: 'Dragon-Touched Focus (Stirring / Gem)',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'actorRollFinished',
            macro: teleport,
            priority: 50
        }
    ]
};
