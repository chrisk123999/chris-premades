import {automationUtils, constants} from '../../../../proxy.mjs';
import {recoverSlots} from '../../../generic/spellSlotRecovery.mjs';
async function use({workflow}) {
    const formula = automationUtils.getConfigValue(workflow.item, 'formula');
    const bonuses = await automationUtils.calledEvent('arcaneRecoveryBonus', workflow.actor, {multiResult: true, canOverlap: true, data: {workflow}}) ?? [];
    const bonus = bonuses.reduce((total, value) => total + (value.bonus ?? 0), 0);
    await recoverSlots(workflow, formula + ' + ' + bonus, automationUtils.getConfigValue(workflow.item, 'maxSlotLevel') ?? 5);
}
export const arcaneRecovery = {
    name: 'Arcane Recovery',
    version: '2.2.0',
    rules: 'all',
    notes: 'Use the "actorArcaneRecoveryBonus" called event (async) to modify the number of spell slots that can be recovered.\n\tData available: workflow.',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: {
        formula: {
            default: 'ceil(@classes.wizard.levels / 2)',
            type: 'formula',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Formula'
        },
        maxSlotLevel: {
            default: 5,
            type: 'select',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.MaxLevel',
            get options() { return constants.spellSlotOptions; }
        }
    }
};
