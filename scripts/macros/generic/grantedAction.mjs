import {automationUtils} from '../../proxy.mjs';
import {getActionsIndex, getItemRules, rollGenericAction} from '../all/actions/genericActions.mjs';
async function use({document: activity, actor}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'grantedAction', ['actions', 'activationType']);
    await rollGenericAction(actor, activity.item, {actions: config.actions, rules: getItemRules(activity.item), activationType: config.activationType || activity.activation.type});
    return true;
}
/**
 * Uses one of the chosen generic actions instead of this activity, with the action's activation changed to this activity's or the configured one.
 */
export const grantedAction = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        actions: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.GrantedAction.Actions.Label',
            hint: 'CHRISPREMADES.Macros.Generic.GrantedAction.Actions.Hint',
            options: activity => getActionsIndex(getItemRules(activity.item ?? activity)).map(entry => ({value: entry.system.identifier, label: entry.name}))
        },
        activationType: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.GrantedAction.ActivationType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.GrantedAction.ActivationType.Hint',
            get options() { return [{value: '', label: 'DND5E.None'}, ...Object.entries(CONFIG.DND5E.activityActivationTypes).map(([value, {label}]) => ({value, label}))]; }
        }
    }
};
