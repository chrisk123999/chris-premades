import {automationUtils, documentUtils, effectUtils, rollUtils, workflowUtils} from '../../proxy.mjs';
function isScroll(item) {
    return item?.type === 'consumable' && item.system.type?.value === 'scroll';
}
function singleSpell(workflow, sourceToken) {
    return (workflow.item?.type === 'spell' || isScroll(workflow.item)) && workflow.targets.count === 1 && workflow.targets.has(sourceToken) && !workflow.activity?.target?.template?.type;
}
async function early({document: item, sourceToken, workflow}) {
    if (!singleSpell(workflow, sourceToken) || !automationUtils.getGenericConfigValue(item, 'chris-premades', 'spellTurning', 'advantage')) return;
    const effectData = documentUtils.getBaseEffectData(item, {
        name: item.name,
        img: item.img,
        origin: item.uuid,
        changes: Object.keys(CONFIG.DND5E.abilities).map(ability => ({key: 'system.abilities.' + ability + '.save.roll.mode', type: 'add', value: '1', priority: 20})),
        specialDuration: ['endOfWorkflow']
    });
    effectData.showIcon = 0;
    await effectUtils.createEffects(item.actor, [effectData]);
}
async function saved({document: item, sourceToken, workflow}) {
    if (!workflow.token || !workflow.saves?.has(sourceToken) || workflow.failedSaves.count || !singleSpell(workflow, sourceToken)) return;
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'spellTurning', ['targetCaster', 'spellLevel']);
    const level = isScroll(workflow.item) ? workflow.item.flags.dnd5e?.spellLevel?.value : workflowUtils.getCastLevel(workflow);
    if (!config.targetCaster || level > config.spellLevel) return;
    const caster = workflow.token.document;
    if (caster.actor === item.actor) return;
    const ability = workflow.activity.save?.ability?.first();
    const dc = workflow.activity.save?.dc?.value;
    const roll = ability && dc ? await rollUtils.requestRoll(caster.actor, 'save', ability, {rollDC: dc}) : undefined;
    const casterSaved = !!roll && roll.total >= dc;
    workflow.targets = new Set([caster]);
    workflow.hitTargets = new Set([caster]);
    workflow.saves = new Set(casterSaved ? [caster] : []);
    workflow.failedSaves = new Set(casterSaved ? [] : [caster]);
    const activity = item.system.activities.contents[0];
    if (activity) await workflowUtils.completeActivityUse(activity, [caster]);
}
/**
 * Gives the owner advantage on saves against single-target spells. On a success against a spell of the configured level
 * or lower, the caster makes its own save against the spell.
 */
export const spellTurning = {
    rules: 'all',
    version: '2.1.12',
    category: 'mechanics',
    generic: true,
    documents: ['item'],
    roll: [
        {
            pass: 'targetPreambleComplete',
            macro: early,
            priority: 50
        },
        {
            pass: 'targetSavesComplete',
            macro: saved,
            priority: 50
        }
    ],
    genericConfig: {
        advantage: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SpellTurning.Advantage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SpellTurning.Advantage.Hint'
        },
        targetCaster: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SpellTurning.TargetCaster.Label',
            hint: 'CHRISPREMADES.Macros.Generic.SpellTurning.TargetCaster.Hint'
        },
        spellLevel: {
            default: 7,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.SpellLevel',
            hint: 'CHRISPREMADES.Macros.Generic.SpellTurning.SpellLevel.Hint'
        }
    }
};
