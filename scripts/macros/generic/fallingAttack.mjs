import {automationUtils, dialogUtils, documentUtils, rollUtils, workflowUtils} from '../../proxy.mjs';
import {fallFormula, ground, landOnCreature} from '../all/actions/fall.mjs';
async function early({document: activity, workflow}) {
    const target = workflow.targets.documents[0];
    if (!workflow.token || !target) return;
    let distance = workflow.token.document.elevation - target.elevation;
    if (distance <= 0) distance = await dialogUtils.numberDialog(activity.item.name, '', {label: 'CHRISPREMADES.Config.Distance', name: 'distance', options: {min: 0}});
    workflowUtils.setWorkflowProperty(workflow, 'fallingAttack.distance', Number(distance) || 0);
}
async function damage({document: activity, workflow}) {
    const {perTenFeet, maxSteps} = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'fallingAttack', configKeys);
    if (!perTenFeet) return;
    const distance = workflowUtils.getWorkflowProperty(workflow, 'fallingAttack.distance') ?? 0;
    const steps = Math.min(Math.floor(distance / 10), maxSteps || Infinity);
    const type = workflow.damageRolls?.[0]?.options.type ?? 'piercing';
    await workflow.setDamageRolls(steps ? [await rollUtils.damageRoll(Array(steps).fill(perTenFeet).join(' + '), activity, {type})] : []);
}
async function late({document: activity, workflow}) {
    const token = workflow.token?.document;
    const target = workflow.targets.documents[0];
    if (!token || !target) return;
    const {perTenFeet, selfOnMiss, selfReduction, dc} = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'fallingAttack', configKeys);
    const distance = workflowUtils.getWorkflowProperty(workflow, 'fallingAttack.distance') ?? 0;
    let formula = fallFormula(token.actor, distance);
    await documentUtils.update(token, {elevation: target.elevation});
    if (!formula) return;
    const damageOptions = {type: CONFIG.DND5E.falling.damageType, properties: ['falling']};
    if (perTenFeet || selfOnMiss || selfReduction) {
        const missed = activity.hasAttack && !workflow.hitTargets.count;
        if (selfOnMiss && !missed) return;
        const {total} = await rollUtils.damageRoll(formula, activity, damageOptions);
        const value = selfOnMiss ? Math.floor(total / 2) : Math.max(0, total - selfReduction);
        if (!value) return;
        await workflowUtils.applyDamage([token], value, damageOptions.type, {properties: damageOptions.properties});
        await ground(token.actor);
        return;
    }
    let split;
    ({formula, split} = await landOnCreature(token.actor, target, formula, dc));
    const {total} = await rollUtils.damageRoll(formula, activity, damageOptions);
    await workflowUtils.applyDamage(split ? [token, target] : [token], total, damageOptions.type, {properties: damageOptions.properties});
    await ground(token.actor);
}
/**
 * The user falls onto its target, using the rule for falling onto a creature unless a stat block option is set.
 */
export const fallingAttack = {
    rules: 'all',
    version: '2.1.14',
    category: 'damage',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: early,
            priority: 50
        },
        {
            pass: 'activityDamageRoll',
            macro: damage,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ],
    genericConfig: {
        dc: {
            default: 15,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DC',
            hint: 'CHRISPREMADES.Macros.Generic.FallingAttack.DC.Hint'
        },
        perTenFeet: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FallingAttack.PerTenFeet.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FallingAttack.PerTenFeet.Hint'
        },
        maxSteps: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Max',
            hint: 'CHRISPREMADES.Macros.Generic.FallingAttack.MaxSteps.Hint'
        },
        selfOnMiss: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FallingAttack.SelfOnMiss.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FallingAttack.SelfOnMiss.Hint'
        },
        selfReduction: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.FallingAttack.SelfReduction.Label',
            hint: 'CHRISPREMADES.Macros.Generic.FallingAttack.SelfReduction.Hint'
        }
    }
};
const configKeys = Object.keys(fallingAttack.genericConfig);
