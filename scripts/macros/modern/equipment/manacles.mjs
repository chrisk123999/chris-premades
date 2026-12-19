import {automationUtils, constants, dialogUtils, documentUtils, effectUtils, genericUtils, queryUtils, rollUtils, workflowUtils} from '../../../proxy.mjs';
const bindingConditions = ['grappled', 'incapacitated', 'restrained'];
function canBind(item, target) {
    const sizes = automationUtils.getConfigValue(item, 'sizes');
    if (!target?.actor || (sizes.length && !sizes.includes(target.actor.system.traits.size))) return false;
    return bindingConditions.some(status => target.actor.statuses.has(status));
}
async function preamble({document: item, workflow}) {
    if (workflow.activity.identifier !== 'bind') return;
    if (canBind(item, workflow.targets.documents[0])) return;
    genericUtils.notify('CHRISPREMADES.Macros.Modern.Manacles.Invalid', {type: 'warn'});
    return true;
}
function escapeChange(label, skill, dc) {
    return {key: 'flags.midi-qol.OverTime', type: 'custom', value: `turn=end,rollType=skill,saveAbility=${skill},saveDC=${dc},actionSave=roll,rollMode=public,label=${label}`, phase: 'initial', priority: 20};
}
async function bind(item, workflow) {
    const target = workflow.targets.documents[0];
    const config = automationUtils.getConfigValues(item, ['bindDC', 'escapeDC', 'burstDC']);
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'manacled');
    if (!sourceEffect || !(await rollUtils.requestRoll(item.actor, 'skill', 'slt', {rollDC: config.bindDC}))?.isSuccess) {
        await workflowUtils.refundUse(workflow);
        return;
    }
    const fixed = await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Modern.Manacles.Fixed', {target: dialogUtils.getTokenName(target)}), {userId: queryUtils.firstOwner(item.actor, true)});
    const effectData = documentUtils.getEffectData(workflow.activity, {
        id: sourceEffect.id,
        changes: [
            escapeChange(_loc('CHRISPREMADES.Macros.Modern.Manacles.Escape'), 'slt', config.escapeDC),
            escapeChange(_loc('CHRISPREMADES.Macros.Modern.Manacles.Burst'), 'ath', config.burstDC)
        ]
    });
    if (fixed) effectData.statuses = [...effectData.statuses, 'restrained'];
    await effectUtils.createEffects(target.actor, [effectData]);
}
async function use({document: item, workflow}) {
    if (workflow.activity.identifier === 'bind') await bind(item, workflow);
    else if (workflow.activity.identifier === 'unlock') await Promise.all(effectUtils.getSceneEffects(canvas.scene, 'manacled', {origin: item}).map(effect => documentUtils.deleteDocument(effect)));
}
export const manacles = {
    name: 'Manacles',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: preamble,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: {
        sizes: {
            default: ['sm', 'med'],
            type: 'select-many',
            label: 'CHRISPREMADES.Macros.Modern.Manacles.Sizes.Label',
            hint: 'CHRISPREMADES.Macros.Modern.Manacles.Sizes.Hint',
            category: 'homebrew',
            get options() { return constants.sizeOptions; }
        },
        bindDC: {
            default: 13,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Modern.Manacles.BindDC',
            category: 'homebrew'
        },
        escapeDC: {
            default: 20,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Modern.Manacles.EscapeDC',
            category: 'homebrew'
        },
        burstDC: {
            default: 25,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Modern.Manacles.BurstDC',
            category: 'homebrew'
        }
    }
};
