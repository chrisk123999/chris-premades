import {actorUtils, dialogUtils, itemUtils, Logging, rollUtils, workflowUtils} from '../../../proxy.mjs';
async function succeed({actor, config, document: activity, macroClass: {identifier, source}, roll}) {
    if (roll.isSuccess) return;
    if (!config.isConcentration) return;
    if (!activity.item.system.uses.value) return Logging.addMacroWarning(source, identifier, `Mind Sharpener skipped without item uses. (activity) ${activity.uuid}`);
    if (actorUtils.hasUsedReaction(actor)) return Logging.addMacroWarning(source, identifier, `Mind Sharpener skipped with a spent reaction. (activity) ${activity.uuid}`);
    if (!itemUtils.getEquipmentState(activity.item)) return Logging.addMacroWarning(source, identifier, `Mind Sharpener skipped while not equipped. (item) ${activity.item.uuid}`);
    if (!await dialogUtils.confirmUseRollTotal(activity.item, roll.total)) return;
    await workflowUtils.syntheticActivityRoll(activity, []);
    return rollUtils.setTotalWithBonus(roll, roll.options.target ?? 99);
}
export const mindSharpener = {
    name: 'Mind Sharpener',
    version: '2.1.13',
    rules: 'all',
    save: [
        {
            pass: 'actorBonus',
            macro: succeed,
            priority: 200
        }
    ]
};
