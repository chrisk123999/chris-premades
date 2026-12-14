import {automationUtils, distanceUtils, documentUtils, itemUtils, Logging, regionUtils} from '../../proxy.mjs';
function getRegionCenter(region) {
    const {x, y} = regionUtils.getArea(region);
    return {x: Math.round(x), y: Math.round(y)};
}
/**
 * Name a placed region after its spell and show the spell's move activity until the region is gone.
 * @param {object} region Placed region.
 * @param {object} item Spell that placed it.
 * @param {string} moveIdentifier Identifier of the activity that moves the region.
 * @returns {Promise<void>}
 */
export async function prepareMovableRegion(region, item, moveIdentifier) {
    await documentUtils.update(region, {name: item.name});
    const move = itemUtils.getActivityByIdentifier(item, moveIdentifier);
    if (!move) return Logging.addMacroWarning('chris-premades', 'moveRegion', `Move Region skipped: move activity not found. (item) ${item.uuid} (identifier) ${moveIdentifier}`);
    const unhideEffect = await itemUtils.unhideActivities(item, [move.id], {ids: true, favorite: true});
    if (unhideEffect) await documentUtils.makeDependent(region, [unhideEffect]);
}
export async function syncRegionLights(region) {
    const {x, y} = getRegionCenter(region);
    const updates = region.parent.lights.filter(light => light.flags.dnd5e?.dependentOn === region.uuid && (light.x !== x || light.y !== y)).map(light => ({_id: light.id, x, y}));
    if (updates.length) await documentUtils.updateEmbeddedDocuments(region.parent, 'AmbientLight', updates);
}
function getPlacedRegion(activity, scene) {
    return regionUtils.getPlacedRegions(scene, activity.cachedSpell ?? activity).at(-1);
}
async function use({document, workflow}) {
    const newRegion = workflow.template;
    if (!newRegion) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'moveRegion', configKeys);
    const identifier = documentUtils.getIdentifier(workflow.item);
    const sourceActivity = workflow.item.system.activities.get(config.sourceActivityId);
    if (!sourceActivity) {
        await documentUtils.deleteDocument(newRegion);
        return Logging.addMacroWarning('chris-premades', identifier, 'CHRISPREMADES.Macros.Generic.MoveRegion.NoSourceActivity', {notify: 'warn'});
    }
    const region = getPlacedRegion(sourceActivity, newRegion.parent);
    if (!region) {
        await documentUtils.deleteDocument(newRegion);
        return Logging.addMacroWarning('chris-premades', identifier, 'CHRISPREMADES.Macros.Generic.MoveRegion.NoRegion');
    }
    if (config.maxRange) {
        const oldArea = regionUtils.getArea(region);
        const newArea = regionUtils.getArea(newRegion);
        const distance = distanceUtils.measureDistance(region.parent, [oldArea, newArea]);
        if (!distanceUtils.isWithinRange(region.parent, distance, config.maxRange)) {
            await documentUtils.deleteDocument(newRegion);
            return Logging.addMacroWarning('chris-premades', identifier, 'CHRISPREMADES.Macros.Generic.MoveRegion.TooFar', {notify: true, format: {maxRange: config.maxRange}});
        }
    }
    const {shapes, elevation, levels} = newRegion.toObject();
    const spread = region.flags.cat?.spreadAroundCorners;
    const {x, y} = regionUtils.getArea(newRegion);
    await documentUtils.deleteDocument(newRegion);
    await documentUtils.update(region, spread ? {elevation, levels} : {shapes, elevation, levels});
    if (spread) await regionUtils.spreadAroundCorners(region, {area: {x, y, radius: spread.radius}});
    await syncRegionLights(region);
}
/**
 * Moves the region an earlier activity placed to the area this activity places, then deletes the new area. A cast
 * activity as the source moves the region its spell placed. Lights made dependent on the region follow it to its new
 * center, and a region spread around corners spreads again from there. When no placed region is found or the move is
 * out of range, the new area is deleted and nothing moves.
 */
export const moveRegion = {
    rules: 'all',
    version: '2.2.0',
    category: 'movement',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        sourceActivityId: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MoveRegion.SourceActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MoveRegion.SourceActivity.Hint'
        },
        maxRange: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MoveRegion.MaxRange.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MoveRegion.MaxRange.Hint'
        }
    }
};
const configKeys = Object.keys(moveRegion.genericConfig);
