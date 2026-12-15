import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, Logging, queryUtils, workflowUtils} from '../../proxy.mjs';
async function skipProne({document: activity, workflow}) {
    if (!automationUtils.getGenericConfigValue(activity, 'chris-premades', 'proneOnFail', 'skipProne')) return;
    const proneTargets = workflow.targets.documents.filter(token => !token.actor || token.actor.statuses.has('prone') || actorUtils.checkTrait(token.actor, 'ci', 'prone'));
    if (!proneTargets.length) return;
    if (proneTargets.length === workflow.targets.count) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'All targets are already prone or immune to prone.');
        return true;
    }
    await workflowUtils.removeTargets(workflow, proneTargets);
}
async function macroConditions({workflow}) {
    workflowUtils.addMacroConditions(workflow, 'prone');
}
async function fail({document: activity, macroClass: {identifier, source}, workflow}) {
    const {maxSize, confirm} = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'proneOnFail', ['maxSize', 'confirm']);
    const limit = maxSize ? CONFIG.DND5E.actorSizes[maxSize]?.numerical : undefined;
    const failed = workflow.failedSaves.documents.filter(token => !workflow.activity?.attack || workflow.hitTargets.has(token));
    if (!failed.length) return;
    if (confirm && !await dialogUtils.confirm(activity.item.name, _loc('CHRISPREMADES.Macros.Generic.ProneOnFail.Prompt', {targets: failed.map(token => dialogUtils.getTokenName(token)).join(', ')}), {userId: queryUtils.firstOwner(activity.actor, true)})) return;
    await Promise.all(failed.map(async token => {
        if (!token.actor) return;
        if (limit !== undefined && actorUtils.getSize(token.actor) > limit) return Logging.addMacroWarning(source, identifier, `Prone On Fail skipped a target larger than the size limit. (activity) ${activity.uuid} (target) ${token.uuid} (maxSize) ${maxSize}`);
        await actorUtils.applyConditions(token.actor, ['prone']);
    }));
}
/**
 * Knocks prone each target that fails the activity's save. On an attack activity, only targets it hit count. With a
 * maximum size, larger targets are not knocked prone. With confirm, the owner is asked first. Adds `prone` to the
 * workflow's `conditions` property.
 */
export const proneOnFail = {
    rules: 'all',
    version: '2.2.0',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreItemRoll',
            macro: skipProne,
            priority: 50
        },
        {
            pass: 'activityPreambleComplete',
            macro: macroConditions,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: fail,
            priority: 50
        }
    ],
    genericConfig: {
        skipProne: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProneOnFail.SkipProne.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProneOnFail.SkipProne.Hint'
        },
        confirm: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ProneOnFail.Confirm.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ProneOnFail.Confirm.Hint'
        },
        maxSize: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.ProneOnFail.MaxSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        }
    }
};
