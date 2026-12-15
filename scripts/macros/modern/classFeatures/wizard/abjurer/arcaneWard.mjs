import {actorUtils, dialogUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function spendSpellSlot({document: activity, config, macroClass: {identifier, source}}) {
    if (config.arcaneWard) return;
    const warn = (msg, format) => {
        Logging.addMacroWarning(source, identifier, msg, {notify: true, format});
        return true;
    };
    if (!actorUtils.hasSpellSlots(activity.actor))
        return warn('CHRISPREMADES.Macros.Modern.FontOfInspiration.NoSlots');
    if (!activity.item.system.uses.spent)
        return warn('CHRISPREMADES.Macros.Generic.RestoreUses.NoneSpent', {item: activity.item.name});
    const selection = (await dialogUtils.selectSpellSlots(activity.actor, activity.item.name, 'CHRISPREMADES.Macros.Modern.FontOfInspiration.Prompt', {maxAmount: 1, maxAmountMode: 'count'}))?.[0];
    if (selection) await workflowUtils.syntheticActivityRoll(activity, [], {config: {
        scaling: (activity.actor.system.spells[selection.key]?.level ?? 1) - 1,
        arcaneWard: true
    }});
    return true;
}
export const arcaneWardSpendSlot = {
    name: 'Arcane Ward',
    version: '2.2.0',
    rules: '2024',
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: spendSpellSlot,
            priority: 50
        }
    ]
};
