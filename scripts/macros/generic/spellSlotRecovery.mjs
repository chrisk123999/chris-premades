import {actorUtils, automationUtils, dialogUtils, Logging, rollUtils, workflowUtils} from '../../proxy.mjs';
export async function recoverSlots(workflow, formula, maxSlotLevel, mode = 'level') {
    const {activity, actor} = workflow;
    const maxLevel = (await rollUtils.rollDice(String(maxSlotLevel || 9), {document: activity})).total;
    if (!Object.values(actor.system.spells).some(slot => slot.max > 0 && slot.value < slot.max && slot.level <= maxLevel)) {
        await workflowUtils.refundUse(workflow);
        Logging.addMacroWarning('chris-premades', activity.item.name, `No expended spell slots of level ${maxLevel} or lower.`);
        return;
    }
    const totalSlots = (await rollUtils.rollDice(formula, {document: activity})).total;
    const content = mode === 'count' ? _loc('CHRISPREMADES.Macros.Generic.SpellSlotRecovery.CountContext', {count: totalSlots, level: maxLevel}) : _loc('CHRISPREMADES.Macros.Modern.ArcaneRecovery.Context', {totalSlots});
    const selection = await dialogUtils.selectSpellSlots(actor, activity.item.name, content, {
        maxLevel,
        maxAmount: totalSlots,
        maxAmountMode: mode,
        recover: true
    });
    if (!selection?.length) {
        await workflowUtils.refundUse(workflow);
        return;
    }
    await Promise.all(selection.map(slot => actorUtils.recoverSpellSlots(actor, slot.key, {amount: slot.amount})));
}
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity?.uuid !== activity.uuid) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'spellSlotRecovery', configKeys);
    if (!config.formula) return Logging.addMacroWarning(source, identifier, `Spell Slot Recovery skipped: no formula configured. (activity) ${activity.uuid}`);
    await recoverSlots(workflow, config.formula, config.maxSlotLevel, config.mode);
}
/**
 * Recovers expended spell slots chosen by the user, up to a maximum slot level.
 */
export const spellSlotRecovery = {
    rules: 'all',
    version: '2.2.1',
    category: 'utility',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        formula: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula',
            hint: 'CHRISPREMADES.Macros.Generic.SpellSlotRecovery.Formula.Hint'
        },
        mode: {
            default: 'level',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SpellSlotRecovery.Mode.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SpellSlotRecovery.Mode.Hint',
            options: [
                {value: 'level', label: 'CHRISPREMADES.Macros.Generic.SpellSlotRecovery.Mode.Level'},
                {value: 'count', label: 'CHRISPREMADES.Macros.Generic.SpellSlotRecovery.Mode.Count'}
            ]
        },
        maxSlotLevel: {
            default: '5',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxLevel',
            hint: 'CHRISPREMADES.Macros.Generic.SpellSlotRecovery.MaxSlotLevel.Hint'
        }
    }
};
const configKeys = Object.keys(spellSlotRecovery.genericConfig);
