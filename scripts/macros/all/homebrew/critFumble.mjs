import {dialogUtils, Logging, rollUtils, workflowUtils} from '../../../proxy.mjs';
const modes = {
    random: {random: true, critical: true, fumble: true},
    selected: {random: false, critical: true, fumble: true},
    randomCritical: {random: true, critical: true, fumble: false},
    selectedCritical: {random: false, critical: true, fumble: false},
    randomFumble: {random: true, critical: false, fumble: true},
    selectedFumble: {random: false, critical: false, fumble: true}
};
async function rollItem(type, mode, workflow) {
    const pack = game.packs.get(game.settings.get('chris-premades', type === 'critical' ? 'criticalCompendium' : 'fumbleCompendium'));
    if (!pack) return Logging.addMacroWarning('chris-premades', 'crit-fumble', `Critical/Fumble skipped, configured compendium not found. (setting) ${type === 'critical' ? 'criticalCompendium' : 'fumbleCompendium'}`, {notify: 'warn'});
    const index = [...await pack.getIndex()].sort((a, b) => a.name.localeCompare(b.name, 'en', {sensitivity: 'base'}));
    if (!index.length) return Logging.addMacroWarning('chris-premades', 'crit-fumble', `Critical/Fumble skipped, configured compendium is empty. (pack) ${pack.collection}`, {notify: 'warn'});
    let entry;
    if (mode.random) {
        const {roll} = await rollUtils.rollDice('1d' + index.length, {message: true, flavor: pack.title, speaker: ChatMessage.implementation.getSpeaker({token: workflow.token.document})});
        entry = index[roll.total - 1];
    } else {
        entry = await dialogUtils.selectDocumentDialog(pack.title, 'CHRISPREMADES.Settings.CriticalFumbleMode.Select', index);
    }
    if (!entry) return;
    const itemData = (await pack.getDocument(entry._id)).toObject();
    const selfTarget = Object.values(itemData.system.activities ?? {})[0]?.target?.affects?.type === 'self';
    const options = {};
    workflowUtils.setWorkflowProperty(options, 'critFumble', true);
    await workflowUtils.syntheticItemDataRoll(itemData, workflow.actor, selfTarget ? [workflow.token.document] : (type === 'critical' ? workflow.hitTargets : workflow.targets).documents, {options});
}
async function attackRollComplete(workflow) {
    const mode = modes[game.settings.get('chris-premades', 'criticalFumbleMode')];
    if (!mode || !workflow.attackRoll || !workflow.token || workflowUtils.getWorkflowProperty(workflow, 'critFumble')) return;
    if (workflow.isCritical && mode.critical) await rollItem('critical', mode, workflow);
    if (workflow.isFumble && mode.fumble) await rollItem('fumble', mode, workflow);
}
export const critFumbleHooks = {attackRollComplete};
