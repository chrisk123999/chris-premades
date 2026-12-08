import {regionUtils} from '../../../proxy.mjs';
import {addCast, casts, getPalette, partOption, persistName} from '../generic/spellParts.mjs';
export async function playVines(sourceToken, region, {prefix, loop, castFile, opacity}) {
    const area = regionUtils.getArea(region);
    const sequence = new Sequence();
    if (castFile && sourceToken) addCast(sequence, sourceToken, area, {file: castFile, wait: -750});
    /* eslint-disable indent */
    sequence
        .effect()
            .name(persistName(prefix, region))
            .file(loop)
            .attachTo(region)
            .mask(region)
            .size(area.radius * 2)
            .belowTokens()
            .opacity(opacity)
            .fadeIn(1500)
            .scaleIn(0, 1500, {ease: 'easeOutCubic'})
            .fadeOut(1500)
            .persist()
            .tieToDocuments(region);
    /* eslint-enable indent */
    await sequence.play();
}
async function play(sourceToken, region, {cast = true, opacity = 0.8} = {}) {
    if (!region) return;
    await playVines(sourceToken, region, {prefix: 'spikeGrowth', loop: 'jb2a.entangle.brown', castFile: cast && getPalette(casts, 'green'), opacity});
}
export const spikeGrowth = {
    name: 'CHRISPREMADES.Animations.SpikeGrowth.Name',
    sound: 'psfx.1st-level-spells.entangle.vines.v1.001.intro',
    macros: {
        play
    },
    inputs: ['sourceToken', 'region', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'spell',
    config: {
        cast: partOption('Cast'),
        opacity: {
            label: 'CHRISPREMADES.Config.Opacity',
            hint: 'CHRISPREMADES.Animations.SpikeGrowth.Opacity.Hint',
            type: 'number',
            default: 0.8
        }
    }
};
