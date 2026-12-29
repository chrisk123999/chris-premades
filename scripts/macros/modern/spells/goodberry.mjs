import {cpr} from '../../../module.mjs';
import {automationUtils, compendiumUtils, documentUtils, effectUtils, itemUtils, Logging} from '../../../proxy.mjs';
async function use({document: item, macroClass: {identifier, source}, workflow}) {
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'goodberry');
    if (!sourceEffect) return Logging.addMacroWarning(source, identifier, `Goodberry exited early without its timer effect. (item) ${item.uuid}`, {notify: 'warn'});
    const berryData = await compendiumUtils.getDocumentByIdentifier(cpr.packs.misc.automationItems, 'goodberry-berry', {object: true});
    if (!berryData) return Logging.addMacroWarning(source, identifier, 'Goodberry Berry missing from the automation items compendium.', {notify: 'warn'});
    const {count, hours} = automationUtils.getConfigValues(item, ['count', 'hours']);
    berryData.system.quantity = count;
    const effectData = documentUtils.getEffectData(workflow.activity, {id: sourceEffect.id, duration: {value: hours, units: 'hours'}});
    const [effect] = await effectUtils.createEffects(workflow.actor, [effectData]) ?? [];
    if (!effect) return;
    await itemUtils.createItems(workflow.actor, [berryData], {favorite: true, parentEntity: effect});
}
export const goodberry = {
    name: 'Goodberry',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: {
        count: {
            default: 10,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Modern.Goodberry.Count.Label',
            category: 'homebrew'
        },
        hours: {
            default: 24,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Modern.Goodberry.Hours.Label',
            category: 'homebrew'
        }
    }
};
