import {activityUtils, actorUtils, dialogUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
async function spendSpellSlot({document: activity, config, macroClass: {identifier, source}}) {
    if (config.fontOfInspiration) return;
    if (!actorUtils.hasSpellSlots(activity.actor)) {
        Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Modern.FontOfInspiration.NoSlots', {notify: 'warn'});
        return true;
    }
    const recoveryTargets = activityUtils.getRecoveryPools(activity).filter(p =>
        p.uses.spent ? true : Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Generic.RestoreUses.NoneSpent', {format: {item: p.document.name}, notify: 'warn'})
    );
    if (!recoveryTargets.length) return true;
    const selection = (await dialogUtils.selectSpellSlots(activity.actor, activity.item.name, 'CHRISPREMADES.Macros.Modern.FontOfInspiration.Prompt', {maxAmount: 1, maxAmountMode: 'count'}))?.[0];
    if (!selection) return true;
    const scaling = (activity.actor.system.spells[selection.key]?.level ?? 1) - 1;
    await workflowUtils.syntheticActivityRoll(activity, [], {config: {fontOfInspiration: true, scaling}});
    return true;
}
export const fontOfInspiration = {
    name: 'Font of Inspiration',
    version: '2.0.2',
    rules: '2024',
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: spendSpellSlot,
            priority: 50
        }
    ]
};
