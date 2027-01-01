import {animationUtils, distanceUtils, regionUtils} from '../../../proxy.mjs';
import {addCast, casts, getPalette, partOption, persistName} from './spellParts.mjs';
/**
 * Stretch a looping wall asset along every segment of a wall, persisting until the region is deleted.
 * @param {Sequence} sequence Sequence to add to.
 * @param {object} region Wall region the effects are tied to.
 * @param {object} path Drawn wall path.
 * @param {string} file Asset stretched along each segment.
 * @param {object} [options]
 * @param {string} options.prefix Persist name prefix.
 * @param {number} [options.scale] Height of the strip as a multiple of its natural height.
 * @param {boolean} [options.belowTokens] Draw under tokens.
 * @param {number} [options.opacity] Effect opacity.
 * @param {string} [options.tint] Hex color to tint the strip.
 */
export function addStrips(sequence, region, path, file, {prefix, scale = 1, belowTokens = false, opacity = 1, tint}) {
    const grid = region.parent.grid.size;
    regionUtils.pathSegments(path).forEach(([start, end]) => {
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        if (!length) return;
        const overlap = Math.min(grid * 0.1, length / 4);
        const ux = (end.x - start.x) / length;
        const uy = (end.y - start.y) / length;
        /* eslint-disable indent */
        const effect = sequence
            .effect()
                .name(persistName(prefix, region))
                .file(file)
                .atLocation({x: start.x - ux * overlap, y: start.y - uy * overlap})
                .stretchTo({x: end.x + ux * overlap, y: end.y + uy * overlap}, {onlyX: true})
                .scale({x: 1, y: scale})
                .opacity(opacity)
                .belowTokens(belowTokens)
                .fadeIn(500)
                .fadeOut(1000)
                .persist()
                .tieToDocuments(region);
        /* eslint-enable indent */
        if (tint) effect.tint(tint);
    });
}
/**
 * Line both sides of every segment of a wall with a looping asset that shows half a wall, its base on the image's left edge. Persists until the region is deleted.
 * @param {Sequence} sequence Sequence to add to.
 * @param {object} region Wall region the effects are tied to.
 * @param {object} path Drawn wall path.
 * @param {string} file Asset placed on each side.
 * @param {string} prefix Persist name prefix.
 */
export function addSpikes(sequence, region, path, file, prefix) {
    const grid = region.parent.grid.size;
    regionUtils.splitSegments(regionUtils.pathSegments(path), distanceUtils.toPixels(region.parent, 10)).forEach(([start, end]) => {
        const delta = {x: end.x - start.x, y: end.y - start.y};
        const length = Math.hypot(delta.x, delta.y);
        if (!length) return;
        const point = {x: (start.x + end.x) / 2, y: (start.y + end.y) / 2};
        for (const side of [1, -1]) {
            /* eslint-disable indent */
            sequence
                .effect()
                    .name(persistName(prefix, region))
                    .file(file)
                    .atLocation(point)
                    .rotateTowards({x: point.x + delta.y * side, y: point.y - delta.x * side})
                    .anchor({x: 0, y: 0.5})
                    .size({width: grid * 0.9, height: length * 1.9})
                    .fadeIn(500)
                    .fadeOut(1000)
                    .persist()
                    .tieToDocuments(region);
            /* eslint-enable indent */
        }
    });
}
/**
 * Fill a region with a looping asset, masked to the region's shape and persisting until it is deleted.
 * @param {Sequence} sequence Sequence to add to.
 * @param {object} region Region to fill.
 * @param {string} file Asset to fill with.
 * @param {object} [options]
 * @param {string} options.prefix Persist name prefix.
 * @param {number} [options.opacity] Effect opacity.
 * @param {boolean} [options.belowTokens] Draw under tokens.
 * @param {number} [options.fadeIn] Fade-in time in milliseconds.
 * @param {number} [options.zIndex] Draw order among effects.
 * @param {string} [options.tint] Hex color to tint the fill.
 * @param {{x: number, y: number}} [options.scale] Size as a multiple of the region's bounds, for assets with empty margins.
 */
