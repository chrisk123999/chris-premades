import {automationUtils, DamageBonus, documentUtils, Logging, tokenUtils} from '../../../../../proxy.mjs';
async function powerFromBeyond({document: item, macroClass: {identifier, source}, workflow}) {
    const spell = workflow.item;
    if (spell?.type !== 'spell' || spell.system.classIdentifier !== 'bard' || !spell.system.level) return;
    if (!['spell', 'pact'].includes(spell.system.method) || !workflow.activity?.consumption.spellSlot) return;
    if (workflow.activity.type !== 'heal' && !workflow.activity.hasDamage) return;
    if (!item.system.uses.value) return Logging.addMacroWarning(source, identifier, `Power from Beyond skipped: already used this turn. (item) ${item.uuid}`);
    const inCombat = workflow.token ? tokenUtils.getCombatData(workflow.token.document).inCombat : false;
    return new DamageBonus(item, {formula: automationUtils.getConfigValue(item, 'formula'), optional: false, type: workflow.damageRolls?.[0]?.options.type})
        .withOnUse(async () => {
            if (inCombat) await documentUtils.update(item, {'system.uses.spent': item.system.uses.spent + 1});
        });
}
export const empoweredChanneling = {
    name: 'Empowered Channeling',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorOptionalBonusDamage',
            macro: powerFromBeyond,
            priority: 250
        }
    ],
    config: {
        formula: {
            default: '1d6',
            type: 'formula',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.DamageBonus'
        }
    }
};
