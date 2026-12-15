import {activityUtils, actorUtils, dialogUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function spendSpellSlot({document: activity, config, macroClass: {identifier, source}}) {
    if (config.distantTransposition) return;
    const warn = (msg, format) => {
        Logging.addMacroWarning(source, identifier, msg, {notify: true, format});
        return true;
    };
    const minLevel = activity.consumption.targets.find(c => c.type === 'spellSlots' && c.scaling.mode === 'level')?.target ?? 3;
    if (!actorUtils.hasSpellSlots(activity.actor, minLevel))
        return warn('CHRISPREMADES.Macros.Modern.FontOfInspiration.NoSlots');
    const restore = activityUtils.getRecoveryPools(activity).filter(({document, uses}) =>
        uses.spent ? true : !warn('CHRISPREMADES.Macros.Generic.RestoreUses.NoneSpent', {item: document.name})
    );
    if (!restore.length) return true;
    const selection = (await dialogUtils.selectSpellSlots(activity.actor, activity.item.name, 'CHRISPREMADES.Macros.Modern.FontOfInspiration.Prompt', {
        minLevel, maxAmount: 1, maxAmountMode: 'count'
    }))?.[0];
    if (selection) await workflowUtils.syntheticActivityRoll(activity, [], {config: {
        scaling: (activity.actor.system.spells[selection.key]?.level ?? 1) - minLevel,
        distantTransposition: true
    }});
    return true;
}
export const distantTransposition = {
    name: 'Distant Transposition',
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
