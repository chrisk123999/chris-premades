import {actorUtils, automationUtils, distanceUtils, documentUtils, effectUtils, genericUtils, tokenUtils} from '../../../proxy.mjs';
function getAnchor(actor) {
    return actorUtils.getEffects(actor).find(effect => effect.flags['chris-premades']?.climbersKit);
}
function horizontalFeet(scene, anchor, point) {
    return Math.hypot(point.x - anchor.x, point.y - anchor.y) / distanceUtils.toPixels(scene, 1);
}
export function anchoredFallLimit(actor, token) {
    const effect = getAnchor(actor);
    if (!effect) return;
    const {anchor, limit} = effect.flags['chris-premades'].climbersKit;
    if (!token || token.parent.id !== anchor.scene) return limit;
    return Math.max(0, distanceUtils.toFeet(token.parent, token.elevation - anchor.elevation) + limit);
}
async function use({document: item, workflow}) {
    const token = workflow.token?.document;
    const existing = getAnchor(item.actor);
    if (workflow.activity.identifier === 'undo') {
        if (existing) await documentUtils.deleteDocument(existing);
        return;
    }
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'anchored');
    if (!token || !sourceEffect) return;
    if (existing) await documentUtils.deleteDocument(existing);
    const effectData = documentUtils.getEffectData(workflow.activity, {id: sourceEffect.id});
    genericUtils.setProperty(effectData, 'flags.chris-premades.climbersKit', {
        anchor: {scene: token.parent.id, x: token.x, y: token.y, elevation: token.elevation},
        limit: automationUtils.getConfigValue(item, 'distance')
    });
    await effectUtils.createEffects(item.actor, [effectData]);
}
function canKeepAloft(actor, action) {
    if (action === 'climb' || action === 'fly') return true;
    const {hover, speeds} = actor.system.attributes?.movement ?? {};
    return hover || (speeds?.fly && !actor.statuses.has('prone') && !actor.statuses.has('incapacitated'));
}
async function moved({document: effect, token}) {
    const {anchor, limit} = effect.flags['chris-premades']?.climbersKit ?? {};
    if (!token?.actor || !anchor || token.parent.id !== anchor.scene) return;
    const scene = token.parent;
    const action = token.movementHistory.at(-1)?.action;
    let {x, y, elevation} = token;
    let horizontal = horizontalFeet(scene, anchor, token);
    const vertical = distanceUtils.toFeet(scene, elevation - anchor.elevation);
    const total = Math.hypot(horizontal, vertical);
    if (total > limit) {
        const scale = limit / total;
        ({x, y} = token.getSnappedPosition({x: anchor.x + (x - anchor.x) * scale, y: anchor.y + (y - anchor.y) * scale}));
        elevation = anchor.elevation + distanceUtils.convertDistance(scene, vertical * scale);
        horizontal = horizontalFeet(scene, anchor, {x, y});
        genericUtils.notify('CHRISPREMADES.Macros.Modern.ClimbersKit.Limit', {type: 'info', format: {name: token.name}});
    }
    let fall = 0;
    let level;
    if (action !== 'fall' && !canKeepAloft(token.actor, action)) {
        const floor = tokenUtils.floorBelow(token);
        const ropeEnd = anchor.elevation - distanceUtils.convertDistance(scene, Math.sqrt(Math.max(0, limit ** 2 - horizontal ** 2)));
        const landing = Math.max(floor.elevation, ropeEnd);
        if (landing < elevation) {
            fall = elevation - landing;
            if (landing === floor.elevation) level = floor.level;
            elevation = landing;
        }
    }
    if (x === token.x && y === token.y && elevation === token.elevation) return;
    const waypoint = {x, y, elevation, action: fall ? 'fall' : 'displace'};
    if (level && level !== token.level) waypoint.level = level;
    await tokenUtils.moveToken(token, [waypoint], {animate: !fall, constrainOptions: {ignoreWalls: true}});
    if (fall) await dnd5e.rules.postFallDamage([token], fall);
}
export const climbersKit = {
    name: 'Climber\'s Kit',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: {
        distance: {
            default: 25,
            type: 'number',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.Modern.ClimbersKit.Distance.Hint',
            category: 'homebrew'
        }
    }
};
export const climbersKitAnchored = {
    name: 'Climber\'s Kit: Anchored',
    version: climbersKit.version,
    rules: climbersKit.rules,
    move: [
        {
            pass: 'actorMoved',
            macro: moved,
            priority: 50
        }
    ]
};
