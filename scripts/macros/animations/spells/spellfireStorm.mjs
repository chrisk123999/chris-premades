import {animationUtils, regionUtils} from '../../../proxy.mjs';
import {addCast, casts, getPalette, partOption} from '../generic/spellParts.mjs';
import {addFill} from '../generic/wallParts.mjs';
async function play(sourceToken, region, {cast = true} = {}) {
    if (!region) return;
    const area = regionUtils.getArea(region);
    const center = {x: area.x, y: area.y};
    const sequence = new Sequence();
    if (cast && sourceToken) addCast(sequence, sourceToken, center, {file: getPalette(casts, 'yellow'), wait: -750});
    /* eslint-disable indent */
    sequence
        .effect()
            .file(animationUtils.pickFile('jb2a.fireball.explosion.yellow', 'jb2a.fireball.explosion.orange'))
            .atLocation(center)
            .size(area.radius * 2.4)
            .zIndex(2)
            .waitUntilFinished(-1500);
    /* eslint-enable indent */
    addFill(sequence, region, animationUtils.pickFile('jb2a.fireball.loop_no_debris.yellow', 'jb2a.fireball.loop_no_debris.orange'), {prefix: 'spellfireStorm', opacity: 0.55, fadeIn: 1500});
    addFill(sequence, region, 'jb2a.fire_ring.900px.yellow', {prefix: 'spellfireStormRing', opacity: 0.9, fadeIn: 1500, zIndex: 1});
    await sequence.play();
}
export const spellfireStorm = {
    name: 'CHRISPREMADES.Animations.SpellfireStorm',
    macros: {
        play
    },
    inputs: ['sourceToken', 'region', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    config: {
        cast: partOption('Cast')
    },
    get credits() { return [animationUtils.getCredits('tyler')]; }
};
