import {animationUtils} from '../../../proxy.mjs';
import {addShake, getPalette, partOption} from '../generic/spellParts.mjs';
const palettes = {
    patreon: {
        purple: {wave: 'jb2a.soundwave.02.purple', impact: 'jb2a.impact.004.dark_purple', face: 'jb2a.icon.skull.purple'}
    },
    free: {
        purple: {wave: 'jb2a.soundwave.02.blue', impact: 'jb2a.impact.004.blue', face: 'jb2a.icon.skull.purple'}
    }
};
const faces = [
    {offset: {x: 0.3, y: 0.1}, rotation: 15, delay: 250},
    {offset: {x: -0.35, y: -0.1}, rotation: -25, delay: 350},
    {offset: {x: 0.15, y: -0.35}, rotation: 15, delay: 450}
];
async function play(sourceToken, targetToken, {shake = true, saved} = {}) {
    const files = getPalette(palettes, 'purple');
    if (!files || !targetToken) return;
    const sequence = new Sequence();
    /* eslint-disable indent */
    if (sourceToken) {
        sequence
            .effect()
                .file(files.wave)
                .atLocation(sourceToken)
                .scaleToObject(1.5)
                .startTime(2000)
                .belowTokens();
    }
    sequence
        .effect()
            .file(files.impact)
            .attachTo(targetToken)
            .scaleToObject(1.25)
            .delay(250)
            .opacity(saved ? 0.6 : 1)
            .zIndex(0);
    faces.forEach(face => {
        sequence
            .effect()
                .file(files.face)
                .attachTo(targetToken, {offset: face.offset, gridUnits: true, bindRotation: false})
                .scaleToObject(0.5)
                .spriteRotation(face.rotation)
                .delay(face.delay)
                .scaleIn(0, 300, {ease: 'easeOutCubic'})
                .duration(1500)
                .fadeOut(400)
                .zIndex(1)
                .playIf(!saved);
    });
    /* eslint-enable indent */
    if (shake) addShake(sequence, targetToken, {playIf: !saved});
    await sequence.play();
}
export const viciousMockery = {
    name: 'CHRISPREMADES.Animations.ViciousMockery',
    sound: 'psfx.casting.generic.002.001',
    macros: {
        play
    },
    inputs: ['sourceToken', 'targetToken', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    get config() {
        return {
            shake: partOption('Shake')
        };
    },
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
