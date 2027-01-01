import {distanceUtils, documentUtils, regionUtils} from '../../../proxy.mjs';
import {difficultTerrain, getWallPanelActor, playWallReshape, redrawWall, wallMacro, wallPanel, wallSummary} from '../../generic/wallSpell.mjs';
function getFrozenSegments(water) {
    return water.parent.regions.filter(other => other.flags['chris-premades']?.frozenOf === water.uuid).flatMap(ice => regionUtils.pathSegments(ice.flags.cat.path));
}
async function freeze({document: region, workflow, options}) {
    const path = region.flags.cat?.path;
    if (!path || !options?.types?.includes('cold') || workflow?.item?.type !== 'spell') return;
    const scene = region.parent;
    const item = regionUtils.getActivity(region)?.item;
    const frozenSegments = getFrozenSegments(region);
    const sections = [];
    const segments = [];
    for (const [a, b] of regionUtils.pathSegments(path)) {
        const hit = foundry.utils.lineSegmentIntersection(options.origin, options.target, a, b);
        if (!hit || [...frozenSegments, ...sections].flat().some(point => Math.hypot(point.x - hit.x, point.y - hit.y) < 1)) {
            segments.push([a, b]);
            continue;
        }
        const length = Math.hypot(b.x - a.x, b.y - a.y);
        const half = Math.min(distanceUtils.toPixels(scene, 2.5), length / 2);
        const along = Math.clamp(Math.hypot(hit.x - a.x, hit.y - a.y), half, length - half);
        const unit = {x: (b.x - a.x) / length, y: (b.y - a.y) / length};
        const start = {x: a.x + unit.x * (along - half), y: a.y + unit.y * (along - half)};
        const end = {x: a.x + unit.x * (along + half), y: a.y + unit.y * (along + half)};
        sections.push([start, end]);
        segments.push(...[[a, start], [end, b]].filter(([from, to]) => Math.hypot(to.x - from.x, to.y - from.y) > 1));
    }
    if (!sections.length) return;
    await documentUtils.update(region, {'flags.cat.path.segments': segments});
    const sourceActor = await getWallPanelActor();
    const frozen = await Promise.all(sections.map(async section => {
        const {region: ice} = await regionUtils.createPathRegions(scene, {segments: [section]}, {
            thickness: 1,
            walls: 'solid',
            regionData: {
                name: `${region.name}: ${_loc('CHRISPREMADES.Macros.All.WallOfWater.Frozen')}`,
                color: '#cfeeff',
                elevation: region.elevation,
                flags: {'chris-premades': {frozenOf: region.uuid}, cat: {macros: {region: [{source: 'chris-premades', rules: 'all', identifier: 'wall-of-water'}]}}}
            }
        });
        if (ice && sourceActor) await regionUtils.addWallPanels(ice, {owner: item?.actor, sourceActor, parent: ice, updates: wallPanel(_loc('CHRISPREMADES.Macros.All.WallOfWater.Frozen'), {hp: 15, ac: 5, immune: ['poison', 'psychic'], img: 'icons/magic/water/barrier-ice-crystal-wall-jagged-blue.webp'})});
        return ice;
    }));
    const ices = frozen.filter(Boolean);
    if (ices.length) await documentUtils.makeDependent(region, ices);
    if (item) await Promise.all([redrawWall(region), ...ices.map(ice => playWallReshape(item, ice, ice.flags.cat.path, {style: 'wallOfIce'}))]);
}
async function shatter({document: section}) {
    const water = await fromUuid(section.flags['chris-premades']?.frozenOf ?? '');
    if (water) await documentUtils.update(water, {shapes: regionUtils.subtractShapes(water._source.shapes, section._source.shapes)});
}
export const wallOfWater = wallMacro({
    name: 'Wall of Water',
    version: '2.2.2',
    region: [
        {pass: 'damageThrough', macro: freeze, priority: 50},
        {pass: 'panelBroken', macro: shatter, priority: 50}
    ]
}, {
    animation: 'wall',
    freeDraw: true,
    shapes: {
        'wall-of-water': {shape: {maxLength: 30}, height: 10},
        'wall-of-water-ring': {shape: {ring: {maxDiameter: 20, minDiameter: 5, step: 5}}, height: 20}
    },
    options: () => ({
        thickness: 1,
        color: '#3a7bd5',
        behaviors: [difficultTerrain()],
        flags: {cat: {rangedAttacks: 'disadvantage', damageThrough: {fire: 0.5}}},
        draw: {summary: wallSummary('CHRISPREMADES.Macros.Generic.Wall.PreviewInside')}
    })
});
