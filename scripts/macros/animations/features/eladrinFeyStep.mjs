import {animationUtils, Logging} from '../../../proxy.mjs';
const profile = {
    autumn: {hue: -15, leaves: 'orangered',   saturate: 0},
    spring: {hue:  35, leaves: 'green',       saturate: 0},
    summer: {hue:  -0, leaves: 'greenorange', saturate: 0},
    winter: {hue:  -1, leaves: 'pink',        saturate: -1}
};

// v13 version https://github.com/chrisk123999/chris-premades/blob/a01e34f1be4a445ecbfb17fa8c071d48f82c50ce/scripts/macros/2014/raceFeatures/eladrin/feyStep.js#L133

// `feature` should roll an activity and return `workflow.targets.documents`. teleport should call tokenUtils.teleportToken
async function combinedAnimation(sourceToken, {season, feature, teleport} = {}) {
    if (!feature || !teleport)
        return Logging.addMacroWarning('chris-premades', 'eladrinFeyStep', `Eladrin Fey Step animation was played without required callbacks. (token) ${sourceToken.uuid}`);
    const {hue, leaves, saturate} = profile[season] ?? profile.autumn;
    const targetToken = season === 'spring' ? await springIntro(sourceToken, feature, hue) : sourceToken;
    await new Sequence()
        .effect()
        .file(`jb2a.swirling_leaves.complete.02.${leaves}`)
        .atLocation(targetToken)
        .scaleToObject(2.25)
        .playbackRate(2)
        .zIndex(2)
        .belowTokens()
        .filter('ColorMatrix', {saturate})

        .wait(1250)

        .animation()
        .delay(800)
        .on(targetToken)
        .fadeOut(200)

        .effect()
        .delay(600)
        .file('jb2a.impact.frost.blue.01')
        .atLocation(targetToken)
        .size(3, {gridUnits: true})
        .belowTokens()
        .opacity(0.5)
        .playIf(() => {
            return season === 'winter';
        })

        //Winter Sequence
        .thenDo(async function () {
            if (season === 'winter') {
                const target = (await feature())?.[0];
                if (!target) return;
                new Sequence()

                    .wait(600)

                    .effect()
                    .file('jb2a.toll_the_dead.yellow.skull_smoke')
                    .atLocation(target)
                    .scaleToObject(1.5)
                    .filter('ColorMatrix', {hue})
                    .opacity(0.8)

                    .effect()
                    .delay(200)
                    .copySprite(target)
                    .attachTo(target)
                    .fadeIn(200)
                    .fadeOut(7500)
                    .loopProperty('sprite', 'position.x', {
                        from: -0.02,
                        to: 0.02,
                        duration: 50,
                        pingPong: true,
                        gridUnits: true
                    })
                    .scaleToObject(target.texture.scaleX)
                    .duration(8000)
                    .opacity(0.25)

                    .effect()
                    .file('jb2a.extras.tmfx.border.circle.outpulse.01.normal')
                    .atLocation(target)
                    .scaleToObject(target.texture.scaleX * 1.25)
                    .opacity(0.4)

                    .play();
            }
        })

        .effect()
        .file('jb2a.misty_step.01.yellow')
        .atLocation(targetToken)
        .scaleToObject(1.5)
        .filter('ColorMatrix', {hue})
        .opacity(0.8)
        .waitUntilFinished(-2000)

        .thenDo(async () => await teleport(targetToken))
        .waitUntilFinished(100)

        .effect()
        .file(`jb2a.swirling_leaves.complete.02.${leaves}`)
        .atLocation(targetToken)
        .scaleToObject(2.25)
        .fadeOut(300)
        .filter('ColorMatrix', {saturate})
        .animateProperty('sprite', 'width', {
            from: targetToken.width * 2.25,
            to: 0,
            duration: 1500,
            ease: 'easeInQuint',
            gridUnits: true,
            delay: 500
        })
        .animateProperty('sprite', 'height', {
            from: targetToken.width * 2.25,
            to: 0,
            duration: 1500,
            ease: 'easeInQuint',
            gridUnits: true,
            delay: 500
        })
        .animateProperty('sprite', 'width', {
            from: 0,
            to: targetToken.width * 2.25,
            duration: 500,
            ease: 'easeOutCubic',
            gridUnits: true,
            delay: 2500
        })
        .animateProperty('sprite', 'height', {
            from: 0,
            to: targetToken.width * 2.25,
            duration: 500,
            ease: 'easeOutCubic',
            gridUnits: true,
            delay: 2500
        })
        .playbackRate(2)
        .belowTokens()

        .wait(1000)

        .effect()
        .file('jb2a.misty_step.02.yellow')
        .atLocation(targetToken)
        .filter('ColorMatrix', {hue})
        .opacity(0.8)
        .scaleToObject(1.5)

        .animation()
        .delay(1400)
        .on(targetToken)
        .fadeIn(200)
        .waitUntilFinished(-750)

        .effect()
        .file('jb2a.cast_generic.fire.01.orange')
        .atLocation(targetToken)
        .startTime(500)
        .size(4.5, {gridUnits: true})
        .scaleIn(0, 500, {ease: 'easeOutCubic'})
        .belowTokens()
        .playIf(() => {
            return season === 'summer';
        })

        .effect()
        .file('jb2a.swirling_leaves.outburst.01.pink')
        .atLocation(targetToken)
        .size(2.75, {gridUnits: true})
        .filter('ColorMatrix', {hue: 100})
        .zIndex(1)
        .playIf(() => {
            return season === 'summer';
        })

        //Autumn Sequence
        .thenDo(async function () {
            if (season === 'autumn') {
                (await feature() ?? []).forEach((atmTarget) => {
                    new Sequence()

                        .effect()
                        .file('jb2a.misty_step.02.yellow')
                        .atLocation(atmTarget)
                        .scaleToObject(1.5)
                        .filter('ColorMatrix', {hue})
                        .startTime(1200)
                        .opacity(0.8)

                        .wait(250)

                        .effect()
                        .file('jb2a.swirling_leaves.complete.01.orangered.1')
                        .attachTo(atmTarget, {offset: {y: 0.05}, gridUnits: true})
                        .scaleToObject(targetToken.texture.scaleX * 1.15, {
                            considerTokenScale: true
                        })
                        .duration(6750)
                        .playbackRate(1.5)
                        .zIndex(0)

                        .effect()
                        .file('jb2a.icon.heart.pink')
                        .attachTo(atmTarget, {offset: {y: 0.05}, gridUnits: true})
                        .scaleToObject(0.7, {considerTokenScale: true})
                        .fadeIn(250)
                        .scaleIn(0, 250, {ease: 'easeOutCubic'})
                        .duration(6000)
                        .fadeOut(500)
                        .filter('ColorMatrix', {hue: 100})

                        .effect()
                        .attachTo(atmTarget)
                        .fadeIn(500)
                        .fadeOut(500)
                        .scaleToObject(atmTarget.texture.scaleX)
                        .tint('#f4aa0b')
                        .opacity(0.5)

                        .wait(2000)

                        .play();
                });
            }
        })

        //Summer Sequence
        .thenDo(async function () {
            if (season === 'summer') {
                (await feature() ?? []).forEach((sumTarget) => {
                    new Sequence()

                        .effect()
                        .delay(200)
                        .attachTo(sumTarget)
                        .copySprite(sumTarget)
                        .fadeIn(200)
                        .fadeOut(2500)
                        .loopProperty('sprite', 'position.x', {
                            from: -0.05,
                            to: 0.05,
                            duration: 70,
                            pingPong: true,
                            gridUnits: true
                        })
                        .scaleToObject(1, {considerTokenScale: true})
                        .tint('#f5e10a')
                        .duration(3000)
                        .opacity(0.5)

                        .play();
                });
            }
        })

        .play();
}
// Spring Sequence
async function springIntro(sourceToken, feature, hue) {
    const targetToken = (await feature())?.[0] ?? sourceToken;
    await new Sequence()
        .effect()
        .file('jb2a.markers.light_orb.complete.yellow')
        .atLocation(sourceToken)
        .scale(0.25)
        .rotateTowards(targetToken)
        .playbackRate(1.5)
        .duration(3100)
        .scaleOut(0, 1000, {ease: 'easeOutCubic'})
        .spriteOffset(
            {x: -0.1 + (sourceToken.width - 1) / 2},
            {gridUnits: true}
        )
        .filter('ColorMatrix', {hue})

        .effect()
        .file('jb2a.swirling_leaves.loop.01.green.0')
        .atLocation(sourceToken)
        .scale(0.25)
        .rotateTowards(targetToken)
        .playbackRate(1.5)
        .duration(3100)
        .scaleIn(0, 500, {ease: 'easeInCubic'})
        .scaleOut(0, 1000, {ease: 'easeOutCubic'})
        .spriteOffset(
            {x: -0.1 + (sourceToken.width - 1) / 2},
            {gridUnits: true}
        )
        .zIndex(1)

        .effect()
        .delay(2000)
        .file('jb2a.impact.010.green')
        .atLocation(sourceToken)
        .scale(0.25)
        .rotateTowards(targetToken)
        .spriteOffset(
            {x: -0.1 + (sourceToken.width - 1) / 2},
            {gridUnits: true}
        )
        .zIndex(2)

        .play();
    return targetToken;
}
export const eladrinFeyStep = {
    name: 'CHRISPREMADES.Animations.EladrinFeyStep',
    sound: 'psfx.2nd-level-spells.misty-step.v1.complete.generic',
    macros: {
        preAnimation: combinedAnimation
    },
    inputs: ['token', 'options', 'teleport'],
    requirements: ['jb2a_patreon'],
    category: 'classFeature',
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
