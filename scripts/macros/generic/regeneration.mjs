import {actorUtils, automationUtils, constants, documentUtils, effectUtils, genericUtils, Logging, workflowUtils} from '../../proxy.mjs';
function stateEffect(item, identifier, name, showIcon) {
    const effectData = documentUtils.getBaseEffectData(item, {name: _loc(name), img: item.img, origin: item.uuid, identifier});
    effectData.showIcon = showIcon ? 2 : 0;
    genericUtils.setProperty(effectData, 'flags.cat.specialDuration', ['turnStart']);
    return effectData;
}
async function revive(item, token) {
    const actor = item.actor;
    const dead = actorUtils.getEffectByStatusID(actor, 'dead');
    if (dead) await documentUtils.deleteDocument(dead);
    if (token.combatant.defeated) await documentUtils.update(token.combatant, {defeated: false});
    if (documentUtils.getEffectByIdentifier(actor, 'falseDead')) return;
    const effectData = documentUtils.getBaseEffectData(item, {name: _loc('CHRISPREMADES.Macros.Generic.Regeneration.FalseDead'), img: 'systems/dnd5e/icons/svg/statuses/dead.svg', origin: item.uuid, identifier: 'falseDead'});
    effectData.statuses = ['prone'];
    effectData.showIcon = 2;
    genericUtils.setProperty(effectData, 'flags.core.overlay', true);
    await effectUtils.createEffects(actor, [effectData]);
}
async function damaged({document: item, sourceToken, workflow}) {
    const actor = item.actor;
    const ditem = workflow.damageList?.find(entry => entry.actorUuid === actor.uuid);
    if (!ditem) return;
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'regeneration', configKeys);
    if (!documentUtils.getEffectByIdentifier(actor, 'regenerationBlocked')) {
        const amount = type => (ditem.calculatedDamages ?? []).filter(part => part.type === type).reduce((total, part) => total + Math.max(0, part.value ?? 0), 0);
        const types = config.damageTypes.filter(type => amount(type) > 0);
        const block = (!!types.length && (!config.threshold || (!ditem.oldHP && types.some(type => amount(type) >= config.threshold)))) || (config.critical && workflow.isCritical);
        const reduced = documentUtils.getEffectByIdentifier(actor, 'regenerationReduced');
        if (block) {
            if (reduced) await documentUtils.deleteDocument(reduced);
            await effectUtils.createEffects(actor, [stateEffect(item, 'regenerationBlocked', 'CHRISPREMADES.Macros.Generic.Regeneration.Blocked', config.showIcons)]);
        } else if (types.length && !reduced) {
            await effectUtils.createEffects(actor, [stateEffect(item, 'regenerationReduced', 'CHRISPREMADES.Macros.Generic.Regeneration.Reduced', config.showIcons)]);
        }
    }
    if (config.zeroHP || (ditem.newHP ?? actor.system.attributes.hp.value) > 0 || !sourceToken?.combatant) return;
    await revive(item, sourceToken);
}
async function turnStart({document: item, token}) {
    const actor = item.actor;
    const hp = actor.system.attributes.hp;
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'regeneration', configKeys);
    const falseDead = documentUtils.getEffectByIdentifier(actor, 'falseDead');
    const stopped = documentUtils.getEffectByIdentifier(actor, 'regenerationBlocked') || actorUtils.checkTrait(actor, 'di', 'healing') || (config.zeroHP && !hp.value);
    if (token?.combatant?.defeated || stopped) {
        if (!falseDead || hp.value) return;
        await documentUtils.deleteDocument(falseDead);
        await actorUtils.applyConditions(actor, ['dead'], {overlay: true});
        if (token?.combatant) await documentUtils.update(token.combatant, {defeated: true});
        return;
    }
    if (hp.value >= hp.effectiveMax) return;
    const activity = item.system.activities.find(activity => activity.type === 'heal');
    if (!activity) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(item), 'Regeneration needs a healing activity.');
        return;
    }
    if (falseDead) await documentUtils.deleteDocument(falseDead);
    const targets = token ? [token] : [];
    if (!documentUtils.getEffectByIdentifier(actor, 'regenerationReduced')) {
        await workflowUtils.completeActivityUse(activity, targets);
        return;
    }
    const activityData = activity.toObject();
    activityData.healing.custom = {enabled: true, formula: 'floor((' + activity.healing.formula + ') / 2)'};
    await workflowUtils.syntheticActivityDataRoll(activityData, item, targets);
}
/**
 * Rolls the item's healing activity at the start of its owner's turn unless the owner is at full hit points or immune
 * to healing. Damage of a chosen type or a critical hit blocks the next regeneration. Without Zero HP, an owner at 0
 * hit points stays alive until a turn where it doesn't regenerate.
 */
export const regeneration = {
    rules: 'all',
    version: '2.1.12',
    category: 'mechanics',
    generic: true,
    documents: ['item'],
    roll: [
        {
            pass: 'targetRollFinished',
            macro: damaged,
            priority: 50
        }
    ],
    combat: [
        {
            pass: 'actorTurnStart',
            macro: turnStart,
            priority: 50
        }
    ],
    genericConfig: {
        damageTypes: {
            default: ['acid', 'fire'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Regeneration.DamageTypes.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        threshold: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Regeneration.Threshold.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Regeneration.Threshold.Hint'
        },
        zeroHP: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Regeneration.ZeroHP.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Regeneration.ZeroHP.Hint'
        },
        critical: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Regeneration.Critical.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Regeneration.Critical.Hint'
        },
        showIcons: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Regeneration.ShowIcons.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Regeneration.ShowIcons.Hint'
        }
    }
};
const configKeys = Object.keys(regeneration.genericConfig);
