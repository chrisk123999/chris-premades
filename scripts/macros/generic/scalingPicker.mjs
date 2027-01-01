import {dialogUtils} from '../../proxy.mjs';
function isDialogSkipped(activity, config, dialog) {
    if (dialog.configure !== false) return false;
    return config.midiOptions?.configureDialog === false || activity.midiProperties.forceConsumeDialog === 'never' || !activity.shouldAutoConsume(config.workflow);
}
async function getCastSlot(activity, scaling) {
    const spell = activity.cachedSpell ?? await fromUuid(activity.spell.uuid);
    return `spell${(activity.spell.level ?? spell.system.level) + scaling}`;
}
async function pick({activity, config, dialog}) {
    if (isDialogSkipped(activity, config, dialog) || config.scaling !== undefined) return;
    const choice = await dialogUtils.selectScaling(activity, activity.item.name, 'CHRISPREMADES.Macros.Generic.ScalingPicker.' + (activity.requiresSpellSlot ? 'SelectSlot' : 'Select'));
    if (choice === false) return true;
    if (!choice) return;
    config.scaling = choice.scaling;
    const slot = activity.type === 'cast' ? await getCastSlot(activity, choice.scaling) : choice.slot;
    if (slot) config.spell = {...config.spell, slot};
    if (choice.consume && config.consume !== false) {
        const {resources} = choice.consume;
        if (activity.type === 'cast') config.cause = {...config.cause, activity: activity.relativeUUID, resources: resources.length === activity.consumption.targets.length || resources};
        else config.consume = {...config.consume, ...choice.consume};
    }
    dialog.configure = false;
}
async function itemPick(trigger) {
    if (trigger.document.documentName === 'Item') return await pick(trigger);
}
/**
 * Replaces the system's scaling dialog with a picker that shows what each choice costs and rolls. It also opens when
 * MidiQOL consumes resources without a dialog.
 */
export const scalingPicker = {
    rules: 'all',
    version: '2.2.2',
    category: 'uses',
    generic: true,
    documents: ['activity', 'item'],
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: pick,
            priority: 100
        },
        {
            pass: 'itemPreTargeting',
            macro: itemPick,
            priority: 100
        }
    ]
};
