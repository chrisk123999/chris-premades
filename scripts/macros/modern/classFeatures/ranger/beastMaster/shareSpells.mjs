import {automationUtils, dialogUtils, Logging, summonUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function early({document: item, macroClass: {identifier, source}, workflow, token}) {
    if (workflow.item?.type !== 'spell') return;
    if (!workflow.targets.has(token)) return;
    const companionToken = summonUtils.getSummonsByIdentifier('primalCompanion', {actor: workflow.actor})[0]?.token;
    if (!companionToken) return;
    const range = automationUtils.getConfigValue(item, 'range');
    if (!tokenUtils.isWithinDistance(token, companionToken, range)) return Logging.addMacroWarning(source, identifier, `Share Spells skipped a companion out of range. (item) ${item.uuid}, (companion) ${companionToken.uuid} (range) ${range}`);
    if (!await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Modern.ShareSpells.Confirm', {spell: workflow.item.name, name: companionToken.name}))) return;
    await workflowUtils.updateTargets(workflow, [...workflow.targets.documents, companionToken]);
}
export const shareSpells = {
    name: 'Share Spells',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorTargeting',
            macro: early,
            priority: 250
        }
    ],
    config: {
        range: {
            default: 30,
            type: 'number',
            label: 'CHRISPREMADES.Config.Range',
            category: 'homebrew'
        }
    }
};
