import {actorUtils, automationUtils, documentUtils, itemUtils, Logging} from '../../proxy.mjs';
export async function addItemEnchantment(feature, target, identifier, {name, img, changes = []} = {}) {
    const current = documentUtils.getEffectByIdentifier(target, identifier, {excludeHidden: true});
    const parent = current?.flags.dnd5e?.dependentOn;
    const existing = parent && !fromUuidSync(parent, {strict: false}) ? undefined : current;
    const effectData = feature && changes.length ? documentUtils.getEffectData(feature, {identifier, parentEntity: feature, changes, defaults: {name, img}}) : undefined;
    const pairs = list => list.map(change => [change.key, change.value]);
    if (existing && foundry.utils.equals(pairs(existing.system.changes), pairs(effectData?.system.changes ?? []))) return;
    if (existing) await documentUtils.deleteDocument(existing);
    if (effectData) await itemUtils.enchantItem(target, effectData);
}
async function added({document, macroClass}) {
    const {identifier, effect: effectId} = automationUtils.getGenericConfigValues(document, 'chris-premades', 'itemEnchantment', configKeys);
    const target = identifier ? actorUtils.getItemByIdentifier(document.actor, identifier) : undefined;
    if (!target) return Logging.addMacroWarning(macroClass.source, macroClass.identifier, `Item Enchantment skipped: target item not found. (item) ${document.uuid} (identifier) ${identifier}`);
    const enchantment = document.effects.get(effectId);
    if (!enchantment) return Logging.addMacroWarning(macroClass.source, macroClass.identifier, `Item Enchantment skipped: enchantment effect not found. (item) ${document.uuid} (effect) ${effectId}`);
    await addItemEnchantment(document, target, 'enchantment-' + documentUtils.getIdentifier(document), {name: enchantment.name, img: enchantment.img, changes: enchantment.toObject().system.changes});
}
/**
 * Enchants another item on the actor with the changes of one of this item's effects when this item is added. The
 * enchantment is replaced when those changes differ.
 */
export const itemEnchantment = {
    version: '2.2.2',
    rules: 'all',
    category: 'mechanics',
    generic: true,
    documents: ['item'],
    item: [
        {pass: 'created', macro: added, priority: 50},
        {pass: 'medkit', macro: added, priority: 50},
        {pass: 'munched', macro: added, priority: 50}
    ],
    genericConfig: {
        identifier: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifier',
            hint: 'CHRISPREMADES.Macros.Generic.ItemEnchantment.Identifier.Hint'
        },
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.ItemEnchantment.Effect.Hint'
        }
    }
};
const configKeys = Object.keys(itemEnchantment.genericConfig);
