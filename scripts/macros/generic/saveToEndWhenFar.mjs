import {actorUtils, automationUtils, documentUtils, effectUtils, Logging, tokenUtils, workflowUtils} from '../../proxy.mjs';
async function turnEnd({document: effect, macroClass: {identifier, source}, token}) {
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'saveToEndWhenFar', configKeys);
    const originActivity = effectUtils.getOriginActivitySync(effect);
    if (!originActivity) return Logging.addMacroWarning(source, identifier, `Save To End When Far skipped: origin activity not found. (effect) ${effect.uuid}`);
    const originToken = actorUtils.getFirstToken(originActivity.actor);
    if (!originToken || tokenUtils.isWithinDistance(originToken, token, Number(config.distance))) return;
    if (config.whileGrappling && tokenUtils.getGrappled(token).includes(originToken)) return;
    const activity = originActivity.item.system.activities.get(config.rollActivity);
    if (!activity) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(effect), 'Save activity not found.', {notify: 'warn'});
    const workflow = await workflowUtils.syntheticActivityRoll(activity, [token]);
    if (!workflow || workflow.failedSaves.count) return;
    await documentUtils.deleteDocument(effect);
}
/**
 * Rolls a save activity from the effect's source item against the affected creature when it ends its turn far from the
 * source. A successful save removes the effect.
 */
export const saveToEndWhenFar = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect'],
    combat: [
        {
            pass: 'actorTurnEnd',
            macro: turnEnd,
            priority: 50
        }
    ],
    genericConfig: {
        distance: {
            default: 30,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.Generic.SaveToEndWhenFar.Distance.Hint'
        },
        whileGrappling: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SaveToEndWhenFar.WhileGrappling.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SaveToEndWhenFar.WhileGrappling.Hint'
        },
        rollActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.RollActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SaveToEndWhenFar.RollActivity.Hint'
        }
    }
};
const configKeys = Object.keys(saveToEndWhenFar.genericConfig);
