import {actorUtils, automationUtils, constants, workflowUtils} from '../../../proxy.mjs';
export function creatureTypeModifier(modifier, key) {
    return ({document: item, workflow}) => {
        const creatureTypes = automationUtils.getConfigValue(item, 'creatureTypes');
        workflow.targets.documents.filter(token => token.actor && creatureTypes.includes(actorUtils.typeOrRace(token.actor))).forEach(token => workflowUtils.grantRollModifier(workflow, modifier, token.id, key, workflow.item.name));
    };
}
export const shatter = {
    name: 'Shatter',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: creatureTypeModifier('dis', 'shatter'),
            priority: 60
        }
    ],
    config: {
        creatureTypes: {
            default: ['construct'],
            type: 'select-many',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Modern.Shatter.CreatureTypes.Hint',
            category: 'homebrew',
            get options() { return constants.creatureTypeOptions; }
        }
    }
};