export function addFill(sequence, region, file, {prefix, opacity = 1, belowTokens = true, fadeIn = 1000, zIndex = 0, tint, scale = {x: 1, y: 1}}) {
    const {x, y, width, height} = regionUtils.getUncutBounds(region);
    /* eslint-disable indent */
    const effect = sequence
        .effect()
            .name(persistName(prefix, region))
            .file(file)
            .atLocation({x: x + width / 2, y: y + height / 2})
            .size({width: width * scale.x, height: height * scale.y})
            .mask(region)
            .opacity(opacity)
            .belowTokens(belowTokens)
            .zIndex(zIndex)
            .fadeIn(fadeIn)
            .fadeOut(1000)
            .persist()
            .tieToDocuments(region);
    /* eslint-enable indent */
    if (tint) effect.tint(tint);
}
/**
 * Move a region's persisted fill to the region's current bounds.
 * @param {object} region Region the fill is tied to.
 * @param {string} prefix Name prefix the fill was added with.
 * @returns {Promise<boolean>} False when the region has no fill to move.
 */
export async function moveFill(region, prefix) {
    const [effect] = Sequencer.EffectManager.getEffects({name: persistName(prefix, region)});
    if (!effect) return false;
    const {x, y, width, height} = regionUtils.getUncutBounds(region);
    await effect.update({source: {...effect.data.source, x: x + width / 2, y: y + height / 2}, size: {...effect.data.size, width, height}});
    return true;
}
/**
 * Repeat a looping square asset at even spacing along a wall's whole path
 * @param {Sequence} sequence Sequence to add to.
 * @param {object} region Wall region the effects are tied to.
 * @param {object} path Drawn wall path.
 * @param {string} file Asset repeated along the path.
 * @param {string} prefix Persist name prefix.
 */
export function addTiles(sequence, region, path, file, prefix) {
    const tile = region.parent.grid.size * 1.5;
    const spacing = tile * 0.4;
    const points = [];
    let travelled = 0;
    let next = 0;
    for (const [start, end] of regionUtils.pathSegments(path)) {
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        for (; next <= travelled + length; next += spacing) {
            const fraction = length ? (next - travelled) / length : 0;
            points.push({x: start.x + (end.x - start.x) * fraction, y: start.y + (end.y - start.y) * fraction});
        }
        travelled += length;
    }
    points.forEach(point => {
        /* eslint-disable indent */
        sequence
            .effect()
                .name(persistName(prefix, region))
                .file(file)
                .atLocation(point)
                .size(tile)
                .randomRotation()
                .mask(region)
                .belowTokens()
                .fadeIn(500)
                .fadeOut(1000)
                .persist()
                .tieToDocuments(region);
        /* eslint-enable indent */
    });
}
/**
 * Pie slices that cover the remaining parts of a broken ring, for masking its dome.
 * @param {{x: number, y: number}} ring Ring center in canvas pixels.
 * @param {object[][]} segments Remaining segments of the ring, in order.
 * @returns {object[][]} Polygon points relative to the center.
 */
function ringSlices(ring, segments) {
    const joined = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 1;
    const arcs = [];
    for (const [start, end] of segments) {
        const arc = arcs.at(-1);
        if (arc && joined(arc.at(-1), start)) arc.push(end);
        else arcs.push([start, end]);
    }
    if (arcs.length > 1 && joined(arcs.at(-1).at(-1), arcs[0][0])) arcs[0].unshift(...arcs.pop().slice(0, -1));
    return arcs.map(arc => [{x: 0, y: 0}, ...arc.map(point => ({x: (point.x - ring.x) * 1.5, y: (point.y - ring.y) * 1.5}))]);
}
/**
 * Place a looping dome or globe asset over a ring wall, persisting until the region is deleted.
 * @param {Sequence} sequence Sequence to add to.
 * @param {object} region Wall region the effect is tied to.
 * @param {{x: number, y: number, radius: number}} ring Ring center and radius in canvas pixels.
 * @param {string} file Asset to place.
 * @param {object} [options]
 * @param {string} options.prefix Persist name prefix.
 * @param {number} [options.scale] Size as a multiple of the ring diameter.
 * @param {number} [options.opacity] Effect opacity.
 * @param {object[][]} [options.segments] Remaining segments of a broken ring. The dome is only drawn over these.
 */
export function addDome(sequence, region, ring, file, {prefix, scale = 1.1, opacity = 1, segments}) {
    const slices = segments ? ringSlices(ring, segments) : [undefined];
    slices.forEach(slice => {
        /* eslint-disable indent */
        const effect = sequence
            .effect()
                .name(persistName(prefix, region))
                .file(file)
                .atLocation({x: ring.x, y: ring.y})
                .size(ring.radius * 2 * scale)
                .opacity(opacity)
                .fadeIn(500)
                .fadeOut(1000)
                .persist()
                .tieToDocuments(region);
        /* eslint-enable indent */
        if (slice) effect.shape('polygon', {points: slice, isMask: true});
    });
}
/**
 * Play a one-shot asset along each segment of a wall, staggered from start to end.
 * @param {Sequence} sequence Sequence to add to.
 * @param {object} region Wall region, for the grid size.
 * @param {object} path Drawn wall path.
 * @param {string} file Asset played at each step.
 * @param {object} [options]
 * @param {number} [options.size] Effect size in grid units.
 * @param {number} [options.step] Delay between steps in milliseconds.
 */
