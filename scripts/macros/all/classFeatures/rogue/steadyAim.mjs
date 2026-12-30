import {actorUtils, combatUtils, documentUtils, effectUtils} from '../../../../proxy.mjs';
async function moved({document, token}) {
    if (!token.inCombat || !combatUtils.isOwnTurn(token) || !document.system.uses.value) return;
    await documentUtils.update(document, {'system.uses.spent': document.system.uses.max});
}
async function use({document, workflow}) {
    if (actorUtils.getItemByIdentifier(workflow.actor, 'infiltration-expertise')) return;
    const effectData = documentUtils.getEffectData(document, {identifier: 'steady-aim-movement', required: true});
    if (!effectData) return;
    await effectUtils.createEffects(workflow.actor, [effectData]);
}
export const steadyAim = {
    name: 'Steady Aim',
    version: '2.2.2',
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
