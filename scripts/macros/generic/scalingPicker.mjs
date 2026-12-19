import {dialogUtils} from '../../proxy.mjs';
async function pick({activity, config, dialog}) {
    if (dialog.configure === false || config.scaling !== undefined) return;
    const choice = await dialogUtils.selectScaling(activity, activity.item.name, 'CHRISPREMADES.Macros.Generic.ScalingPicker.' + (activity.requiresSpellSlot ? 'SelectSlot' : 'Select'));
    if (choice === false) return true;
    if (!choice) return;
    config.scaling = choice.scaling;
    if (choice.slot) config.spell = {...config.spell, slot: choice.slot};
    if (choice.consume && config.consume !== false) config.consume = {...config.consume, ...choice.consume};
    dialog.configure = false;
}
async function itemPick(trigger) {
    if (trigger.document.documentName === 'Item') return await pick(trigger);
}
/**
 * Replaces the system's scaling dialog with a picker that shows what each choice costs and rolls.
 */
export const scalingPicker = {
    rules: 'all',
    version: '2.2.1',
    category: 'uses',
    generic: true,
    documents: ['activity', 'item'],
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: pick,
            priority: 50
        },
        {
            pass: 'itemPreTargeting',
            macro: itemPick,
            priority: 50
        }
    ]
};
