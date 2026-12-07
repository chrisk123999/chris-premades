import {actorUtils, automationUtils, dialogUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
import {burnSeals, getSeals} from '../balefulInterdict.mjs';
async function hit({document: item, macroClass: {identifier, source}, workflow}) {
    const target = workflow.hitTargets.documents[0];
    if (!target || workflow.isCritical) return;
    if (!workflowUtils.isAttackType(workflow, 'meleeWeaponAttack')) return;
    if (!item.system.uses.value || actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Deathstrike skipped with no uses or a spent reaction. (item) ${item.uuid}, (target) ${target.uuid}`);
    const interdict = actorUtils.getItemByIdentifier(item.actor, 'baleful-interdict');
    if (!interdict) return Logging.addMacroWarning(source, identifier, `Deathstrike skipped without a Baleful Interdict item. (item) ${item.uuid}`);
    if (!getSeals(target.actor, interdict).length) return;
    if (!await dialogUtils.confirmUseItem(item)) return;
    await workflowUtils.completeItemUse(item, [target]);
    workflow.isCritical = true;
    await burnSeals(interdict, target, 1, {multiplier: automationUtils.getConfigValues(item, ['multiplier']).multiplier});
}
export const deathstrike = {
    name: 'Deathstrike',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'actorAttackRollComplete',
            macro: hit,
            priority: 300
        }
    ],
    config: {
        multiplier: {
            default: 2,
            type: 'number',
            label: 'CHRISPREMADES.Config.Multiplier',
            category: 'homebrew'
        }
    }
};
