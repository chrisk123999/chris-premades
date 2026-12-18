import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, documentUtils, effectUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
const pending = new Set();
async function useItem(document, config, {identifier, source}) {
    if (document.system.equipped === false) return;
    if (document.system.uses?.max && !document.system.uses.value) return Logging.addMacroWarning(source, identifier, `Use On Death skipped: no uses remaining. (item) ${document.uuid}`);
    if (config.confirm && !await dialogUtils.confirmUseItem(document, {userId: queryUtils.firstOwner(document.actor, true)})) return;
    await workflowUtils.completeItemUse(document, [], {options: {workflowOptions: {allowIncapacitated: true}}});
}
async function useFromEffect(document, config, {identifier, source}) {
    const origin = effectUtils.getOriginActivitySync(document);
    const activity = origin?.item.system.activities.get(config.activity);
    if (!activity) return Logging.addMacroWarning(source, identifier, `Use On Death skipped: activity not found on the effect's origin item. (effect) ${document.uuid} (activity) ${config.activity}`);
    const sourceToken = actorUtils.getFirstToken(activity.actor);
    if (!sourceToken || !activityUtils.checkCosts(activity)) return;
    const bearer = actorUtils.getFirstToken(document.parent);
    const range = activityUtils.getRange(activity, {token: sourceToken});
    const candidates = tokenUtils.findNearby(sourceToken, range ?? 0, {includeIncapacitated: false}).filter(token => token !== bearer);
    if (!candidates.length) return Logging.addMacroWarning(source, identifier, `Use On Death skipped: no creature within range. (effect) ${document.uuid}`);
    const userId = queryUtils.firstOwner(activity.actor, true);
    const target = (await dialogUtils.selectTargetDialog(activity.item.name, _loc('CHRISPREMADES.Macros.Generic.UseOnDeath.Transfer', {name: document.name}), candidates, {userId}))?.result;
    if (!target?.actor) return;
    const {start, duration} = document.toObject();
    await workflowUtils.completeActivityUse(activity, [target], {userId});
    const moved = target.actor.effects.find(effect => documentUtils.getIdentifier(effect) === documentUtils.getIdentifier(document) && effectUtils.getOriginActivitySync(effect)?.item === activity.item);
    if (moved && start) await documentUtils.update(moved, {start, duration});
}
async function trigger(document, config, macroClass) {
    if (pending.has(document.uuid)) return;
    pending.add(document.uuid);
    try {
        if (document.documentName === 'ActiveEffect') await useFromEffect(document, config, macroClass);
        else await useItem(document, config, macroClass);
    } finally {
        pending.delete(document.uuid);
    }
}
async function statusGained({document, effect, macroClass}) {
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'useOnDeath', configKeys);
    if (config.statuses.some(status => effect.statuses.has(status))) await trigger(document, config, macroClass);
}
async function damaged({document, macroClass, workflow}) {
    const actor = document.documentName === 'ActiveEffect' ? document.parent : document.actor;
    if (actor.system.attributes.hp.value > 0) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'useOnDeath', configKeys);
    if (config.zeroHP && workflow.damageList?.find(entry => entry.actorUuid === actor.uuid)?.oldHP > 0) await trigger(document, config, macroClass);
}
/**
 * Uses this item when its owner gains a chosen status or drops to 0 Hit Points. On an effect, offers to move the effect
 * to another creature.
 */
export const useOnDeath = {
    rules: 'all',
    version: '2.2.1',
    category: 'uses',
    generic: true,
    documents: ['item', 'activeeffect'],
    effect: [
        {
            pass: 'actorCreated',
            macro: statusGained,
            priority: 50
        }
    ],
    roll: [
        {
            pass: 'targetRollFinished',
            macro: damaged,
            priority: 50
        }
    ],
    genericConfig: {
        statuses: {
            default: ['dead'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnDeath.Statuses.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnDeath.Statuses.Hint',
            get options() { return constants.statusOptions; }
        },
        zeroHP: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnDeath.ZeroHP.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnDeath.ZeroHP.Hint'
        },
        confirm: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.PromptToUse',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnDeath.Confirm.Hint'
        },
        activity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnDeath.Activity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnDeath.Activity.Hint'
        }
    }
};
const configKeys = Object.keys(useOnDeath.genericConfig);
