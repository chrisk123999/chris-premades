import {animationUtils, tokenUtils} from '../../../proxy.mjs';
const randOffset = () => (Math.random() - 0.5) * 0.6;
async function eyes(sourceToken, targetTokens) {
    const distances = new Map();
    const getDistance = (a, b) => {
        const key = a.id > b.id ? `${b.id}:${a.id}` : `${a.id}:${b.id}`;
        if (!distances.has(key)) distances.set(key, tokenUtils.getDistance(a, b));
        return distances.get(key);
    };
    const targets = new Set(targetTokens.filter(t => t.id !== sourceToken.id));
    const targetOrder = [sourceToken];
    const targetOffsetX = [0];
    const targetOffsetY = [0];
    while (targets.size > 0) {
        const previous = targetOrder.at(-1);
        let closest, distance = Infinity;
        for (const candidate of targets) {
            const d = getDistance(previous, candidate);
            if (d >= distance) continue;
            closest = candidate;
            distance = d;
        }
        targets.delete(closest);
        targetOrder.push(closest);
        targetOffsetX.push(randOffset());
        targetOffsetY.push(randOffset());
    }
    /* eslint-disable indent */
    new Sequence()
        .wait(250)
        .effect()
            .file('jb2a.healing_generic.03.burst.bluepurple')
            .attachTo(sourceToken)
            .scaleToObject(2.2, {considerTokenScale: true})
            .fadeIn(500)
            .fadeOut(1000)
            .opacity(1)
            .belowTokens()
            .startTime(1000)
            .filter('ColorMatrix', {saturate:-0.5, hue: -50})
            .zIndex(1)
        .effect()
            .file('animated-spell-effects-cartoon.misc.all seeing eye')
            .attachTo(sourceToken)
            .scaleToObject(0.6, {gridUnits: true})
            .filter('ColorMatrix', {saturate: -1, hue: 105})
            .scaleIn(0, 500, {ease: 'easeOutBack'})
            .scaleOut(0, 500, {ease: 'easeOutCubic'})
            .duration(2500)
            .zIndex(0.1)
        .effect()
            .file('jb2a.twinkling_stars.points08.white')
            .attachTo(sourceToken)
            .scaleToObject(0.75, {gridUnits: true})
            .scaleIn(0, 500, {ease: 'easeOutBack'})
            .scaleOut(0, 500, {ease: 'easeOutCubic'})
            .duration(2500)
            .zIndex(1)
        .effect()
            .file('animated-spell-effects-cartoon.energy.pulse.yellow')
            .attachTo(sourceToken, {offset: {x: 0}, gridUnits: true})
            .scaleToObject(0.7, {gridUnits: true})
            .filter('ColorMatrix', {saturate:-1})
            .zIndex(1)
        .play();
    for (let u = 0; u < targetOrder.length; u++) {
        if (u+1 < targetOrder.length) {
            new Sequence()
                .wait(500+100*u)
                .effect()
                    .file('jb2a.energy_beam.normal.yellow.03')
                    .atLocation(targetOrder[u], {offset: {x: targetOffsetX[u], y: targetOffsetY[u]}, gridUnits: true})
                    .stretchTo(targetOrder[u+1], {offset: {x: targetOffsetX[u+1], y: targetOffsetY[u+1]}, gridUnits: true, onlyX: true})
                    .scale(0.1)
                    .duration(2000)
                    .fadeIn(500)
                    .fadeOut(500)
                    .filter('ColorMatrix', {saturate: -1, brightness: 1.1})
                    .opacity(1)
                .effect()
                    .delay(10 + 100 * u)
                    .file('jb2a.twinkling_stars.points04.white')
                    .attachTo(targetOrder[u+1], {offset: {x: targetOffsetX[u+1], y: targetOffsetY[u+1]}, gridUnits: true})
                    .scaleToObject(0.65, {gridUnits: true})
                    .scaleIn(0, 500, {ease: 'easeOutBack'})
                    .scaleOut(0, 500, {ease: 'easeOutCubic'})
                    .duration(2000)
                    .zIndex(1)
                .effect()
                    .delay(10 + 100 * u)
                    .file('animated-spell-effects-cartoon.energy.pulse.yellow')
                    .attachTo(targetOrder[u+1], {offset: {x: targetOffsetX[u+1], y: targetOffsetY[u+1]}, gridUnits: true})
                    .scaleToObject(0.6, {gridUnits: true})
                    .filter('ColorMatrix', {saturate: -1})
                    .zIndex(1)
                .effect()
                    .delay(10 + 100 * u)
                    .file('jb2a.healing_generic.03.burst.bluepurple')
                    .attachTo(targetOrder[u+1])
                    .scaleToObject(2.2, {considerTokenScale: true})
                    .fadeIn(500)
                    .fadeOut(1000)
                    .opacity(1)
                    .belowTokens()
                    .startTime(1000)
                    .filter('ColorMatrix', {saturate:-0.5, hue: -50})
                    .zIndex(1)
                .play();
        }
    }
    /* eslint-enable indent */
}
export const eyesOfNight = {
    name: 'CHRISPREMADES.Animations.EyesOfNight',
    macros: {
        play: eyes
    },
    inputs: ['sourceToken', 'targetTokens'],
    requirements: ['animated-spell-effects-cartoon', 'jb2a_patreon'],
    category: 'classFeature',
    get credits() {
        return [animationUtils.getCredits('eskie')];
    }
};
