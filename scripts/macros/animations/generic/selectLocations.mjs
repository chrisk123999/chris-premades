import {animationUtils, crosshairUtils, genericUtils, tokenUtils} from '../../../proxy.mjs';
async function select(token, range, {dark = false, displayHint = true, spendMovement = true} = {}) {
    if (displayHint) genericUtils.notify('CHRISPREMADES.Animations.SelectLocations.Message');
    const positions = [];
    let centerpoint = token.getCenterPoint();
    const fade = animationUtils.pickFile('jb2a.particles.outward.' + (dark ? 'blue' : 'purple') + '.01.03', 'jb2a.particles.outward.greenyellow.01.03');
    const offset = {x: token.object.w / 2, y: token.object.h / 2};
    while (range > 0) {
        const point = await crosshairUtils.aimCrosshair({token, maxRange: range, centerpoint});
        const spent = tokenUtils.measureMovement(token, [{x: centerpoint.x - offset.x, y: centerpoint.y - offset.y}, point]);
        if (point.cancelled && !spent) break;
        if (point.cancelled && spent > range) continue;
        positions.push(point);
        if (!point.cancelled) break;
        if (spendMovement) {
            range -= spent;
            centerpoint = token.getCenterPoint(point);
        }
        /* eslint-disable indent */
        new Sequence()
            .effect()
                .name('Dash Crosshair')
                .copySprite(token)
                .atLocation(point, {offset})
                .persist()
                .opacity(0.65)
                .locally()
                .loopProperty('alphaFilter', 'alpha', {from: 1, to: 0.75, duration: 1500, pingPong: true})
                .filter('ColorMatrix', {saturate: -1, brightness: 0.5})
                .fadeIn(250)
                .fadeOut(500)
                .waitUntilFinished(-500)
            .effect()
                .file(fade)
                .atLocation(point, {offset})
                .scale(0.15 * token.texture.scaleX)
                .duration(1000)
                .fadeOut(500)
                .scaleIn(0, 1000, {ease: 'easeOutCubic'})
                .filter('ColorMatrix', {hue: 0})
                .animateProperty('sprite', 'width', {from: 0, to: 0.5, duration: 500, gridUnits: true, ease:'easeOutBack'})
                .animateProperty('sprite', 'height', {from: 0, to: 1.5, duration: 1000, gridUnits: true, ease:'easeOutBack'})
                .animateProperty('sprite', 'position.y', {from: 0, to: -1, duration: 1000, gridUnits: true})
                .zIndex(0.2)
                .filter('ColorMatrix', {saturate: -1, brightness: 0})
                .locally()
            .play();
        /* eslint-enable indent */
    }
    await genericUtils.sleep(10); // final copySprite is otherwise left behind
    Sequencer.EffectManager.endEffects({name: 'Dash Crosshair'});
    return positions;
}
export const selectLocations = {
    name: 'CHRISPREMADES.Animations.SelectLocations.Name',
    macros: {
        select
    },
    requirements: ['JB2A_DnD5e'],
    inputs: ['token', 'range', 'options'],
    category: 'generic',
    config: {
        dark: {
            label: 'CHRISPREMADES.Config.Dark',
            hint: 'CHRISPREMADES.Animations.SelectLocations.Dark.Hint',
            type: 'checkbox',
            default: false
        },
        displayHint: {
            label: 'CHRISPREMADES.Animations.SelectLocations.DisplayHint.Label',
            hint: 'CHRISPREMADES.Animations.SelectLocations.DisplayHint.Hint',
            type: 'checkbox',
            default: true
        },
        spendMovement: {
            label: 'CHRISPREMADES.Animations.SelectLocations.SpendMovement.Label',
            hint: 'CHRISPREMADES.Animations.SelectLocations.SpendMovement.Hint',
            type: 'checkbox',
            default: true
        }
    },
    get credits() {
        return [animationUtils.getCredits('eskie')];
    }
};
