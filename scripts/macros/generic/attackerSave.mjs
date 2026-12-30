import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, documentUtils, effectUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
async function attacked({document, sourceToken, workflow, macroClass: {identifier, source}}) {
    if (!workflow.token || workflow.token.document === sourceToken || !workflowUtils.isAttackType(workflow, 'attack')) return;
    const attacker = workflow.actor;
    const config = automationUtils.getGenericConfigValues(document, source, 'attackerSave', configKeys);
    if (config.creatureTypes.length && !config.creatureTypes.includes(actorUtils.typeOrRace(attacker))) return;
    const item = getItem(document);
    const activity = item?.system.activities.get(config.saveActivity);
    if (!activity) return Logging.addMacroWarning(source, identifier, 'Attacker Save skipped: save activity not found.', {notify: 'warn'});
    const immunity = item.effects.get(config.immunityEffect);
    if (immunity && actorUtils.getEffects(attacker).some(other => other.origin === immunity.uuid)) return;
    if (activity.activation.type === 'reaction' && actorUtils.hasUsedReaction(sourceToken.actor))
        return Logging.addMacroWarning(source, identifier, `Attacker Save was skipped with a spent reaction. (activity) ${activity.uuid} (attacker) ${workflow.tokenDocument.uuid}`);
    if (config.consumeUses && !activityUtils.checkCosts(activity)) return;
    if (config.canSee && !tokenUtils.canSee(sourceToken, workflow.tokenDocument))
        return Logging.addMacroWarning(source, identifier, `Attacker Save was skipped for an unseen attacker. (activity) ${activity.uuid} (attacker) ${workflow.tokenDocument.uuid}`);
    if (config.checkRange) {
        const range = activityUtils.getRange(activity, {token: sourceToken});
        if (!tokenUtils.isWithinDistance(sourceToken, workflow.tokenDocument, range))
            return Logging.addMacroWarning(source, identifier, `Attacker Save was skipped for an attacker out of range. (activity) ${activity.uuid} (attacker) ${workflow.tokenDocument.uuid} (range) ${range}`);
    }
    if (config.requireAltTarget) {
        const range = workflowUtils.getRange(workflow);
        if (!tokenUtils.findNearby(workflow.token?.document, range).filter(t => t.uuid !== sourceToken.uuid).length)
            return Logging.addMacroWarning(source, identifier, `Attacker Save was skipped without a different attack target in range. (activity) ${activity.uuid} (attacker) ${workflow.tokenDocument.uuid} (attack range) ${range}`);
    }
    if (config.prompt && !await dialogUtils.confirm(
        'COMMON.Confirm',
        _loc('CAT.Dialog.UseOn', {document: document.name, target: dialogUtils.getTokenName(workflow.tokenDocument)}),
        {userId: queryUtils.firstOwner(sourceToken.actor, true)}
    )) return;
    const saveWorkflow = await workflowUtils.syntheticActivityRoll(activity, [workflow.token.document], {consumeResources: config.consumeUses, spellSlot: false});
    if (!saveWorkflow?.failedSaves?.count) {
        if (immunity) await effectUtils.createEffects(attacker, [documentUtils.getEffectData(item, {id: immunity.id})]);
        return;
    }
    await MidiQOL.addCardNote(saveWorkflow, _loc('CHRISPREMADES.Macros.Generic.AttackerSave.Failed'));
    await workflowUtils.retarget(workflow, sourceToken, {title: document.name, content: 'CHRISPREMADES.Macros.Generic.AttackerSave.Failed', disposition: config.targetDisposition});
}
function getItem(document) {
    if (document.documentName === 'Item') return document;
    if (document.parent?.documentName === 'Item') return document.parent;
    const origin = effectUtils.getOriginSync(document);
    if (origin?.documentName === 'Item') return origin;
    if (origin?.item) return origin.item;
}
/**
 * When a creature of the chosen types attacks this document's bearer, it rolls the save activity first. On a failure it
 * must choose another target in range, or the attack misses. On a success it gains the immunity effect and its attacks
 * are no longer checked while that lasts.
 */
export const attackerSave = {
    rules: 'all',
    version: '2.2.0',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect', 'item'],
    roll: [
        {
            pass: 'targetTargeting',
            macro: attacked,
            priority: 55 // after effectImmunity generic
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
        },
        canSee: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackerSave.CanSee.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.CanSee.Hint'
        },
        checkRange: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackerSave.CheckRange.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.CheckRange.Hint'
        },
        requireAltTarget: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.AttackerSave.RequireAltTarget.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.RequireAltTarget.Hint'
        },
        targetDisposition: {
            default: 'enemy',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.Disposition',
            hint: 'CHRISPREMADES.Macros.Generic.AttackerSave.Disposition',
            get options() { return constants.dispositionOptions; }
        },
        prompt: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.PromptToUse'
        }
    }
};
const configKeys = Object.keys(attackerSave.genericConfig);
