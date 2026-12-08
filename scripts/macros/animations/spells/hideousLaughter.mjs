import {animationUtils} from '../../../proxy.mjs';
import {addCast, casts, getPalette, partOption, persistName} from '../generic/spellParts.mjs';
const palettes = {
    patreon: {
        yellow: {cast: casts.patreon.yellow, stars: 'jb2a.twinkling_stars.points07.white', impact: 'jb2a.impact.002.yellow', dizzy: 'jb2a.dizzy_stars.200px.yellow'}
    },
    free: {
        yellow: {cast: casts.free.yellow, stars: 'jb2a.twinkling_stars.points07.white', impact: 'jb2a.impact.002.blue', dizzy: 'jb2a.dizzy_stars.200px.blueorange'}
    }
};
async function create(effect, targetToken, {cast = true, wobble = true} = {}, {sourceToken} = {}) {
    const files = getPalette(palettes, 'yellow');
    if (!files) return;
    const name = persistName('hideousLaughter', effect);
    const sequence = new Sequence();
    if (cast && sourceToken) addCast(sequence, sourceToken, targetToken, {file: files.cast, side: true});
    /* eslint-disable indent */
    sequence
        .effect()
            .file(files.stars)
            .attachTo(targetToken, {bindAlpha: false, bindRotation: false})
            .scaleToObject(1.55)
            .zIndex(1)
        .effect()
            .file(files.impact)
            .attachTo(targetToken, {bindAlpha: false})
            .scaleToObject(1.75)
            .delay(750)
        .effect()
            .copySprite(targetToken)
            .atLocation(targetToken)
            .scaleToObject(0.9)
            .duration(1000)
            .opacity(0.75)
            .filter('ColorMatrix', {brightness: 0, saturate: -1})
            .filter('Blur', {blurX: 10, blurY: 10})
            .belowTokens()
        .effect()
            .name(name)
            .file(files.dizzy)
            .attachTo(targetToken, {offset: {y: -0.4}, gridUnits: true, bindAlpha: false, bindRotation: false})
            .scaleToObject(0.75)
            .delay(750)
            .scaleIn(0, 500, {ease: 'easeOutCubic'})
            .fadeOut(500)
            .zIndex(2)
            .persist()
            .tieToDocuments(effect);
    if (wobble && sequence.motion) {
        sequence
            .motion()
                .on(targetToken)
                .moveBy({y: -targetToken.parent.grid.size / 4}, {duration: 750, ease: 'easeOutCubic', returnDuration: 250, easeOut: 'easeOutCubic'})
            .motion()
                .name(name)
                .on(targetToken)
                .delay(900)
                .oscillate({period: 500, waveform: 'sine', x: {amplitude: targetToken.parent.grid.size / 10}, rotation: {amplitude: 35}})
                .persist()
                .tieToDocuments(effect);
    }
    /* eslint-enable indent */
    await sequence.play();
}
async function remove(effect, targetToken) {
    const filter = {name: persistName('hideousLaughter', effect), object: targetToken};
    await Sequencer.EffectManager.endEffects(filter);
    await Sequencer.MotionManager?.endMotions(filter);
}
export const hideousLaughter = {
    name: 'CHRISPREMADES.Animations.HideousLaughter.Name',
    sound: 'psfx.casting.generic.002.001',
    macros: {
        create,
        delete: remove
    },
    inputs: ['sourceToken', 'targetToken', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    get config() {
        return {
            cast: partOption('Cast'),
            wobble: partOption('Shake', {hint: 'CHRISPREMADES.Animations.HideousLaughter.Wobble.Hint'})
        };
    },
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
