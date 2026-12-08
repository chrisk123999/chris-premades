import {actorUtils, combatUtils, documentUtils, effectUtils, genericUtils, Logging, tokenUtils} from '../../../../proxy.mjs';
async function check({workflow}) {
    const token = workflow.token?.document;
    if (!token?.inCombat || !combatUtils.isOwnTurn(token) || !tokenUtils.movementSpent(token)) return;
    genericUtils.notify('CHRISPREMADES.Macros.All.SteadyAim.Moved', {type: 'warn'});
    workflow.aborted = true;
    return true;
}
async function use({document, workflow}) {
    if (actorUtils.getItemByIdentifier(workflow.actor, 'infiltration-expertise')) return;
    const sourceEffect = documentUtils.getEffectByIdentifier(document, 'steady-aim-movement');
    if (!sourceEffect) return Logging.addMacroWarning('chris-premades', 'steady-aim', 'Steady Aim movement effect missing from item.', {notify: 'warn'});
    const effectData = documentUtils.getEffectData(document, sourceEffect.id);
    await effectUtils.createEffects(workflow.actor, [effectData]);
}
export const steadyAim = {
    name: 'Steady Aim',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemPreItemRoll',
            macro: check,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
