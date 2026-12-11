import {applications, automationUtils, documentUtils, Logging, uiUtils} from '../../proxy.mjs';
async function chooseVariant({document: item, macroClass: {identifier, source}}) {
    const config = automationUtils.getGenericConfigValues(item, source, identifier, Object.keys(chooseAutomationVariant.genericConfig));
    const log = (msg, notify) => Logging.addMacroWarning(source, identifier, `${msg} (item) ${item.uuid} (item identifier) ${documentUtils.getIdentifier(item)}`, {notify});
    if (config.ddbiOnly && !item.flags.ddbimporter) return log('Choose Automation Variant skipped an item not from DDBI.');
    if (!config.identifiers.length) return log('Choose Automation Variant ran without identifiers for variants.');
    const options = automationUtils.sortByPriority((await Promise.all(config.identifiers.map(async i => {
        item.system.identifier = i;
        return await Promise.all((automationUtils.getAvailableAutomations(item) ?? []).map(async a => {
            const i = await fromUuid(a.uuid);
            if (i) return {item: i, source: a.source, version: a.version};
        }));
    }))).flat().filter(Boolean));
    if (!options.length) return log(_loc('CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.Failed', {name: item.name, identifiers: config.identifiers.join(', ')}), 'error');
    const choice = await applications.DialogApp.dialog(
        item.name,
        _loc('CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.Prompt', {feature: item.name}),
        await Promise.all(Object.entries(Object.groupBy(options, ({source}) => source)).map(async ([source, entries], i) => [
            'radio',
            await Promise.all(entries.map(async (o, j) => ({
                name: o.item.id,
                label: o.item.name,
                options: {
                    image: o.item.img,
                    isChecked: i === 0 && j === 0,
                    tags: [
                        {
                            label: `${_loc('DND5E.SOURCE.FIELDS.source.book.label')}: ${o.item.system.source.book}`,
                            tooltip: CONFIG.DND5E.sourceBooks[o.item.system.source.book],
                            id: 'book'
                        },
                        {label: `${_loc('PACKAGE.TagVersion')} ${o.version}`, id: 'version'}
                    ],
                    tooltip: await uiUtils.enrichHTML(o.item.system.description.value, o.item.getRollData()),
                    onchange: ({input, fullContext}) => {
                        fullContext.inputs.forEach(inp =>
                            inp.options.forEach(opt => opt.isChecked = opt.id === input.id)
                        );
                        return true;
                    }
                }
            }))),
            {radioName: i + '.automation', legend: automationUtils.getSourceName(source)}
        ])),
        'okCancel'
    );
    const selection = Object.values(choice ?? {}).find(c => c.automation)?.automation;
    const automation = selection ? options.find(o => o.item.id === selection) : undefined;
    if (!choice?.buttons) return;
    if (!automation) return;
    item.system.identifier = automation.item.system.identifier;
    await automationUtils.updateItem(item, {source});
}
/**
 * Some features offer a one-time choice of several different abilities, but content modules provide the item
 * under one identifier. This generic fetches automations for those variants and offers them in a dialog prompt
 * when the item with this macro is added to a character, munched or catkitted.
 */
export const chooseAutomationVariant = {
    rules: 'all',
    version: '2.1.14',
    category: 'utility',
    generic: true,
    documents: ['item'],
    item: ['created', 'medkit', 'munched'].map(pass => ({
        pass, macro: chooseVariant, priority: 50
    })),
    genericConfig: {
        ddbiOnly: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.DDBI',
            hint: 'CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.DDBIHint'
        },
        identifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.ChooseAutomationVariant.Identifiers'
        }
    }
};
