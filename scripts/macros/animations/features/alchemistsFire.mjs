import {animationUtils} from '../../../proxy.mjs';
import {persistName} from '../generic/spellParts.mjs';
async function play(sourceToken, targetToken, {saved} = {}) {
    if (!animationUtils.jb2aCheck() || !targetToken) return;
    const sequence = new Sequence();
    /* eslint-disable indent */
    if (sourceToken) {
        sequence
            .effect()
                .file('jb2a.throwable.throw.flask.01.orange')
                .atLocation(sourceToken)
                .stretchTo(targetToken)
                .waitUntilFinished(-200);
    }
    await sequence
        .effect()
            .file(animationUtils.aseCheck() ? 'animated-spell-effects-cartoon.fire.explosion.08' : 'jb2a.explosion.01.orange')
            .atLocation(targetToken, {offset: {x: 0.1}, gridUnits: true})
            .size(2.75, {gridUnits: true})
            .opacity(saved ? 0.6 : 0.95)
            .zIndex(3)
        .play();
    /* eslint-enable indent */
}
async function create(effect, targetToken) {
    if (!animationUtils.jb2aCheck()) return;
    /* eslint-disable indent */
    await new Sequence()
        .effect()
            .name(persistName('alchemistsFire', effect))
            .file('jb2a.flames.01.orange')
            .attachTo(targetToken)
            .size(1.5, {gridUnits: true})
            .fadeIn(500)
            .fadeOut(500)
            .persist()
            .tieToDocuments(effect)
        .play();
    /* eslint-enable indent */
}
export const alchemistsFire = {
    name: 'CHRISPREMADES.Animations.AlchemistsFire',
    sound: 'psfx.impacts.fire.001',
    macros: {
        play,
        create
    },
    inputs: ['sourceToken', 'targetToken', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'item',
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
