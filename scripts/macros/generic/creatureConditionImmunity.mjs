import {activityUtils, actorUtils, automationUtils, constants, workflowUtils} from '../../proxy.mjs';
function targeted({document: effect, sourceToken, workflow}) {
    if (!workflow.actor || !workflow.activity?.save) return;
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'creatureConditionImmunity', configKeys);
    if (config.creatureTypes.length && !config.creatureTypes.includes(actorUtils.typeOrRace(workflow.actor))) return;
    const conditions = activityUtils.getConditions(workflow.activity);
    if (!config.statuses.some(status => conditions.has(status))) return;
    workflowUtils.grantRollModifier(workflow, 'succeed', sourceToken.id, 'creature-condition-immunity', effect.name);
}
/**
 * The effect's bearer automatically succeeds on saves against activities of creatures of the chosen types that would
 * apply one of the chosen conditions.
 */
export const creatureConditionImmunity = {
    rules: 'all',
    version: '2.2.0',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect'],
    roll: [
        {
            pass: 'targetPreambleComplete',
            macro: targeted,
            priority: 55
        }
    ],
    genericConfig: {
        statuses: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ImmuneAutoSucceed.Conditions.Label',
            hint: 'CHRISPREMADES.Macros.Generic.CreatureConditionImmunity.Statuses.Hint',
            get options() { return constants.statusOptions; }
        },
        creatureTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Generic.CreatureConditionImmunity.CreatureTypes.Hint',
            get options() { return constants.creatureTypeOptions; }
        }
    }
};
const configKeys = Object.keys(creatureConditionImmunity.genericConfig);
