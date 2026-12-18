import {automationUtils, dataUtils, dialogUtils, genericUtils, itemUtils, workflowUtils} from '../../proxy.mjs';
function qualifies(config, activity) {
    const spell = activity.item;
    if (activity.activation?.type !== 'action') return false;
    if (spell.flags['chris-premades']?.castAsBonusAction) return false;
    return !config.sourceClasses || dataUtils.toArray(config.sourceClasses).includes(spell.system.classIdentifier);
}
export function bonusActionData(spell) {
    const updates = {'system.activation.type': 'bonus', 'flags.chris-premades.castAsBonusAction': true};
    for (const activity of spell.system.activities) {
        if (activity._source.activation?.override && activity.activation.type === 'action') updates['system.activities.' + activity.id + '.activation.type'] = 'bonus';
    }
    return genericUtils.mergeObject(spell.toObject(), updates, {inplace: false});
}
async function preTargeting({document, activity, actor}) {
    if (activity.item.type !== 'spell' || !itemUtils.getEquipmentState(document)) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'castAsBonusAction', configKeys);
    if (!qualifies(config, activity)) return;
    if (!await dialogUtils.confirm(document.name, _loc('CHRISPREMADES.Macros.Generic.CastAsBonusAction.Prompt', {spell: activity.item.name}))) return;
    const targets = Array.from(game.user.targets).map(token => token.document);
    await workflowUtils.syntheticItemDataRoll(bonusActionData(activity.item), actor, targets, {options: {configureDialog: true}, dialog: {configure: true}});
    return true;
}
/**
 * Offers to cast the owner's action spells with a Bonus Action instead.
 */
export const castAsBonusAction = {
    rules: 'all',
    version: '2.2.1',
    category: 'utility',
    generic: true,
    documents: ['activeeffect', 'item'],
    roll: [
        {
            pass: 'actorPreTargeting',
            macro: preTargeting,
            priority: 50
        }
    ],
    genericConfig: {
        sourceClasses: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.SourceClasses.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.SourceClasses.Hint'
        }
    }
};
const configKeys = Object.keys(castAsBonusAction.genericConfig);
