import {automationUtils, documentUtils, itemUtils} from '../../../../../proxy.mjs';
async function guidingWhispers({document: item}) {
    const spells = item.actor.items.filter(spell => spell.type === 'spell' && documentUtils.getIdentifier(spell) === 'guidance' && !documentUtils.getEffectByIdentifier(spell, 'channeler'));
    if (!spells.length) return;
    const effectData = documentUtils.getBaseEffectData(item, {
        name: item.name,
        img: item.img,
        origin: item.uuid,
        identifier: 'channeler',
        changes: [
            {key: 'system.range.value', type: 'override', value: String(automationUtils.getConfigValue(item, 'range')), priority: 20},
            {key: 'system.range.units', type: 'override', value: 'ft', priority: 20}
        ]
    });
    const enchantments = await Promise.all(spells.map(spell => itemUtils.enchantItem(spell, effectData)));
    await documentUtils.makeDependent(item, enchantments.filter(Boolean));
}
export const channeler = {
    name: 'Channeler',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorPreTargeting',
            macro: guidingWhispers,
            priority: 50
        }
    ],
    item: [
        {
            pass: 'created',
            macro: guidingWhispers,
            priority: 50
        },
        {
            pass: 'medkit',
            macro: guidingWhispers,
            priority: 50
        }
    ],
    config: {
        range: {
            default: 60,
            type: 'number',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Range'
        }
    }
};
