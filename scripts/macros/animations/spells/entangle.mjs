import {animationUtils, regionUtils} from '../../../proxy.mjs';
import {casts, colorOption, getPalette, partOption} from '../generic/spellParts.mjs';
import {playVines} from './spikeGrowth.mjs';
const colorMap = {
    green: 'Green',
    yellow: 'Yellow',
    dark_purple: 'DarkPurple'
};
const circle = 'jb2a.magic_signs.circle.02.conjuration.complete.';
const circleColors = {
    green: 'dark_green',
    yellow: 'dark_yellow',
    dark_purple: 'dark_purple'
};
const palettes = {
    patreon: Object.fromEntries(Object.keys(colorMap).map(color => [color, {cast: casts.patreon[color], loop: 'jb2a.entangle.' + color, circle: circle + circleColors[color]}])),
    free: {
        green: {cast: casts.free.green, loop: 'jb2a.entangle.green', circle: circle + 'dark_yellow'},
        yellow: {cast: casts.free.yellow, loop: 'jb2a.entangle.yellow', circle: circle + 'dark_yellow'}
    }
};
async function play(sourceToken, region, {color = 'green', cast = true, opacity = 0.8} = {}) {
    if (!region) return;
    const files = getPalette(palettes, color);
    if (!files) return;
    /* eslint-disable indent */
    new Sequence()
        .effect()
            .file(files.circle)
            .attachTo(region)
            .size(regionUtils.getArea(region).radius * 1.75)
            .belowTokens()
            .fadeIn(600)
            .rotateIn(180, 600, {ease: 'easeOutCubic'})
            .scaleIn(0, 600, {ease: 'easeOutCubic'})
            .duration(3000)
            .fadeOut(500)
        .play();
    /* eslint-enable indent */
    await playVines(sourceToken, region, {prefix: 'entangle', loop: files.loop, castFile: cast && files.cast, opacity});
}
export const entangle = {
    name: 'CHRISPREMADES.Animations.Entangle.Name',
    sound: 'psfx.1st-level-spells.entangle.vines.v1.001.intro',
    macros: {
        play
    },
    inputs: ['sourceToken', 'region', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    get config() {
        return {
            color: colorOption(colorMap, Object.keys(palettes.free), {auto: false, hint: 'CHRISPREMADES.Animations.Entangle.Color.Hint'}),
            cast: partOption('Cast'),
            opacity: {
                label: 'CHRISPREMADES.Config.Opacity',
                hint: 'CHRISPREMADES.Animations.SpikeGrowth.Opacity.Hint',
                type: 'number',
                default: 0.8
            }
        };
    },
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
