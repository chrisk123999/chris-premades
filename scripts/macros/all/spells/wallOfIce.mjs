import {distanceUtils, documentUtils, itemUtils, Logging, regionUtils} from '../../../proxy.mjs';
import {wallMacro, wallPanel, wallSummary} from '../../generic/wallSpell.mjs';
async function broken({document: region, macroClass: {identifier, source}, options}) {
    const item = regionUtils.getActivity(region)?.item;
    const frigid = item && itemUtils.getActivityByIdentifier(item, 'wall-of-ice-frigid');
    if (!frigid) return Logging.addMacroWarning(source, identifier, `Wall of Ice skipped frigid air with a missing activity. (region) ${region.uuid} (activity identifier) wall-of-ice-frigid`);
    const scene = region.parent;
    const flat = options?.flat;
    let shapes;
    if (options?.segment) shapes = regionUtils.pathBand({segments: [options.segment]}, distanceUtils.toPixels(scene, 2));
    else if (flat) shapes = [{type: 'rectangle', x: flat.x, y: flat.y, width: flat.size, height: flat.size}];
    else return;
    const [air] = await documentUtils.createEmbeddedDocuments(scene, 'Region', [{
        name: `${item.name}: ${_loc('CHRISPREMADES.Macros.Generic.Wall.FrigidAir')}`,
        color: '#e0f7ff',
        shapes,
        elevation: flat ? {bottom: flat.elevation - 1, top: flat.elevation + 1} : undefined,
        flags: {dnd5e: {...region.flags.dnd5e, activity: frigid.uuid}}
    }], {cat: {pathRegion: true}}) ?? [];
    if (air) await documentUtils.makeDependent(region, [air]);
}
export const wallOfIce = wallMacro({
    name: 'Wall of Ice',
    version: '2.2.2',
    region: [
        {pass: 'panelBroken', macro: broken, priority: 50}
    ]
}, {
    animation: 'wall',
    shapes: {
        'wall-of-ice': {shape: {panels: {count: 10, size: 10, flat: true}}},
        'wall-of-ice-dome': {shape: {ring: {maxDiameter: 20, minDiameter: 5, step: 5, segments: 8}}}
    },
    options: item => ({
        thickness: 1,
        walls: 'clear',
        sectionLength: 10,
        push: true,
        color: '#bfe6ff',
        panels: wallPanel(item.name, {hp: 30, ac: 12, immune: ['cold', 'poison', 'psychic'], vulnerable: ['fire'], img: 'icons/magic/water/barrier-ice-crystal-wall-jagged-blue.webp'}),
        draw: {summary: wallSummary('CHRISPREMADES.Macros.Generic.Wall.PreviewSaves')}
    })
});
