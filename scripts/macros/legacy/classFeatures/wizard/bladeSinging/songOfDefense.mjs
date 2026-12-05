import {actorUtils, automationUtils, dialogUtils, Logging, queryUtils, workflowUtils} from '../../../../../proxy.mjs';
async function damageApplication({ditem, macroClass: {identifier, source}, targetToken}) {
    if (!ditem.isHit || !ditem.totalDamage) return;
    if (!actorUtils.hasSpellSlots(targetToken.actor)) return Logging.addMacroWarning(source, identifier, `Song of Defense skipped because no spell slots remain. (target) ${targetToken.uuid}`);
    if (actorUtils.hasUsedReaction(targetToken.actor)) return Logging.addMacroWarning(source, identifier, `Song of Defense skipped because the reaction is spent. (target) ${targetToken.uuid}`);
    const originItem = actorUtils.getItemByIdentifier(targetToken.actor, 'song-of-defense');
    if (!originItem) return;
    const selection = await dialogUtils.selectSpellSlots(targetToken.actor, originItem.name, _loc('CHRISPREMADES.Macros.Legacy.SongOfDefense.Select'), {maxAmount: 1, maxAmountMode: 'count', userId: queryUtils.firstOwner(targetToken.actor, true)});
    if (!selection?.length) return;
    const reductionPerLevel = automationUtils.getConfigValue(originItem, 'reductionPerLevel');
    const damageReduction = targetToken.actor.system.spells[selection[0].key].level * reductionPerLevel;
    await actorUtils.spendSpellSlots(targetToken.actor, selection[0].key);
    workflowUtils.modifyDamageAppliedFlat(ditem, -damageReduction);
    await workflowUtils.completeItemUse(originItem);
}
export const songOfDefense = {
    name: 'Song of Defense',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'targetDamageFlatReductions',
            macro: damageApplication,
            priority: 50
        }
    ],
    config: {
        reductionPerLevel: {
            default: 5,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Legacy.SongOfDefense.ReductionPerLevel',
            category: 'homebrew'
        }
    }
};
