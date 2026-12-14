import {automationUtils, D20Bonus, documentUtils, workflowUtils} from '../../../../../proxy.mjs';
async function addProf({document: item, config}) {
    const activity = workflowUtils.getWorkflowProperty(config, 'activity');
    if (activity?.actor.uuid !== item.actor.uuid) return;
    if (!activity.isSpell || !activity.consumption.spellSlot) return;
    const settings = automationUtils.getConfigValues(item, Object.keys(spellBreaker.config));
    if (settings.identifiers.length && !settings.identifiers.includes(documentUtils.getIdentifier(activity.item))) return;
    return new D20Bonus(item, {formula: settings.bonus, optional: false, phase: 'preResult'})
        .withDefaultOnUse();
}
async function refundFailed({document: item, workflow}) {
    if (!workflow.activity.isSpell || workflowUtils.isSustainedRoll(workflow) || !workflow.activityHasSave) return;
    const ids = automationUtils.getConfigValue(item, 'identifiers');
    if (ids.length && !ids.includes(documentUtils.getIdentifier(workflow.item))) return;
    let fail = false;
    if (workflow.activity.type === 'save') fail = !workflow.failedSaves.count;
    else if (workflow.activity.type === 'check') fail = !workflow.saves.count;
    if (!fail) return;
    await workflowUtils.refundUse(workflow);
    await MidiQOL.addCardNote(workflow, _loc('CHRISPREMADES.Macros.Modern.SpellBreaker', {name: workflow.item.name}));
}
export const spellBreaker = {
    name: 'Spell Breaker',
    version: '2.2.0',
    rules: '2024',
    check: [
        {
            pass: 'actorOptionalBonus',
            macro: addProf,
            priority: 200
        }
    ],
    roll: [
        {
            pass: 'actorRollFinished',
            macro: refundFailed,
            priority: 200
        }
    ],
    config: {
        bonus: {
            default: '@prof',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula'
        },
        identifiers: {
            default: ['dispel-magic', 'counterspell'],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.Common.Identifier.Hint'
        }
    }
};
