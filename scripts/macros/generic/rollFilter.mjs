import {constants, documentUtils, itemUtils, summonUtils, workflowUtils} from '../../proxy.mjs';
export function hasRequiredSummons(actor, identifiers) {
    return !identifiers?.length || summonUtils.getSummons(actor).some(summon => summon.sourceItem && identifiers.includes(documentUtils.getIdentifier(summon.sourceItem)));
}
export const identifiersConfig = {
    default: [],
    type: 'selectIdentifiers',
    category: 'behavior',
    label: 'CHRISPREMADES.Config.Identifiers',
    hint: 'CHRISPREMADES.Macros.Generic.Common.Identifier.Hint'
};
export const attackTypeConfig = {
    default: '',
    type: 'select',
    category: 'behavior',
    label: 'CHRISPREMADES.Config.AttackType.Label',
    hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
    get options() { return constants.attackTypeOptions; }
};
export const damageTypeConfig = {
    default: [],
    type: 'select-many',
    category: 'rolls',
    label: 'CHRISPREMADES.Config.DamageType',
    hint: 'CHRISPREMADES.Macros.Generic.Common.DamageType.Hint',
    get options() { return constants.damageTypeOptions; }
};
export const rollFilterConfig = {
    healingType: {
        default: [],
        type: 'select-many',
        category: 'rolls',
        label: 'CHRISPREMADES.Macros.Generic.Common.HealingType.Label',
        hint: 'CHRISPREMADES.Macros.Generic.Common.HealingType.Hint',
        get options() { return constants.healingTypeOptions; }
    },
    identifiers: {...identifiersConfig, category: 'rolls'},
    properties: {
        default: [],
        type: 'select-many',
        category: 'rolls',
        label: 'CHRISPREMADES.Macros.Generic.Common.Properties',
        hint: 'CHRISPREMADES.Macros.Generic.Common.Property.Hint',
        get options() { return constants.itemProperties; }
    },
    itemType: {
        default: [],
        type: 'select-many',
        category: 'rolls',
        label: 'CHRISPREMADES.Config.ItemTypes',
        hint: 'CHRISPREMADES.Macros.Generic.Common.ItemType.Hint',
        get options() { return constants.usableItemTypes; }
    },
    spellLevel: {
        default: [],
        type: 'select-many',
        category: 'rolls',
        label: 'CHRISPREMADES.Config.SpellLevel',
        hint: 'CHRISPREMADES.Macros.Generic.Common.SpellLevel.Hint',
        get options() { return constants.spellSlotOptions; }
    },
    weaponTypes: {
        default: [],
        type: 'select-many',
        category: 'rolls',
        label: 'CHRISPREMADES.Config.WeaponTypes',
        hint: 'CHRISPREMADES.Macros.Generic.Common.WeaponTypes.Hint',
        get options() { return constants.weaponTypes; }
    },
    requiredSummons: {
        default: [],
        type: 'selectIdentifiers',
        category: 'rolls',
        label: 'CHRISPREMADES.Macros.Generic.Common.RequiredSummons.Label',
        hint: 'CHRISPREMADES.Macros.Generic.Common.RequiredSummons.Hint'
    },
    sourceClasses: {
        default: '',
        type: 'text',
        category: 'rolls',
        label: 'CHRISPREMADES.Macros.Generic.Common.SourceClasses.Label',
        hint: 'CHRISPREMADES.Macros.Generic.Common.SourceClasses.Hint'
    },
    spellSchool: {
        default: [],
        type: 'select-many',
        category: 'rolls',
        label: 'CHRISPREMADES.Config.SpellSchool',
        hint: 'CHRISPREMADES.Macros.Generic.Common.SpellSchool.Hint',
        get options() { return constants.spellSchoolOptions; }
    },
    firstCastOnly: {
        default: false,
        type: 'checkbox',
        category: 'rolls',
        label: 'CHRISPREMADES.Macros.Generic.Common.FirstCast.Label',
        hint: 'CHRISPREMADES.Macros.Generic.Common.FirstCast.Hint'
    }
};
export function matchesItem(config, workflow) {
    const item = workflow.item;
    const bladeCantrip = item.flags['chris-premades']?.bladeCantrip;
    if (config.healingType?.length && !config.healingType.some(type => workflow.activity.healing?.types.has(type))) return false;
    if (config.identifiers?.length && !config.identifiers.includes(documentUtils.getIdentifier(item))) return false;
    if (config.properties?.length && !config.properties.some(property => item.system.properties?.has(property))) return false;
    if (config.itemType?.length) {
        const types = bladeCantrip ? ['spell', 'weapon'] : [item.type, ...(itemUtils.isSpell(item) ? ['spell'] : [])];
        if (!types.some(type => config.itemType.includes(type))) return false;
    }
    if (config.weaponTypes?.length && !config.weaponTypes.includes(item.system.type?.value)) return false;
    if (!hasRequiredSummons(workflow.actor, config.requiredSummons)) return false;
    if (item.type === 'spell' || bladeCantrip) {
        if (config.spellLevel?.length && !config.spellLevel.includes(String(bladeCantrip ? 0 : workflowUtils.getCastLevel(workflow)))) return false;
        if (config.spellSchool?.length && !config.spellSchool.includes(bladeCantrip?.school ?? item.system.school)) return false;
    }
    if (config.firstCastOnly && workflowUtils.isSustainedRoll(workflow)) return false;
    return true;
}
