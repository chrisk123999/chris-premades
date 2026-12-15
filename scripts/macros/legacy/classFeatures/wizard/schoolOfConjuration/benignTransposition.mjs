import {automationUtils, constants, workflowUtils} from '../../../../../proxy.mjs';
async function restore({document: activity, workflow}) {
    if (!activity.item.system.uses.spent || workflow.item.type !== 'spell') return;
    const config = automationUtils.getConfigValues(activity.item, Object.keys(benignTransposition.config));
    if (config.school.length && !config.school.includes(workflow.item.system.school)) return;
    if (config.level && workflow.item.system.level < config.level) return;
    await workflowUtils.syntheticActivityRoll(activity);
}
export const benignTransposition = {
    name: 'Benign Transposition',
    version: '2.2.0',
    rules: '2014',
    roll: [
        {
            pass: 'actorRollFinished',
            macro: restore,
            priority: 200
        }
    ],
    config: {
        school: {
            default: ['con'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SummonModifier.SpellSchools.Label',
            get options() { return constants.spellSchoolOptions; }
        },
        level: {
            default: '1',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.SpellLevel',
            get options() { return constants.spellSlotOptions; }
        }
    }
};
