import {animationUtils} from '../../../proxy.mjs';
import {endPersist, persistName} from '../generic/spellParts.mjs';
async function create(effect, targetToken) {
    /* eslint-disable indent */
    await new Sequence()
        .effect()
            .name(persistName('dragonDetected', effect))
            .file(animationUtils.pickFile('jb2a.token_border.circle.static.orange.001', 'jb2a.token_border.circle.static.blue'))
            .attachTo(targetToken, {bindAlpha: false})
            .scaleToObject(1.6)
            .fadeIn(500)
            .fadeOut(500)
            .persist()
            .tieToDocuments(effect)
        .play();
    /* eslint-enable indent */
}
export const dragonDetected = {
    name: 'CHRISPREMADES.Animations.DragonDetected',
    macros: {
        create,
        delete: endPersist('dragonDetected')
    },
    inputs: ['targetToken'],
    requirements: ['JB2A_DnD5e'],
    category: 'item',
    get credits() { return [animationUtils.getCredits('tyler')]; }
};
