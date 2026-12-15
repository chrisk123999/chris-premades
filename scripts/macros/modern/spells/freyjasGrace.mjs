import {actorUtils, automationUtils, constants, dialogUtils, Logging, rollUtils, workflowUtils} from '../../../proxy.mjs';
async function reroll({config, document: activity, macroClass: {identifier, source}, message, roll: original}) {
    if (original.isSuccess) return;
    if (actorUtils.hasAntimagic(activity.actor)) return;
    if (actorUtils.hasUsedReaction(activity.actor)) return;
    if (!actorUtils.hasSpellSlots(activity.actor, activity.item.system.level)) return;
    const ability = automationUtils.getConfigValue(activity.item, 'ability') || 'cha';
    const atLevel = (await dialogUtils.selectSpellSlots(activity.actor, 'COMMON.Confirm',
        `${_loc('CAT.Dialog.UseRollTotal', {
            document: activity.item.name,
            rollTotal: original.total
        })}<br>${_loc('DND5E.SavingThrowRoll', {
            ability: CONFIG.DND5E.abilities[ability]?.label
        })}`,
        {maxAmount: 1, maxAmountMode: 'count', minLevel: activity.item.system.level}
    ))?.[0]?.key;
    if (!atLevel) return;
    await workflowUtils.syntheticActivityRoll(activity, [], {atLevel});
    const roll = await rollUtils.requestRoll(activity.actor, 'save', ability, {
        disadvantage: config.disadvantage ?? original.options.disadvantage,
        advantage: config.advantage ?? original.options.advantage,
        mode: original.options.rollMode,
        rollDC: original.options.target,
        message: false
    });
    if (!roll) return Logging.addMacroWarning(source, identifier, `Freyja's Grace failed to reroll a save. (actor) ${activity.actor.uuid}`);
    config.ability = ability;
    message.create = false;
    return roll;
}
export const freyjasGrace = {
    name: 'Freyja\'s Grace',
    version: '2.2.0',
    rules: '2024',
    save: [
        {
            pass: 'actorBonus',
            macro: reroll,
            priority: 200
        }
    ],
    config: {
        ability: {
            default: 'cha',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Ability',
            get options() { return constants.abilityOptions; }
        }
    }
};
