import {animationUtils, regionUtils} from '../../../proxy.mjs';
import {addCast, casts, getPalette, partOption} from '../generic/spellParts.mjs';
import {addFill, moveFill} from '../generic/wallParts.mjs';
function addCloud(sequence, region, {fadeIn}) {
    addFill(sequence, region, animationUtils.pickFile('jb2a.darkness.black', 'jb2a.fog_cloud.01.white'), {prefix: 'doomtide', opacity: 0.85, belowTokens: false, fadeIn, zIndex: 1});
}
async function play(sourceToken, region, {cast = true} = {}) {
    if (!region) return;
    const area = regionUtils.getArea(region);
    const center = {x: area.x, y: area.y};
    const sequence = new Sequence();
    if (cast && sourceToken) addCast(sequence, sourceToken, center, {file: getPalette(casts, 'dark_purple'), wait: -750});
    /* eslint-disable indent */
    sequence
        .effect()
            .file('jb2a.extras.tmfx.outflow.circle.01')
            .atLocation(center)
            .size(area.radius * 1.5)
            .randomRotation()
            .fadeIn(250)
            .fadeOut(750, {ease: 'easeOutCubic'})
            .duration(2100)
            .opacity(0.2)
            .belowTokens()
        .effect()
            .file(animationUtils.pickFile('jb2a.particles.outward.purple.01.03', 'jb2a.particles.outward.greenyellow.01'))
            .atLocation(center)
            .size(area.radius * 2)
            .fadeOut(1000)
            .duration(3000)
            .zIndex(2);
    /* eslint-enable indent */
    addCloud(sequence, region, {fadeIn: 3000});
    await sequence.play();
}
async function move(region) {
    if (await moveFill(region, 'doomtide')) return;
    const sequence = new Sequence();
    addCloud(sequence, region, {fadeIn: 500});
    await sequence.play();
}
export const doomtide = {
    name: 'CHRISPREMADES.Animations.Doomtide',
    macros: {
        play,
        move
    },
    inputs: ['sourceToken', 'region', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    config: {
        cast: partOption('Cast')
    },
    get credits() { return [animationUtils.getCredits('tyler')]; }
};
