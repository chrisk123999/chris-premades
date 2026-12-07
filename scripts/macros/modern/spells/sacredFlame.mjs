import {automationUtils, constants, rollUtils} from '../../../proxy.mjs';
function getCover(roll) {
    const label = _loc('DND5E.Cover');
    const added = roll.terms.filter(term => term instanceof foundry.dice.terms.NumericTerm && term.options?.flavor === label).reduce((total, term) => total + term.number, 0);
    return (Number(roll.data?.cover) || 0) + added;
}
async function ignoreCover({document: item, workflow}) {
    const maxCover = Number(automationUtils.getConfigValue(item, 'maxCover'));
    let changed = false;
    for (const target of workflow.saves.documents) {
        if (target.actor?.statuses.has('coverTotal')) continue;
        const saveRoll = workflow.targetSaveDetails?.[target.uuid]?.saveRoll;
        if (!saveRoll) continue;
        const cover = getCover(saveRoll);
        if (!cover || cover > maxCover) continue;
        const newRoll = await rollUtils.addToRoll(saveRoll, -cover);
        await workflow.buildSaveDisplayEntry(target, newRoll, newRoll.isSuccess, newRoll.options.target);
        workflow.updateSaveFailSets(target, newRoll.isSuccess);
        changed = true;
    }
    if (changed) await workflow.displaySaves(MidiQOL.configSettings().autoCheckSaves === 'whisper');
}
export const sacredFlame = {
    name: 'Sacred Flame',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemSavesComplete',
            macro: ignoreCover,
            priority: 50
        }
    ],
    config: {
        maxCover: {
            default: 5,
            type: 'select',
            label: 'DND5E.Cover',
            hint: 'CHRISPREMADES.Macros.Modern.SacredFlame.MaxCover.Hint',
            category: 'homebrew',
            get options() { return constants.coverOptions.filter(option => option.value !== 999); }
        }
    }
};
