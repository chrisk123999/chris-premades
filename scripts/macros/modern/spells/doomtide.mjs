import {actorUtils, automationUtils, distanceUtils, documentUtils, regionUtils} from '../../../proxy.mjs';
async function drift({document: item}) {
    const token = actorUtils.getFirstToken(item.actor);
    if (!token) return;
    const center = token.object?.center ?? token.getCenterPoint();
    const step = distanceUtils.toPixels(token.parent, 10);
    const {animation, options} = automationUtils.getResolvedAnimation(item, 'areaAnimation', {source: 'chris-premades', identifier: 'spellAnimation'});
    await Promise.all(regionUtils.getPlacedRegions(token.parent, item).map(async region => {
        const {x, y} = regionUtils.getArea(region);
        const distance = Math.hypot(x - center.x, y - center.y);
        if (!distance) return;
        const dx = (x - center.x) / distance * step;
        const dy = (y - center.y) / distance * step;
        await documentUtils.update(region, {shapes: region.shapes.map(shape => ({...shape.toObject(), x: shape.x + dx, y: shape.y + dy}))});
        await animation?.macros?.move?.(region, options);
    }));
}
export const doomtide = {
    name: 'Doomtide',
    version: '2.1.13',
    rules: '2024',
    combat: [
        {pass: 'actorTurnStart', macro: drift, priority: 50}
    ]
};
