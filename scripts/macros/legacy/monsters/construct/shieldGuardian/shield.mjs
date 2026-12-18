import {actorUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
import {getWearer} from './spellStoring.mjs';
async function shield({document: item, macroClass: {identifier, source}, workflow}) {
    if (!workflowUtils.isAttackType(workflow, 'attack')) return;
    const token = actorUtils.getFirstToken(item.actor);
    if (!token?.object || item.actor.statuses.has('incapacitated')) return;
    const wearer = getWearer(item.actor);
    if (!wearer || !workflow.targets.documents.some(target => target.actor === wearer && target.object && tokenUtils.isWithinDistance(token, target, 5))) return;
    const ac = wearer.system.attributes.ac.value;
    if (!workflow.attackRoll || workflow.attackRoll.isCritical || workflow.attackTotal < ac || workflow.attackTotal >= ac + 2) return;
    if (token.inCombat && actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Shield skipped: reaction already used. (item) ${item.uuid} (wearer) ${wearer.uuid}`);
    workflowUtils.addTargetAC(workflow, wearer, 2);
    if (token.inCombat) await actorUtils.setReactionUsed(item.actor);
}
export const shieldGuardianShield = {
    name: 'Shield',
    version: '2.2.1',
    rules: '2014',
    monsterIdentifier: 'shield-guardian',
    roll: [
        {
            pass: 'sceneAttackRoll',
            macro: shield,
            priority: 100,
            canOverlap: true
        }
    ]
};
