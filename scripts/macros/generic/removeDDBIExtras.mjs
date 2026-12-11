import {actorUtils, automationUtils, constants, documentUtils, Logging} from '../../proxy.mjs';
async function removeItems({document: item, macroClass: {identifier, source}}) {
    const config = automationUtils.getGenericConfigValues(item, source, identifier, Object.keys(removeDDBIExtras.genericConfig));
    if (!config.identifiers.length) return;
    const items = actorUtils.getItemByIdentifiers(item.actor, config.identifiers, {multiple: true, type: config.type}).filter(i => {
        if (!i) return;
        if (!config.cautious || i.flags.ddbimporter) return true;
        return Logging.addMacroWarning(source, identifier, `Remove DDBI Extras skipped a matching item not from DDBI. (macro item) ${item.uuid} (match item) ${i.uuid} (identifier) ${i.system.identifier}`);
    }).map(i => i.id);
    if (!items.length) return;
    const deleted = await documentUtils.deleteEmbeddedDocuments(item.actor, 'Item', items);
    const warnList = deleted.map(i => `${i.system.identifier} (${i.uuid})`);
    Logging.addMacroWarning(source, identifier, `Remove DDBI Extras deleted items for ${item.system.identifier} (${item.uuid})\n>\t${warnList.join('\n>\t')}`);
}
/** Deletes items from the specified list of identifiers when the attached item is munched, catkitted or added to a character. */
export const removeDDBIExtras = {
    version: '2.1.14',
    rules: 'all',
    generic: true,
    category: 'utility',
    documents: ['item'],
    item: ['created', 'medkit', 'munched'].map(pass => ({
        pass, macro: removeItems, priority: 50
    })),
    genericConfig: {
        identifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.RemoveDDBIExtras.Identifiers'
        },
        type: {
            default: 'feat',
            type: 'select',
            category: 'behavior',
            label: 'CAT.MEDKIT.DocProps.Restrictions.Type.Label',
            get options() { return constants.usableItemTypes; }
        },
        cautious: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RemoveDDBIExtras.Cautious',
            hint: 'CHRISPREMADES.Macros.Generic.RemoveDDBIExtras.CautiousHint'
        }
    }
};
