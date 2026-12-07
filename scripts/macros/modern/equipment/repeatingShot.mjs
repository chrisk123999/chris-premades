import {constants, documentUtils, itemUtils} from '../../../proxy.mjs';
async function createAmmunition({document: item, activity}) {
    if (activity.type !== 'attack' || !item.system.properties.has('amm')) return;
    if (item.system.ammunitionOptions?.some(option => !option.disabled)) return;
    const effectData = documentUtils.getBaseEffectData(item, {
        name: item.name,
        img: constants.tempConditionIcon,
        origin: item.uuid,
        changes: [{key: 'system.properties', type: 'subtract', value: 'amm', priority: 20}],
        specialDuration: ['endOfWorkflow']
    });
    await itemUtils.enchantItem(item, effectData);
}
export const repeatingShot = {
    name: 'Repeating Shot',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreTargeting',
            macro: createAmmunition,
            priority: 50
        }
    ]
};
