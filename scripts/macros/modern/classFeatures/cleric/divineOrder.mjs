import {dialogUtils, documentUtils, queryUtils} from '../../../../proxy.mjs';
async function choose(item) {
    const options = item.effects.filter(effect => effect.transfer);
    if (!options.length) return;
    const choice = await dialogUtils.buttonDialog(item.name, 'CHRISPREMADES.Macros.Modern.DivineOrder.Choose', options.map(effect => [effect.name, effect.id]), {userId: queryUtils.firstOwner(item.actor, true)});
    if (!choice) return;
    await documentUtils.updateEmbeddedDocuments(item, 'ActiveEffect', options.map(effect => ({_id: effect.id, disabled: effect.id !== choice})));
}
async function use({document: item, workflow}) {
    if (workflow.activity.identifier === 'choose') await choose(item);
}
async function added({document: item, massApply}) {
    if (massApply || item.effects.some(effect => effect.transfer && !effect.disabled)) return;
    await choose(item);
}
export const divineOrder = {
    name: 'Divine Order',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    item: [
        {
            pass: 'created',
            macro: added,
            priority: 50
        },
        {
            pass: 'medkit',
            macro: added,
            priority: 50
        }
    ]
};
export const primalOrder = {
    ...divineOrder,
    name: 'Primal Order'
};
