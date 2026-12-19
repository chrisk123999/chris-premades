import {actorUtils, dialogUtils, distanceUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
function wasOutsideReach(wielder, token, origin, reach) {
    const offset = {x: origin.x - token.x, y: origin.y - token.y};
    const center = token.getCenterPoint();
    const distance = distanceUtils.measureDistance(token.parent, [wielder.getCenterPoint(), {x: center.x + offset.x, y: center.y + offset.y}]);
    const sizes = distanceUtils.fromGridSpaces(token.parent, ((wielder.width - 1) + (token.width - 1)) / 2);
    return !distanceUtils.isWithinRange(token.parent, distance - sizes, reach);
}
async function moved({document: item, macroClass: {identifier, source}, token, origin, action}) {
    if (!origin || action === 'catForce' || !item.system.equipped) return;
    const wielder = actorUtils.getFirstToken(item.actor);
    if (!wielder) return Logging.addMacroWarning(source, identifier, `Set skipped: no wielder token. (item) ${item.uuid} (target) ${token.uuid}`);
    if (wielder === token || !tokenUtils.isEnemy(wielder, token)) return;
    const reach = itemUtils.getRange(item).reach ?? 5;
    if (!tokenUtils.isWithinDistance(wielder, token, reach) || !wasOutsideReach(wielder, token, origin, reach)) return;
    if (actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Set skipped: reaction already used. (item) ${item.uuid} (target) ${token.uuid}`);
    const activity = item.system.activities.getByType('attack')[0];
    if (!activity) return Logging.addMacroWarning(source, identifier, `Set skipped: the weapon has no attack activity. (item) ${item.uuid}`);
    const userId = queryUtils.firstOwner(item.actor, true);
    if (!await dialogUtils.confirm(itemUtils.getMasteryLabel('set'), _loc('CHRISPREMADES.WeaponMasteries.Set.Prompt', {target: token.name, weapon: item.name}), {userId})) return;
    await actorUtils.setReactionUsed(item.actor);
    await workflowUtils.syntheticActivityRoll(activity, [token], {userId});
}
export const setMastery = {
    label: 'CHRISPREMADES.WeaponMasteries.Set.Label',
    book: 'GHPG',
    move: [
        {pass: 'nearbyMoved', macro: moved, priority: 50, canOverlap: true}
    ]
};
