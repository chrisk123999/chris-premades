import {actorUtils, dialogUtils, Logging, summonUtils, workflowUtils} from '../../../../../proxy.mjs';
async function use({document, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'familiar-attack') return;
    if (!workflow.targets.count) return;
    const familiarToken = summonUtils.getSummonsByIdentifier('find-familiar', {actor: workflow.actor})[0]?.token;
    if (!familiarToken || actorUtils.hasUsedReaction(familiarToken.actor)) return Logging.addMacroWarning(source, identifier, `Pact of the Chain skipped without a placed familiar or with its reaction spent. (activity) ${workflow.activity.uuid} (familiar) ${familiarToken?.uuid}`);
    const attacks = familiarToken.actor.items.filter(item => item.hasAttack);
    if (!attacks.length) return Logging.addMacroWarning(source, identifier, `Pact of the Chain skipped, the familiar has no attacks. (familiar) ${familiarToken.uuid}`);
    const selection = attacks.length === 1 ? attacks[0] : await dialogUtils.selectDocumentDialog(document.name, _loc('CHRISPREMADES.Macros.Modern.PactOfTheChain.Attack'), attacks, {sort: 'alphabetical'});
    if (!selection) return;
    await workflowUtils.completeItemUse(selection, workflow.targets.documents, {autoDamage: true, options: {workflowOptions: {notReaction: true}}});
    await actorUtils.setReactionUsed(familiarToken.actor);
}
export const pactOfTheChain = {
    name: 'Eldritch Invocations: Pact of the Chain',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ]
};
