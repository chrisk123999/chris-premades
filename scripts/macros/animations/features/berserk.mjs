import {animationUtils} from '../../../proxy.mjs';
import {endPersist, persistName} from '../generic/spellParts.mjs';
const file = 'jb2a.token_border.circle.static.blue.001';
async function create(effect, targetToken) {
    /* eslint-disable indent */
    await new Sequence()
        .effect()
            .name(persistName('berserk', effect))
            .file(file)
            .filter('ColorMatrix', animationUtils.colorMatrix(file, 'piercing'))
            .attachTo(targetToken, {bindAlpha: false})
            .scaleToObject(2)
            .fadeIn(2000)
            .fadeOut(2000)
            .persist()
            .tieToDocuments(effect)
        .play();
    /* eslint-enable indent */
}
export const berserk = {
    name: 'CHRISPREMADES.Animations.Berserk',
    macros: {
        create,
        delete: endPersist('berserk')
    },
    inputs: ['targetToken'],
    requirements: ['JB2A_DnD5e'],
    category: 'item',
    get credits() { return [animationUtils.getCredits('tyler')]; }
};
