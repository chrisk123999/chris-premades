import {actorUtils, applications, automationUtils, dialogUtils, Logging, rollUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
import {anchoredFallLimit} from '../equipment/climbersKit.mjs';
export function fallFormula(actor, distance, {flying = true} = {}) {
    const flySpeed = flying && !actor.statuses.has('prone') && !actor.statuses.has('incapacitated') ? actor.system.attributes.movement.speeds?.fly ?? 0 : 0;
    return dnd5e.rules.getFallDamageFormula(Math.max(0, distance - flySpeed), canvas.grid.units);
}
export async function landOnCreature(actor, target, formula, rollDC) {
    const targetSize = actorUtils.getSize(target.actor);
    const sourceSize = actorUtils.getSize(actor);
    if (sourceSize === 0 || targetSize === 0) {
        Logging.addMacroWarning('chris-premades', 'fall', 'CHRISPREMADES.Macros.All.Fall.Tiny', {notify: 'info'});
        return {formula, split: false};
    }
    const save = await rollUtils.requestRoll(target.actor, 'save', 'dex', {rollDC});
    if (save?.isSuccess) return {formula, split: false};
    if (targetSize - sourceSize < 2) await ground(target.actor);
    return {formula: 'floor(' + formula + ' / 2)', split: true};
}
export async function ground(actor) {
    if (actorUtils.checkTrait(actor, 'di', CONFIG.DND5E.falling.damageType)) return;
    await actorUtils.applyConditions(actor, ['prone']);
}
async function doFall({workflow}) {
    const {rollDC, flying} = automationUtils.getConfigValues(workflow.item, ['rollDC', 'flying']);
    const selection = await applications.DialogApp.dialog(workflow.item.name, '', [
        ['number', [
            {name: 'distance', label: _loc('CHRISPREMADES.Config.Distance')}
        ]],
        ['selectOption', [
            {
                name: 'type',
                label: _loc('CHRISPREMADES.Macros.All.Fall.Type'),
                options: {
                    options: [
                        {value: 'ground', label: _loc('CHRISPREMADES.Macros.All.Fall.Ground')},
                        {value: 'water', label: _loc('CHRISPREMADES.Macros.All.Fall.Water')},
                        {value: 'creature', label: _loc('CHRISPREMADES.Macros.All.Fall.Creature')}
                    ]
                }
            }
        ]]
    ], 'okCancel');
    if (!selection?.buttons) return;
    const limit = anchoredFallLimit(workflow.actor, workflow.token?.document);
    let formula = fallFormula(workflow.actor, Math.min(selection.distance, limit ?? Infinity), {flying});
    if (!formula) return;
    let target;
    let split = false;
    switch(selection.type) {
        case 'water': {
            if (actorUtils.hasUsedReaction(workflow.actor)) break;
            const reaction = await dialogUtils.buttonDialog(workflow.item.name, 'CHRISPREMADES.Macros.All.Fall.Reaction', [
                ['CHRISPREMADES.Macros.All.Fall.Acr', 'acr'],
                ['CHRISPREMADES.Macros.All.Fall.Ath', 'ath'],
                ['COMMON.No', false]
            ], {displayAsRows: true});
            if (!reaction) break;
            const check = await rollUtils.requestRoll(workflow.actor, 'skill', reaction, {rollDC});
            if (check?.isSuccess) formula = 'floor(' + formula + ' / 2)';
            await actorUtils.setReactionUsed(workflow.actor);
            break;
        }
        case 'creature': {
            const candidates = workflow.token ? tokenUtils.findNearby(workflow.token.document, 5) : [];
            target = candidates.length > 1 ? (await dialogUtils.selectTargetDialog(workflow.item.name, 'CHRISPREMADES.Macros.All.Fall.SelectCreature', candidates))?.result : candidates[0];
            if (!target) break;
            ({formula, split} = await landOnCreature(workflow.actor, target, formula, rollDC));
            break;
        }
    }
    await ground(workflow.actor);
    await workflow.setDamageRolls([await rollUtils.damageRoll(formula, workflow.activity, {type: CONFIG.DND5E.falling.damageType, properties: ['falling']})]);
    if (split) await workflowUtils.applyDamage([target], workflow.damageTotal, CONFIG.DND5E.falling.damageType, {properties: ['falling']});
}
export const fall =  {
    name: 'Fall',
    version: '2.1.14',
    rules: 'all',
    roll: [
        {
            pass: 'activityDamageRoll',
            macro: doFall,
            priority: 50
        }
    ],
    config: {
        rollDC: {
            default: 15,
            type: 'number',
            label: 'CHRISPREMADES.Config.DC',
            category: 'behavior'
        },
        flying: {
            default: true,
            type: 'checkbox',
            label: 'CHRISPREMADES.Macros.All.Fall.Flying.Label',
            hint: 'CHRISPREMADES.Macros.All.Fall.Flying.Hint',
            category: 'behavior'
        }
    }
};
