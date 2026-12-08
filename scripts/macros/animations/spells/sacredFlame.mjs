import {animationUtils} from '../../../proxy.mjs';
import {addCast, addShake, addSound, casts, colorOption, getPalette, partOption} from '../generic/spellParts.mjs';
const colorMap = {
    yellow: 'Yellow',
    blue: 'Blue',
    green: 'Green',
    purple: 'Purple',
    white: 'White'
};
const bursts = {
    yellow: 'yellowwhite',
    blue: 'blueyellow',
    green: 'greenyellow',
    purple: 'purplepink',
    white: 'yellowwhite'
};
const castColors = {
    purple: 'dark_purple',
    white: 'grey'
};
const palettes = {
    patreon: Object.fromEntries(Object.keys(colorMap).map(color => [color, {
        cast: casts.patreon[castColors[color] ?? color],
        flame: 'jb2a.sacred_flame.target.' + color,
        burst: 'jb2a.divine_smite.target.' + bursts[color]
    }])),
    free: {
        yellow: {cast: casts.free.yellow, flame: 'jb2a.sacred_flame.target.yellow', burst: 'jb2a.divine_smite.target.blueyellow'}
    }
};
async function play(sourceToken, targetToken, {color = 'yellow', cast = true, shake = true, saved, impactSound, soundVolume} = {}) {
    const files = getPalette(palettes, color);
    if (!files || !targetToken) return;
    const sequence = new Sequence();
    if (cast && sourceToken) addCast(sequence, sourceToken, targetToken, {file: files.cast, side: true, wait: -750});
    /* eslint-disable indent */
    sequence
        .effect()
            .file(files.flame)
            .atLocation(targetToken)
            .scaleToObject(2.5)
            .fadeIn(250)
            .opacity(saved ? 0.6 : 1)
            .zIndex(1)
        .effect()
            .file(files.burst)
            .atLocation(targetToken)
            .scaleToObject(1.5)
            .delay(600)
            .randomRotation()
            .zIndex(2)
            .playIf(saved === false);
    /* eslint-enable indent */
    addSound(sequence, impactSound, {volume: soundVolume});
    if (shake) addShake(sequence, targetToken, {playIf: saved === false});
    await sequence.play();
}
export const sacredFlame = {
    name: 'CHRISPREMADES.Animations.SacredFlame.Name',
    sound: 'psfx.cantrips.sacred-flame.v1.001.caster',
    impactSound: 'psfx.cantrips.sacred-flame.v1.001.target',
    macros: {
        play
    },
    inputs: ['sourceToken', 'targetToken', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    get config() {
        return {
            color: colorOption(colorMap, Object.keys(palettes.free), {auto: false, hint: 'CHRISPREMADES.Animations.SacredFlame.Color.Hint'}),
            cast: partOption('Cast'),
            shake: partOption('Shake')
        };
    },
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
