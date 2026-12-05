import {actorUtils, automationUtils, constants, Logging} from '../../proxy.mjs';
async function late({document: activity, macroClass: {identifier, source}, workflow}) {
    const maxSize = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'proneOnHit', 'maxSize');
    const limit = maxSize ? CONFIG.DND5E.actorSizes[maxSize]?.numerical : undefined;
    await Promise.all(workflow.hitTargets.documents.map(async token => {
        if (!token.actor) return;
        if (limit !== undefined && actorUtils.getSize(token.actor) > limit) return Logging.addMacroWarning(source, identifier, `Prone On Hit skipped a target larger than the size limit. (activity) ${activity.uuid} (target) ${token.uuid} (maxSize) ${maxSize}`);
        await actorUtils.applyConditions(token.actor, ['prone']);
    }));
}
/**
 * Knocks prone each target the activity hits.
 */
export const proneOnHit = {
    rules: 'all',
    version: '2.1.13',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ],
    genericConfig: {
        maxSize: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.ProneOnHit.MaxSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        }
    }
};
