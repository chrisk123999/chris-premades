import {automationUtils, constants, dialogUtils, documentUtils, genericUtils, queryUtils, workflowUtils} from '../../../proxy.mjs';
import {applyDamageType, rememberCombat} from '../../generic/selectDamageType.mjs';
import {recast} from './magicWeapon.mjs';
function getEnchantments(item) {
    return item.effects.filter(effect => effect.type === 'enchantment' && effect.flags.cat?.identifier === 'shillelagh');
}
async function damage({document: item, workflow}) {
    if (!workflow.item?.flags['chris-premades']?.shillelagh || !workflowUtils.isAttackType(workflow, 'meleeAttack') || !workflow.damageRolls?.length) return;
    const base = Array.from(workflow.item.system.damage.base.types).find(type => type !== 'force') ?? workflow.damageRolls[0].options.type;
    const type = base && base !== 'force' ? await dialogUtils.selectDamageType([base, 'force'], item.name, 'CHRISPREMADES.Generic.SelectDamageType', {userId: queryUtils.firstOwner(workflow.actor, true), ...rememberCombat(workflow.token?.document, item)}) || base : 'force';
    await applyDamageType(workflow, type);
}
async function unequipped({item}) {
    await Promise.all(getEnchantments(item).map(effect => documentUtils.deleteDocument(effect)));
}
async function enchanted({document: enchantment}) {
    const weapon = enchantment.parent;
    if (automationUtils.getOriginConfigValue(enchantment, 'weapons').includes(weapon?.system.type?.baseItem)) return;
    genericUtils.notify('CHRISPREMADES.Macros.Modern.Shillelagh.InvalidWeapon', {type: 'warn'});
    await documentUtils.deleteDocument(enchantment);
}
export const shillelagh = {
    name: 'Shillelagh',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: recast,
            priority: 50
        },
        {
            pass: 'actorDamageRoll',
            macro: damage,
            priority: 50
        }
    ],
    item: [
        {
            pass: 'actorUnequipped',
            macro: unequipped,
            priority: 50
        }
    ],
    config: {
        weapons: {
            default: ['club', 'quarterstaff'],
            type: 'select-many',
            label: 'CHRISPREMADES.Config.WeaponTypes',
            hint: 'CHRISPREMADES.Macros.Modern.Shillelagh.Weapons.Hint',
            category: 'homebrew',
            get options() { return constants.meleeWeaponOptions; }
        }
    }
};
export const shillelaghEnchantment = {
    name: 'Shillelagh: Enchantment',
    version: shillelagh.version,
    rules: shillelagh.rules,
    effect: [
        {
            pass: 'created',
            macro: enchanted,
            priority: 50
        }
    ]
};
