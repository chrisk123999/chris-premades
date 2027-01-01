import {dialogUtils, distanceUtils, documentUtils, effectUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
const damageTypes = ['acid', 'cold', 'fire', 'lightning', 'thunder'];
async function swap({macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'swap' || !workflow.actor.statuses.has('elementalAttunement')) return;
    const effect = workflow.item.effects.find(entry => documentUtils.getIdentifier(entry) === 'elementalEpitomeResistance');
    if (!effect) return Logging.addMacroWarning(source, identifier, `Elemental Epitome exited early without locating its resistance effect. (item) ${workflow.item.uuid}`);
    const type = await dialogUtils.selectDamageType(damageTypes, workflow.item.name, 'CHRISPREMADES.Macros.Modern.ElementalEpitome.Resistance', {userId: queryUtils.firstOwner(workflow.actor, true)});
    if (type) await documentUtils.update(effect, {'system.changes': [{key: 'system.traits.dr.value', type: 'add', value: type, priority: 20}]});
}
function passed(token, waypoints) {
    const {grid} = token.parent;
    const half = {x: token.object.w / 2, y: token.object.h / 2};
    const reach = (grid.isGridless ? distanceUtils.toPixels(token.parent, 5) : grid.size / 2) - 1;
    const path = waypoints.map(point => ({x: point.x + half.x, y: point.y + half.y, elevation: point.elevation}));
    return token.parent.tokens.filter(other => {
        if (other === token || !other.actor || !other.object || other.hidden || !tokenUtils.isEnemy(token, other)) return false;
        const {x, y, width, height} = other.object.bounds;
        const near = new PIXI.Rectangle(x - half.x - reach, y - half.y - reach, width + (half.x + reach) * 2, height + (half.y + reach) * 2);
        return path.slice(1).some((to, index) => {
            const from = path[index];
            const stationary = from.x === to.x && from.y === to.y;
            const point = stationary || near.contains(from.x, from.y) ? to : foundry.utils.closestPointToSegment(other.object.center, from, to);
            return near.contains(point.x, point.y)
                && to.elevation.between(other.elevation - token.depth * grid.distance, other.elevation + other.depth * grid.distance)
                && !CONFIG.Canvas.polygonBackends.move.testCollision(point, other.object.center, {type: 'move', mode: 'any'});
        });
    });
}
async function moved({document: effect, macroClass: {identifier, source}, teleport, token, waypoints}) {
    const item = effectUtils.getOriginActivitySync(effect)?.item;
    const activity = item ? itemUtils.getActivityByIdentifier(item, 'destructive-stride') : undefined;
    if (!activity || !token) return Logging.addMacroWarning(source, identifier, `Elemental Epitome: Destructive Stride exited early without its activity or a placed token. (effect) ${effect.uuid}`);
    const struck = effect.flags['chris-premades']?.destructiveStride ?? [];
    const nearby = new Set([...tokenUtils.findNearby(token, 5, {disposition: 'enemy'}), ...(teleport || !waypoints ? [] : passed(token, waypoints))]);
    const targets = [...nearby].filter(other => other.actor && !struck.includes(other.uuid));
    if (!targets.length) return;
    await documentUtils.setFlag(effect, 'chris-premades', 'destructiveStride', [...struck, ...targets.map(other => other.uuid)]);
    await workflowUtils.completeActivityUse(activity, targets, {consumeResources: false});
}
export const elementalEpitome = {
    name: 'Elemental Epitome',
    version: '2.2.2',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: swap,
            priority: 50
        }
    ]
};
export const elementalEpitomeStride = {
    name: 'Elemental Epitome: Destructive Stride',
    version: elementalEpitome.version,
    rules: '2024',
    move: [
        {
            pass: 'actorMoved',
            macro: moved,
            priority: 50
        }
    ]
};
