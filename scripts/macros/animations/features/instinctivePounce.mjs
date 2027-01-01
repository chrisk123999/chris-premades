import {animationUtils} from '../../../proxy.mjs';
function getPuff() {
    return animationUtils.pickFile('animated-spell-effects-cartoon.air.portal', 'jb2a.smoke.puff.ring.01.white');
}
export function leapSequence(token, from, to) {
    /* eslint-disable indent */
    return new Sequence()
        .animation()
            .on(token)
            .opacity(0)
            .waitUntilFinished(-100)
        .effect()
            .file(getPuff())
            .atLocation(from)
            .scaleToObject(1.75)
            .belowTokens()
        .effect()
            .copySprite(token)
            .atLocation(from)
            .opacity(1)
            .duration(1000)
            .anchor({x: 0.5, y: 1})
            .loopProperty('sprite', 'position.y', {values: [50, 0, 50], duration: 500})
            .moveTowards(to, {rotate: false})
            .zIndex(2)
        .effect()
            .copySprite(token)
            .atLocation(from)
            .opacity(0.5)
            .scale(0.9)
            .belowTokens()
            .duration(1000)
            .anchor({x: 0.5, y: 0.5})
            .filter('ColorMatrix', {brightness: -1})
            .filter('Blur', {blurX: 5, blurY: 10})
            .moveTowards(to, {rotate: false})
            .zIndex(2)
            .waitUntilFinished(-100);
    /* eslint-enable indent */
}
function landing(token, at) {
    return new Sequence().effect().file(getPuff()).atLocation(at).scaleToObject(1.75 * token.width).belowTokens();
}
async function pounce(token, positions) {
    positions = positions.map(i => ({x: i.x + token.object.w / 2, y: i.y + token.object.h / 2}));
    let from = token;
    for (let e = 0; e < positions.length; e++) {
        const last = e === positions.length - 1;
        await leapSequence(token, from, positions[e]).animation().on(token).teleportTo(positions[e]).snapToGrid().opacity(1).playIf(last).addSequence(landing(token, positions[e])).play();
        from = positions[e];
    }
}
async function leapPre(token, {destination} = {}) {
    if (!destination) return;
    const to = {x: destination.x + token.object.w / 2, y: destination.y + token.object.h / 2};
    await leapSequence(token, token, to).play();
}
async function leapPost(token) {
    await landing(token, token).animation().on(token).opacity(1).play();
}
export const instinctivePounce = {
    name: 'CHRISPREMADES.Animations.Pounce',
    macros: {
        move: pounce
    },
    inputs: ['token', 'positions'],
    requirements: ['JB2A_DnD5e'],
    category: 'classFeature',
    get credits() {
        return [animationUtils.getCredits('eskie')];
    }
};
export const leap = {
    name: 'CHRISPREMADES.Animations.Leap',
    macros: {
        preAnimation: leapPre,
        postAnimation: leapPost
    },
    inputs: ['token', 'options', 'teleport'],
    requirements: ['animated-spell-effects-cartoon'],
    category: 'generic',
    get credits() {
        return [animationUtils.getCredits('eskie')];
    }
};
