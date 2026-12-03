import {automationUtils, dialogUtils, documentUtils, Logging} from '../../proxy.mjs';
async function chooseVariant({document: item, macroClass: {identifier, source}}) {
    const config = automationUtils.getGenericConfigValues(item, source, identifier, Object.keys(chooseAutomationVariant.genericConfig));
    const log = (msg, notify) => Logging.addMacroWarning(source, identifier, `${msg} (item) ${item.uuid} (item identifier) ${documentUtils.getIdentifier(item)}`, {notify});
    if (!config.identifiers.length) return log('Choose Automation Variant ran without identifiers for variants.');
    const options = (await Promise.all(config.identifiers.map(async i => {
        item.system.identifier = i;
        return await Promise.all((automationUtils.getAvailableAutomations(item) ?? []).map(a => fromUuid(a.uuid)));
    }))).flat().filter(Boolean);
    if (!options.length) return;
    const choice = await dialogUtils.selectDocumentDialog(item.name, _loc('CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.Prompt', {feature: item.name}), options, {displayTooltips: true});
    if (!choice) return;
    item.system.identifier = choice.system.identifier;
    await automationUtils.updateItem(item, {source});
}
/**
 * Some features offer a one-time choice of several different abilities, but content modules provide the item
 * under one identifier. This generic fetches automations for those variants and offers them in a dialog when
 * the item with this macro is added to a character, munched or catkitted.
 */
export const chooseAutomationVariant = {
    rules: 'all',
    version: '2.1.12',
    category: 'utility',
    generic: true,
    documents: ['item'],
    item: ['created', 'medkit', 'munched'].map(pass => ({
        pass, macro: chooseVariant, priority: 50
    })),
    genericConfig: {
        identifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.Identifiers'
        }
    }
};
