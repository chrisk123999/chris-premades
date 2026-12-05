import {actorUtils, automationUtils, constants, documentUtils, Logging, rollUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
async function grappleTargets(activity, token, targets, identifier, {auto, replaceActivity} = {}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', identifier, Object.keys({grapple, grappleOnHit}[identifier].genericConfig));
    const data = {
        rules: documentUtils.getRules(activity.item),
        checkSize: config.checkSize,
        contest: !(auto ?? config.auto),
        conditions: config.conditions,
        escapeDisadvantage: config.escapeDisadvantage
    };
    if (config.useActivityInfo) data.activity = activity;
    if (config.dc) data.flatDC = (await rollUtils.rollDice(config.dc, {document: activity}))?.total;
    if (config.bonus && !(auto ?? config.auto)) data.bonus = (await rollUtils.rollDice(config.bonus, {document: activity, message: true, flavor: activity.item.name}))?.roll.total;
    const limit = config.maxSize ? CONFIG.DND5E.actorSizes[config.maxSize]?.numerical : undefined;
    for (const target of targets) {
        if (!target.actor) continue;
        if (limit !== undefined && actorUtils.getSize(target.actor) > limit) {
            Logging.addMacroWarning('chris-premades', identifier, `Grapple skipped a target larger than the size limit. (activity) ${activity.uuid} (target) ${target.uuid} (maxSize) ${config.maxSize}`);
            continue;
        }
        await tokenUtils.grapple(token, target, data);
    }
    return replaceActivity ?? config.replaceActivity;
}
async function grappleOnHitTargets({document: activity, token, workflow}) {
    if (!token) return;
    const targets = workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets;
    const saved = workflow.activity.save ? workflow.failedSaves : undefined;
    await grappleTargets(activity, token, targets.documents.filter(target => !saved || saved.has(target)), 'grappleOnHit', {auto: true, replaceActivity: false});
}
async function doGrapple({document: activity, token, workflow}) {
    if (await grappleTargets(activity, token, workflow.targets.documents, 'grapple')) {
        workflowUtils.setWorkflowProperty(workflow, 'keepConsumption', true);
        workflow.aborted = true;
        return true;
    }
}
const onHitConfig = {};
/**
 * Grapples each hit target, or each target that fails the save, without a contest. The escape DC is Flat DC or the
 * activity's save DC.
 */
export const grappleOnHit = {
    rules: 'all',
    version: '2.1.13',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: grappleOnHitTargets,
            priority: 50
        }
    ],
    genericConfig: onHitConfig
};
/**
 * Attempts to grapple each target before the activity rolls. Replace Activity cancels the activity's own roll.
 */
export const grapple = {
    rules: 'all',
    version: '2.1.13',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreItemRoll',
            macro: doGrapple,
            priority: 50
        }
    ],
    genericConfig: {
        auto: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label:'CHRISPREMADES.Config.AutoApply',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.Auto.Hint'
        },
        checkSize: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label:'CHRISPREMADES.Macros.Generic.Grapple.Size',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.CheckSize.Hint'
        },
        dc: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Grapple.FlatDC.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.FlatDC.Hint'
        },
        bonus: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Grapple.Bonus.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.Bonus.Hint'
        },
        conditions: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Conditions',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.Conditions.Hint',
            get options() { return constants.statusOptions; }
        },
        useActivityInfo: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label:'CHRISPREMADES.Macros.Generic.Grapple.ActivityInfo.Label',
            hint:'CHRISPREMADES.Macros.Generic.Grapple.ActivityInfo.Hint'
        },
        replaceActivity: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label:'CHRISPREMADES.Macros.Generic.Grapple.ReplaceActivity.Label',
            hint:'CHRISPREMADES.Macros.Generic.Grapple.ReplaceActivity.Hint'
        },
        maxSize: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.MaxSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        },
        escapeDisadvantage: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Grapple.EscapeDisadvantage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Grapple.EscapeDisadvantage.Hint'
        }
    }
};
for (const key of ['checkSize', 'dc', 'conditions', 'useActivityInfo', 'maxSize', 'escapeDisadvantage']) onHitConfig[key] = grapple.genericConfig[key];
