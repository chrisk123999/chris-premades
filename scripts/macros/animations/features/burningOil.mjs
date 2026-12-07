import {getAreaGeometry} from '../generic/castArea.mjs';
import {colorOption, getPalette, persistName} from '../generic/spellParts.mjs';
const colorMap = {
    orange: 'Orange',
    blue: 'Blue',
    green: 'Green',
    purple: 'Purple'
};
const palettes = {
    patreon: Object.fromEntries(Object.keys(colorMap).map(color => [color, 'jb2a.flames.01.' + color])),
    free: {
        orange: 'jb2a.flames.01.orange'
    }
};
async function play(sourceToken, region, {color = 'orange'} = {}) {
    const flames = getPalette(palettes, color);
    if (!flames || !region) return;
    const geometry = getAreaGeometry(sourceToken, region);
    /* eslint-disable indent */
    await new Sequence()
        .effect()
            .file('jb2a.impact.fire.01.orange')
            .atLocation(geometry.center)
            .size(geometry.size * 1.5)
            .zIndex(1)
        .effect()
            .name(persistName('burningOil', region))
            .file(flames)
            .atLocation(geometry.center)
            .size(geometry.size * 1.25)
            .mask(region)
            .belowTokens()
            .fadeIn(500)
            .fadeOut(1000)
            .persist()
            .tieToDocuments(region)
        .play();
    /* eslint-enable indent */
}
export const burningOil = {
    name: 'CHRISPREMADES.Animations.BurningOil.Name',
    sound: 'psfx.impacts.fire.001',
    macros: {
        play
    },
    inputs: ['sourceToken', 'region', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'item',
    get config() {
        return {
            color: colorOption(colorMap, Object.keys(palettes.free), {auto: false, hint: 'CHRISPREMADES.Animations.BurningOil.Color.Hint'})
        };
    }
};
