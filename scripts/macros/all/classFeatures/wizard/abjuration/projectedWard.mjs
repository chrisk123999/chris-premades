import {actorUtils, Logging} from '../../../../../proxy.mjs';
import {arcaneWardHelper} from './arcaneWard.mjs';
async function sceneDamage({document: activity, ditem, macroClass: {identifier, source}, targetToken}) {
    const wardHolder = activity.actor;
    if (targetToken.actor === wardHolder || !ditem.isHit || !ditem.totalDamage) return;
    const token = actorUtils.getFirstToken(wardHolder);
    if (!token || targetToken.disposition !== token.disposition) return;
    if (actorUtils.hasUsedReaction(wardHolder))
        return Logging.addMacroWarning(source, identifier, `Projected Ward skipped because the reaction is spent. (activity) ${activity.uuid}, (target) ${targetToken.uuid}`);
    const item = actorUtils.getItemByIdentifier(wardHolder, 'arcane-ward');
    if (!item) return Logging.addMacroWarning(source, identifier, `Projected Ward skipped because no Arcane Ward feature was found. (activity) ${activity.uuid}, (actor) ${wardHolder.uuid}`);
    await arcaneWardHelper({document: item, ditem, projectedWardActivity: activity, token, targetToken});
}
export const projectedWard = {
    name: 'Projected Ward',
    version: '2.2.0',
    rules: 'all',
    roll: [
        {
            pass: 'sceneDamageComplete',
            macro: sceneDamage,
            thirdParty: true,
            canOverlap: true,
            priority: 50
        }
    ]
};
