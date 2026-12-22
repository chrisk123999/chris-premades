import {actorUtils, activityUtils, automationUtils, constants, dialogUtils, documentUtils, effectUtils, itemUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
async function advantage({document: item, macroClass: {identifier}, workflow}) {
    if (workflow.activity.identifier !== 'bite') return;
    if (!actorUtils.isBloodied(workflow.actor)) return;
    if (!automationUtils.getConfigValue(item, 'advantage')) return;
    workflow.tracker.advantage.add(identifier, `${workflow.item.name}: ${_loc('CHRISPREMADES.Macros.Generic.Berserk.Bloodied.Label')}`);
}
async function empower({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'bite') return;
    if (!workflow.token) return;
    if (!item.system.uses.value) return Logging.addMacroWarning(source, identifier, `Vampiric Bite skipped empowerment with no uses left. (item) ${item.uuid}`);
    const target = workflow.hitTargets.documents[0];
    if (!target?.actor) return;
    if (automationUtils.getConfigValue(item, 'ignoredCreatureTypes').includes(actorUtils.typeOrRace(target.actor))) return;
    const damageTypes = new Set(workflow.activity.damage.parts.flatMap(part => Array.from(part.types)));
    const entry = workflow.damageList?.find(ditem => ditem.targetUuid === target.uuid);
    const dealt = Math.floor(entry?.calculatedDamages?.reduce((total, damage) => total + (damageTypes.has(damage.type) ? damage.value : 0), 0) ?? 0);
    if (dealt <= 0) return;
    const buttons = [
        ['CHRISPREMADES.Macros.All.VampiricBite.Drain', 'drain'],
        ['CHRISPREMADES.Macros.All.VampiricBite.Strengthen', 'strengthen'],
        ['COMMON.No', false]
    ];
    const selection = await dialogUtils.buttonDialog(item.name, _loc('CHRISPREMADES.Macros.All.VampiricBite.Empower', {damage: dealt}), buttons);
    if (!selection) return;
    const activity = itemUtils.getActivityByIdentifier(item, selection);
    if (!activity) return Logging.addMacroWarning(source, identifier, `Vampiric Bite exited early because the ${selection} activity is missing. (item) ${item.uuid}`);
    if (selection === 'drain') {
        await workflowUtils.syntheticActivityDataRoll(activityUtils.getDamageModifiedActivityData(activity, dealt), item, [workflow.token.document]);
        return;
    }
    const strengthenWorkflow = await workflowUtils.completeActivityUse(activity, [workflow.token.document]);
    if (!strengthenWorkflow) return;
    const effect = documentUtils.getEffectByIdentifier(item, 'vampiricBiteStrengthen');
    if (!effect) return Logging.addMacroWarning(source, identifier, `Vampiric Bite skipped Strengthen because the vampiricBiteStrengthen effect is missing from the item. (item) ${item.uuid}`);
    const effectData = documentUtils.getEffectData(item, {id: effect.id, changeValues: {'system.rolls.attack.bonus': String(dealt), 'system.rolls.ability.check.bonus': String(dealt)}});
    await effectUtils.createEffects(workflow.actor, [effectData]);
}
export const vampiricBite = {
    name: 'Vampiric Bite',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemAttackRollConfig',
            macro: advantage,
            priority: 150
        },
        {
            pass: 'itemRollFinished',
            macro: empower,
            priority: 50
        }
    ],
    config: {
        advantage: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.All.VampiricBite.Bloodied',
            hint: 'CHRISPREMADES.Macros.All.VampiricBite.BloodiedHint'
        },
        ignoredCreatureTypes: {
            default: ['construct', 'undead'],
            type: 'select-many',
            label: 'CHRISPREMADES.Config.IgnoredCreatureTypes',
            category: 'homebrew',
            get options() { return constants.creatureTypeOptions; }
        }
    }
};
