import {activityUtils, actorUtils, automationUtils, dialogUtils, documentUtils, Logging, workflowUtils} from '../../proxy.mjs';
function isOwnUses(item, target) {
    return target.type === 'itemUses' && (!target.target || target.target === item.id);
}
function warn(document, msg, notify = 'warn') {
    Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(document), msg, {format: {feature: document.name, item: document.name}, notify});
    return true;
}
async function spellScaling(document, cost, localization, maxScaling) {
    const spells = document.actor.system.spells;
    const byLevel = cost.scaling.mode === 'level';
    const key = byLevel ? undefined : actorUtils.getSpellSlotKey(document.actor, cost.target);
    if (!byLevel && (spells[key]?.value ?? 0) < Number(cost.value)) return warn(document, 'CHRISPREMADES.Macros.Generic.RestoreUses.NoUses');
    const prompt = _loc('CAT.Dialog.UseExtraCost', {
        resource: _loc(byLevel ? localization : 'DND5E.CONSUMPTION.Type.SpellSlots.Label', {level: _loc('DND5E.spell')}),
        quantity: byLevel ? cost.value : '',
        document: document.name
    });
    const selection = (await dialogUtils.selectSpellSlots(document.actor, 'COMMON.Confirm', prompt, {
        maxAmount: byLevel ? 1 : Math.min(spells[key]?.value ?? Infinity, maxScaling),
        maxLevel: byLevel ? maxScaling : cost.target,
        maxAmountMode: 'count',
        minLevel: cost.target
    }))?.[0];
    if (!selection) return true;
    return byLevel ? (spells[selection.key]?.level ?? cost.target) - cost.target : selection.amount - 1;
}
async function tryRestore(document, restoreActivity) {
    const options = {};
    const cost = restoreActivity.consumption.targets.find(target => !isOwnUses(document, target));
    switch (cost?.type) {
        case 'itemUses': {
            const pool = document.actor.items.get(cost.target);
            if (pool && pool.system.uses.value < Number(cost.value)) return warn(document, 'CHRISPREMADES.Macros.Generic.RestoreUses.NoUses');
            if (!await dialogUtils.confirmUseExtraCost(document, cost.value, pool?.name ?? restoreActivity.name)) return true;
            break;
        }
        case 'spellSlots': {
            if (!actorUtils.hasSpellSlots(document.actor, cost.target)) return warn(document, 'CHRISPREMADES.Macros.Generic.RestoreUses.NoUses');
            const slot = `DND5E.CONSUMPTION.Type.SpellSlot.${dnd5e.utils.getPluralRules().select(cost.value)}`;
            if (restoreActivity.consumption.scaling.allowed && cost.scaling.mode) {
                const scaling = await spellScaling(document, cost, slot, Number(restoreActivity.consumption.scaling.max) || Infinity);
                if (scaling === true) return true;
                options.config = {scaling};
            } else {
                if ((document.actor.system.spells[actorUtils.getSpellSlotKey(document.actor, cost.target)]?.value ?? 0) < Number(cost.value))
                    return warn(document, 'CHRISPREMADES.Macros.Generic.RestoreUses.NoUses');
                if (!await dialogUtils.confirmUseExtraCost(document, cost.value, _loc(slot, {
                    level: CONFIG.DND5E.spellLevels[cost.target] ?? cost.target
                }))) return true;
            }
            break;
        }
        default: if (!await dialogUtils.confirmUseItem(restoreActivity)) return true;
    }
    await workflowUtils.completeActivityUse(restoreActivity, [], options);
}
async function early({document, activity, config}) {
    const settings = automationUtils.getGenericConfigValues(document, 'chris-premades', 'restoreUses', configKeys);
    const restoreActivity = document.system.activities.get(settings.restoreActivity) ?? document.system.activities.find(i => activityUtils.getRecoveryPools(i).some(pool => pool.document === document));
    if (!restoreActivity) return;
    const uses = document.system.uses;
    if (activity.id === restoreActivity.id) {
        if (!uses.spent)
            return warn(document, 'CHRISPREMADES.Macros.Generic.RestoreUses.NoneSpent', 'info');
        if (settings.requireEmpty && uses.value)
            return warn(document, 'CHRISPREMADES.Macros.Generic.RestoreUses.NotEmpty', 'info');
        return;
    }
    if (!settings.offerRestore || uses.value || config.consume === false || config.consume?.resources === false) return;
    if (!activity.consumption.targets.some(target => isOwnUses(document, target) && Number(target.value) > 0)) return;
    if ((await tryRestore(document, restoreActivity)) === true) return true;
    const freshActivity = document.actor.items.get(document.id)?.system.activities.get(activity.id);
    if (!freshActivity) return true;
    const targets = new MidiQOL.TokenDocumentSet(config.midiOptions?.targetsToUse ?? []).documents;
    await workflowUtils.completeActivityUse(freshActivity, targets, {config});
    return true;
}
/**
 * Controls when this item's restore activity can be used, and offers to run it when another activity needs a use and
 * none remain. The restore activity is blocked while no uses are spent. After an offered restore, the original
 * activity is used again.
 */
export const restoreUses = {
    rules: 'all',
    version: '2.1.9',
    category: 'uses',
    generic: true,
    documents: ['item'],
    roll: [
        {
            pass: 'itemPreTargeting',
            macro: early,
            priority: 50
        }
    ],
    genericConfig: {
        restoreActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RestoreUses.RestoreActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RestoreUses.RestoreActivity.Hint'
        },
        requireEmpty: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RestoreUses.RequireEmpty.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RestoreUses.RequireEmpty.Hint'
        },
        offerRestore: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RestoreUses.OfferRestore.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RestoreUses.OfferRestore.Hint'
        }
    }
};
const configKeys = Object.keys(restoreUses.genericConfig);
