import {automationUtils, constants, dialogUtils, documentUtils, Logging, queryUtils} from '../../../../../proxy.mjs';
async function setType(item, {initial = false} = {}) {
    const effect = documentUtils.getEffectByIdentifier(item, 'auraOfElementalShieldingAura');
    if (!effect) return Logging.addMacroWarning('chris-premades', 'aura-of-elemental-shielding', 'Aura of Elemental Shielding effect is missing from the item.', {notify: 'warn'});
    const changes = effect.toObject().system.changes;
    const change = changes.find(entry => entry.key === 'system.traits.dr.value');
    if (!change) return Logging.addMacroWarning('chris-premades', 'aura-of-elemental-shielding', `Aura of Elemental Shielding exited early, its effect has no resistance change. (effect) ${effect.uuid}`);
    let type = automationUtils.getConfigValue(item, 'damageType');
    if (!type) {
        const types = automationUtils.getConfigValue(item, 'damageTypes').filter(damageType => initial || damageType !== change.value);
        type = await dialogUtils.selectDamageType(types, item.name, 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.Select', {keep: initial ? undefined : change.value, userId: queryUtils.firstOwner(item.actor, true)});
    }
    if (!type || type === change.value) return;
    change.value = type;
    await documentUtils.update(effect, {'system.changes': changes});
}
async function created({document: item, massApply}) {
    if (item.actor && !massApply) await setType(item, {initial: true});
}
async function turnStart({document: item, combat}) {
    const promptMode = automationUtils.getConfigValue(item, 'promptMode');
    if (promptMode === 'chat') return;
    if (promptMode === 'combat') {
        if (item.flags['chris-premades']?.shieldingCombat === combat.id) return;
        await documentUtils.update(item, {'flags.chris-premades.shieldingCombat': combat.id});
    }
    await setType(item);
}
async function choose({document: activity}) {
    await setType(activity.item);
}
export const auraOfElementalShielding = {
    name: 'Aura of Elemental Shielding',
    version: '2.2.1',
    rules: '2024',
    item: [
        {
            pass: 'created',
            macro: created,
            priority: 50
        },
        {
            pass: 'medkit',
            macro: created,
            priority: 50
        }
    ],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: choose,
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
    config: {
        damageType: {
            default: '',
            type: 'select',
            label: 'CHRISPREMADES.Config.DamageType',
            hint: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.DamageType.Hint',
            category: 'behavior',
            get options() { return [{value: '', label: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.Ask'}, ...constants.damageTypeOptions]; }
        },
        promptMode: {
            default: 'turn',
            type: 'select',
            label: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.PromptMode.Label',
            hint: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.PromptMode.Hint',
            category: 'behavior',
            options: [
                {value: 'turn', label: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.PromptMode.Turn'},
                {value: 'combat', label: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.PromptMode.Combat'},
                {value: 'chat', label: 'CHRISPREMADES.Macros.Modern.AuraOfElementalShielding.PromptMode.Chat'}
            ]
        },
        damageTypes: {
            default: ['acid', 'cold', 'fire', 'lightning', 'thunder'],
            type: 'select-many',
            label: 'CHRISPREMADES.Config.DamageTypes',
            category: 'behavior',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