export function addBurst(sequence, region, path, file, {size = 2, step = 40} = {}) {
    const grid = region.parent.grid.size;
    regionUtils.pathSegments(path).forEach(([start, end]) => {
        const steps = Math.max(1, Math.round(Math.hypot(end.x - start.x, end.y - start.y) / grid));
        for (let index = 0; index <= steps; index++) {
            /* eslint-disable indent */
            sequence
                .effect()
                    .file(file)
                    .atLocation({x: start.x + (end.x - start.x) * index / steps, y: start.y + (end.y - start.y) * index / steps})
                    .size(size, {gridUnits: true})
                    .delay(index * step)
                    .randomRotation()
                    .zIndex(1);
            /* eslint-enable indent */
        }
    });
}
/**
 * Where a wall's cast animation points: the ring center, the first point of the path or the center of the first flat panel.
 * @param {object} path Drawn wall path.
 * @returns {{x: number, y: number}|undefined}
 */
export function castPoint(path) {
    if (path.ring) return {x: path.ring.x, y: path.ring.y};
    const segment = regionUtils.pathSegments(path)[0];
    if (segment) return segment[0];
    const flat = path.flats?.[0];
    return flat ? {x: flat.x + flat.width / 2, y: flat.y + flat.height / 2} : undefined;
}
/** Asset sets for each wall style, keyed by the style option. */
const wallStyles = {
    wallOfSand: {
        castColor: 'orange',
        fills: ['jb2a.sleet_storm.01.yellow', 'jb2a.sleet_storm.yellow'],
        freeStrips: ['jb2a.wind_wall.300x100', 'jb2a.wind_wall.200x100', 'jb2a.wind_wall.100x100'],
        freeTint: '#d6b47a',
        fillOptions: {opacity: 0.9, belowTokens: false},
        stripOptions: {scale: 12, opacity: 0.9}
    },
    wallOfWater: {
        castColor: 'blue',
        strips: ['jb2a.energy_wall.01.25x05ft.01.loop.blue', 'jb2a.wall_of_force.horizontal.blue', 'jb2a.wall_of_force.horizontal.grey'],
        domes: ['jb2a.energy_wall.01.circle.500x500.01.loop.blue', 'jb2a.wall_of_force.sphere.grey'],
        stripOptions: {scale: 0.8}
    },
    wallOfSnow: {
        castColor: 'grey',
        spikes: ['jb2a.ice_spikes.wall.loop.white', 'jb2a.ice_spikes.wall.loop.blue'],
        domes: ['jb2a.ice_spikes.radial.loop.white'],
        domeScale: 1.7
    },
    wallOfDeath: {
        castColor: 'dark_purple',
        strips: ['jb2a.energy_wall.01.25x05ft.01.loop.purple', 'jb2a.wall_of_force.horizontal.purple', 'jb2a.wall_of_force.horizontal.grey'],
        domes: ['jb2a.energy_wall.01.circle.500x500.01.loop.purple', 'jb2a.wall_of_force.sphere.grey'],
        stripOptions: {scale: 0.8}
    },
    wallOfForce: {
        castColor: 'blue',
        strips: ['jb2a.wall_of_force.horizontal.blue', 'jb2a.wall_of_force.horizontal.grey'],
        domes: ['jb2a.wall_of_force.sphere.blue', 'jb2a.wall_of_force.sphere.grey'],
        stripOptions: {scale: 0.5, opacity: 0.6}
    },
    wallOfLight: {
        castColor: 'yellow',
        strips: ['jb2a.wall_of_force.horizontal.yellow', 'jb2a.energy_wall.01.25x05ft.01.loop.orange'],
        stripOptions: {scale: 1.5}
    },
    wallOfStone: {
        castColor: 'grey',
        bursts: ['jb2a.falling_rocks.top.2x1.grey'],
        strips: ['jb2a.falling_rocks.endframe.top.2x1.grey'],
        stripOptions: {scale: 0.3},
        flatScale: {x: 1.7, y: 2.5}
    },
    wallOfIce: {
        castColor: 'blue',
        spikes: ['jb2a.ice_spikes.wall.loop.blue', 'jb2a.ice_spikes.wall.loop.white'],
        domes: ['jb2a.ice_spikes.radial.loop.blue', 'jb2a.ice_spikes.radial.loop.white'],
        domeScale: 1.7,
        flats: ['jb2a.ice_spikes.radial.loop.blue', 'jb2a.ice_spikes.radial.loop.white'],
        flatScale: {x: 2, y: 2}
    },
    wallOfThorns: {
        castColor: 'green',
        tiles: ['jb2a.entangle.02.loop.02.green', 'jb2a.entangle.green']
    },
    wallOfGloom: {
        castColor: 'dark_purple',
        strips: ['jb2a.wall_of_force.horizontal.grey'],
        fills: ['jb2a.sleet_storm.01.grey', 'jb2a.sleet_storm.grey'],
        freeFills: ['jb2a.fog_cloud.01.white'],
        freeTint: '#3a3a4a',
        stripOptions: {scale: 1.2},
        fillOptions: {opacity: 0.7, belowTokens: false}
    },
    windWall: {
        castColor: 'grey',
        strips: ['jb2a.wind_wall.300x100', 'jb2a.wind_wall.200x100', 'jb2a.wind_wall.100x100'],
        stripOptions: {scale: 0.6, opacity: 0.85}
    }
};
function addWall(sequence, region, path, flats, {strips = [], freeStrips = [], spikes = [], domes = [], fills = [], freeFills = [], freeTint, tiles = [], stripOptions = {}, fillOptions = {}, flats: flatFiles = [], flatScale, domeScale}) {
    const prefix = 'wall';
    const dome = path.ring && animationUtils.pickFile(...domes);
    const patreonFill = animationUtils.pickFile(...fills);
    const fill = patreonFill ?? animationUtils.pickFile(...freeFills);
    const patreonStrip = animationUtils.pickFile(...strips);
    const strip = patreonStrip ?? (patreonFill ? undefined : animationUtils.pickFile(...freeStrips));
    const spike = animationUtils.pickFile(...spikes);
    const tile = animationUtils.pickFile(...tiles);
    const fillTint = patreonFill ? undefined : freeTint;
    const stripTint = patreonStrip ? undefined : freeTint;
    if (dome) addDome(sequence, region, path.ring, dome, {prefix, scale: domeScale, segments: path.segments});
    else if (strip) addStrips(sequence, region, path, strip, {prefix, ...stripOptions, tint: stripTint});
    else if (spike) addSpikes(sequence, region, path, spike, prefix);
    if (tile) addTiles(sequence, region, path, tile, prefix);
    if (fill) addFill(sequence, region, fill, {prefix, ...fillOptions, tint: fillTint});
    const flatFile = animationUtils.pickFile(...flatFiles) ?? fill ?? strip ?? tile;
    if (flatFile) flats.forEach(flat => addFill(sequence, flat, flatFile, {prefix, opacity: 0.6, belowTokens: false, tint: fill ? fillTint : stripTint, scale: flatScale}));
}
async function play(sourceToken, region, {style = 'wallOfForce', cast = true, path, flats = []} = {}) {
    if (!region || !path) return;
    const parts = wallStyles[style] ?? wallStyles.wallOfForce;
    const sequence = new Sequence();
    const point = castPoint(path);
    if (cast && sourceToken && point) addCast(sequence, sourceToken, point, {file: getPalette(casts, parts.castColor), wait: -750});
    const burst = animationUtils.pickFile(...(parts.bursts ?? []));
    if (burst) addBurst(sequence, region, path, burst);
    addWall(sequence, region, path, flats, parts);
    await sequence.play();
}
async function reshape(region, {style = 'wallOfForce', path} = {}) {
    await Sequencer.EffectManager.endEffects({name: persistName('wall', region)});
    const sequence = new Sequence();
    addWall(sequence, region, path, [], wallStyles[style] ?? wallStyles.wallOfForce);
    await sequence.play();
}
/** Wall spell animation */
export const wall = {
    name: 'CHRISPREMADES.Animations.Wall',
    macros: {play, reshape},
    inputs: ['sourceToken', 'region', 'options'],
    manual: ['cast', 'wallStrip', 'fill'],
    requirements: ['JB2A_DnD5e'],
    category: 'generic',
    config: {
        style: {
            default: 'wallOfForce',
            type: 'select',
            label: 'CHRISPREMADES.Animations.SpellParts.Style',
            options: Object.fromEntries(Object.keys(wallStyles).map(style => [style, {label: 'CHRISPREMADES.Animations.' + style.capitalize()}]))
        },
        cast: partOption('Cast')
    },
    get credits() { return [animationUtils.getCredits('tyler')]; }
};
