import {actorUtils, combatUtils, documentUtils, effectUtils, Logging} from '../../../../proxy.mjs';
async function moved({document, token}) {
    if (!token.inCombat || !combatUtils.isOwnTurn(token) || !document.system.uses.value) return;
    await documentUtils.update(document, {'system.uses.spent': document.system.uses.max});
}
async function use({document, workflow}) {
    if (actorUtils.getItemByIdentifier(workflow.actor, 'infiltration-expertise')) return;
    const sourceEffect = documentUtils.getEffectByIdentifier(document, 'steady-aim-movement');
    if (!sourceEffect) return Logging.addMacroWarning('chris-premades', 'steady-aim', 'Steady Aim movement effect missing from item.', {notify: 'warn'});
    const effectData = documentUtils.getEffectData(document, {id: sourceEffect.id});
    await effectUtils.createEffects(workflow.actor, [effectData]);
}
export const steadyAim = {
    name: 'Steady Aim',
    version: '2.1.14',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    move: [
        {
            pass: 'actorMoved',
            macro: moved,
            priority: 50
        }
    ]
};
