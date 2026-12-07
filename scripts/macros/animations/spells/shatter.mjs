import {getAreaGeometry} from '../generic/castArea.mjs';
import {addCast, addShake, casts, colorOption, getPalette, partOption} from '../generic/spellParts.mjs';
const colorMap = {
    blue: 'Blue',
    green: 'Green',
    orange: 'Orange',
    purple: 'Purple',
    red: 'Red',
    dark_red: 'DarkRed'
};
const castColors = {
    purple: 'dark_purple',
    dark_red: 'red'
};
const palettes = {
    patreon: Object.fromEntries(Object.keys(colorMap).map(color => [color, {cast: casts.patreon[castColors[color] ?? color], burst: 'jb2a.shatter.' + color}])),
    free: {
        blue: {cast: casts.free.blue, burst: 'jb2a.shatter.blue'}
    }
};
async function play(sourceToken, region, {color = 'blue', cast = true, shake = true, targets = [], radius} = {}) {
    const files = getPalette(palettes, color);
    if (!files || !sourceToken) return;
    const geometry = getAreaGeometry(sourceToken, region, {radius});
    const sequence = new Sequence();
    if (cast) addCast(sequence, sourceToken, geometry.center, {file: files.cast, wait: -750});
    /* eslint-disable indent */
    sequence
        .effect()
            .file(files.burst)
            .atLocation(geometry.center)
            .size(geometry.size * 1.25)
            .zIndex(1);
    /* eslint-enable indent */
    if (shake) targets.forEach(target => addShake(sequence, target.token, {playIf: target.saved === false}));
    await sequence.play();
}
export const shatter = {
    name: 'CHRISPREMADES.Animations.Shatter.Name',
    sound: 'psfx.cantrips.thunderclap.v1',
    macros: {
        play
    },
    inputs: ['sourceToken', 'region', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    get config() {
        return {
            color: colorOption(colorMap, Object.keys(palettes.free), {auto: false, hint: 'CHRISPREMADES.Animations.Shatter.Color.Hint'}),
            cast: partOption('Cast'),
            shake: partOption('Shake')
        };
    }
};
