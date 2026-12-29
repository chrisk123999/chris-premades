import {actorUtils, automationUtils, constants, documentUtils, effectUtils, Logging, workflowUtils} from '../../proxy.mjs';
async function attacked({document: effect, sourceToken, workflow, macroClass}) {
    if (!workflow.token || workflow.token.document === sourceToken || !workflowUtils.isAttackType(workflow, 'attack')) return;
    const attacker = workflow.actor;
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'attackerSave', configKeys);
    if (config.creatureTypes.length && !config.creatureTypes.includes(actorUtils.typeOrRace(attacker))) return;
    const item = effect.transfer && effect.parent?.documentName === 'Item' ? effect.parent : effectUtils.getOriginActivitySync(effect)?.item;
    const activity = item?.system.activities.get(config.saveActivity);
    if (!activity) return Logging.addMacroWarning(macroClass.source, macroClass.identifier, 'Attacker Save skipped: save activity not found.', {notify: 'warn'});
    const immunity = item.effects.get(config.immunityEffect);
    if (immunity && actorUtils.getEffects(attacker).some(other => other.origin === immunity.uuid)) return;
    if (config.consumeUses && activity.uses.max && !activity.uses.value) return;
    const saveWorkflow = await workflowUtils.syntheticActivityRoll(activity, [workflow.token.document], {consumeResources: config.consumeUses, spellSlot: false});
    if (!saveWorkflow?.failedSaves?.count) {
        if (immunity) await effectUtils.createEffects(attacker, [documentUtils.getEffectData(item, {id: immunity.id})]);
        return;
    }
    await MidiQOL.addCardNote(saveWorkflow, _loc('CHRISPREMADES.Macros.Generic.AttackerSave.Failed'));
    await workflowUtils.retarget(workflow, sourceToken, {title: effect.name, content: 'CHRISPREMADES.Macros.Generic.AttackerSave.Failed'});
}
/**
 * When a creature of the chosen types attacks the effect's bearer, it rolls the save activity first. On a failure it
 * must choose another target in range, or the attack misses. On a success it gains the immunity effect and its attacks
 * are no longer checked while that lasts.
 */
export const attackerSave = {
    rules: 'all',
    version: '2.2.0',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect'],
    roll: [
        {
            pass: 'targetTargeting',
            macro: attacked,
            priority: 50
        }
    ],
    genericConfig: {
        saveActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackerSave.SaveActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.SaveActivity.Hint'
        },
        creatureTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.CreatureTypes.Hint',
            get options() { return constants.creatureTypeOptions; }
        },
        immunityEffect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackerSave.ImmunityEffect.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.ImmunityEffect.Hint'
        },
        consumeUses: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackerSave.ConsumeUses.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.ConsumeUses.Hint'
        }
    }
};
const configKeys = Object.keys(attackerSave.genericConfig);
