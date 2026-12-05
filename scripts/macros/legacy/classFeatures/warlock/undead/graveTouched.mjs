import {combatUtils, dialogUtils, documentUtils, Logging, rollUtils, workflowUtils} from '../../../../../proxy.mjs';
async function damage({document, macroClass: {identifier, source}, workflow}) {
    if (!workflow.hitTargets.count) return;
    if (!workflowUtils.isAttackType(workflow, 'attack')) return;
    if (!combatUtils.isOwnTurn(workflow.token.document)) return;
    if (!document.system.uses.value) return Logging.addMacroWarning(source, identifier, `Grave Touched skipped because it has no uses left this turn. (item) ${document.uuid}, (activity) ${workflow.activity.uuid}`);
    const selection = await dialogUtils.confirmUseItem(document);
    if (!selection) return;
    await workflowUtils.completeItemUse(document, [workflow.token.document]);
    const rolls = await Promise.all(workflow.damageRolls.map(async roll => await rollUtils.getChangedDamageRoll(roll, 'necrotic')));
    await workflow.setDamageRolls(rolls);
    if (!documentUtils.getEffectByIdentifier(workflow.actor, 'formOfDreadActive')) return;
    await workflowUtils.bonusDamage(workflow, '1d' + rolls[0].dice[0].faces, {damageType: 'necrotic'});
}
export const graveTouched = {
    name: 'Grave Touched',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'actorDamageRollComplete', macro: damage, priority: 500}
    ]
};
