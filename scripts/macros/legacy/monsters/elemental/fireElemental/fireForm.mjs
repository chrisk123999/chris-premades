import {combatUtils, documentUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
function entered(token, waypoints) {
    const half = {x: token.object.w / 2 - 1, y: token.object.h / 2 - 1};
    const centers = waypoints.map(point => ({x: point.x + token.object.w / 2, y: point.y + token.object.h / 2}));
    return token.parent.tokens.filter(other => {
        if (other === token || !other.actor || !other.object) return false;
        const {x, y, width, height} = other.object.bounds;
        const padded = new PIXI.Rectangle(x - half.x, y - half.y, width + half.x * 2, height + half.y * 2);
        if (padded.contains(centers[0].x, centers[0].y)) return false;
        return centers.slice(1).some((center, index) => padded.contains(center.x, center.y) || padded.lineSegmentIntersects(centers[index], center, {inside: true}));
    });
}
async function moved({document: item, macroClass: {identifier, source}, token, waypoints, teleport}) {
    if (teleport || !waypoints?.length || !token?.object) return;
    const combatData = tokenUtils.getCombatData(token);
    let stamps = item.flags['chris-premades']?.fireForm ?? [];
    const targets = entered(token, waypoints).filter(other => !combatUtils.isStampedThisTurn(stamps, other.id, combatData) && (documentUtils.getRules(item) !== '2014' || tokenUtils.isEnemy(token, other)));
    if (!targets.length) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'fire-form-enter');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Fire Form skipped: enter activity not found. (item) ${item.uuid}`);
    if (combatData.inCombat) {
        for (const other of targets) stamps = combatUtils.addTurnStamp(stamps, other.id, combatData);
        await documentUtils.setFlag(item, 'chris-premades', 'fireForm', stamps);
    }
    await workflowUtils.syntheticActivityRoll(activity, targets);
}
export const fireElementalFireForm = {
    name: 'Fire Form',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'fire-elemental',
    move: [
        {
            pass: 'actorMoved',
            macro: moved,
            priority: 50
        }
    ]
};
export const fireElementalFireForm2024 = {...fireElementalFireForm, rules: '2024'};
