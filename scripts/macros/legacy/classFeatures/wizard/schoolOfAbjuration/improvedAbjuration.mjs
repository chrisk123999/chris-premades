import {automationUtils, constants, D20Bonus, workflowUtils} from '../../../../../proxy.mjs';
async function bonus({document: item, config}) {
    const activity = workflowUtils.getWorkflowProperty(config, 'activity');
    if (activity?.actor.uuid !== item.actor.uuid) return;
    if (!activity.isSpell || !activity.consumption.spellSlot) return;
    const settings = automationUtils.getConfigValues(item, Object.keys(improvedAbjuration.config));
    if (settings.school && settings.school !== activity.item.system.school) return;
    return new D20Bonus(item, {formula: settings.bonus, optional: false, phase: 'preResult'})
        .withDefaultOnUse();
}
export const improvedAbjuration = {
    name: 'Improved Abjuration',
    version: '2.2.0',
    rules: '2014',
    check: [
        {
            pass: 'actorOptionalBonus',
            macro: bonus,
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
        school: {
            default: 'abj',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.SpellSchool',
            get options() { return constants.spellSchoolOptions; }
        }
    }
};
