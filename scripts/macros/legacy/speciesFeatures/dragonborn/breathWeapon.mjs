const makeExport = (scales, version) => ({name: 'Breath Weapon', rules: '2014', scales, version});

const srdBreathScale = [{
    itemKey: 'race:dragonborn',
    identifier: 'breath-weapon',
    data: {
        type: 'ScaleValue',
        configuration: {
            identifier: 'breath-weapon',
            type: 'dice',
            scale: {
                1: {number: 2, faces: 6},
                6: {number: 3},
                11: {number: 4},
                16: {number: 5}
            }
        },
        name: 'Breath Weapon'
    }
}];
const black = makeExport(srdBreathScale, '2.1.12');
const blue = makeExport(srdBreathScale, '2.1.12');
const brass = makeExport(srdBreathScale, '2.1.12');
const bronze = makeExport(srdBreathScale, '2.1.12');
const copper = makeExport(srdBreathScale, '2.1.12');
const gold = makeExport(srdBreathScale, '2.1.12');
const green = makeExport(srdBreathScale, '2.1.12');
const red = makeExport(srdBreathScale, '2.1.12');
const silver = makeExport(srdBreathScale, '2.1.12');
const white = makeExport(srdBreathScale, '2.1.12');

const fizbanScale = {
    type: 'ScaleValue',
    configuration: {
        identifier: 'breath-weapon',
        type: 'dice',
        scale: {
            1: {number: 1, faces: 10},
            5: {number: 2},
            11: {number: 3},
            17: {number: 4}
        }
    },
    name: 'Breath Weapon'
};
const fizbanChromaticScale = [{
    itemKey: 'race:chromatic-dragonborn',
    identifier: 'breath-weapon',
    data: fizbanScale
}];
const chromaticBlack = makeExport(fizbanChromaticScale, '2.2.1');
const chromaticBlue = makeExport(fizbanChromaticScale, '2.2.1');
const chromaticGreen = makeExport(fizbanChromaticScale, '2.2.1');
const chromaticRed = makeExport(fizbanChromaticScale, '2.2.1');
const chromaticWhite = makeExport(fizbanChromaticScale, '2.2.1');

const fizbanGemScale = [{
    itemKey: 'race:gem-dragonborn',
    identifier: 'breath-weapon',
    data: fizbanScale
}];
const amethyst = makeExport(fizbanGemScale, '2.2.1');
const crystal = makeExport(fizbanGemScale, '2.2.1');
const emerald = makeExport(fizbanGemScale, '2.2.1');
const sapphire = makeExport(fizbanGemScale, '2.2.1');
const topaz = makeExport(fizbanGemScale, '2.2.1');

const fizbanMetallicScale = [{
    itemKey: 'race:metallic-dragonborn',
    identifier: 'breath-weapon',
    data: fizbanScale
}];
const metallicFire = makeExport(fizbanMetallicScale, '2.2.1');
const metallicLightning = makeExport(fizbanMetallicScale, '2.2.1');
const metallicAcid = makeExport(fizbanMetallicScale, '2.2.1');
const metallicCold = makeExport(fizbanMetallicScale, '2.2.1');

export {
    black as 'breath-weapon-black',
    blue as 'breath-weapon-blue',
    brass as 'breath-weapon-brass',
    bronze as 'breath-weapon-bronze',
    copper as 'breath-weapon-copper',
    gold as 'breath-weapon-gold',
    green as 'breath-weapon-green',
    red as 'breath-weapon-red',
    silver as 'breath-weapon-silver',
    white as 'breath-weapon-white',

    chromaticBlack as 'breath-weapon-acid|race:chromatic-dragonborn',
    chromaticWhite as 'breath-weapon-cold|race:chromatic-dragonborn',
    chromaticRed as 'breath-weapon-fire|race:chromatic-dragonborn',
    chromaticBlue as 'breath-weapon-lightning|race:chromatic-dragonborn',
    chromaticGreen as 'breath-weapon-poison|race:chromatic-dragonborn',

    amethyst as 'breath-weapon-force',
    crystal as 'breath-weapon-radiant',
    emerald as 'breath-weapon-psychic',
    sapphire as 'breath-weapon-thunder',
    topaz as 'breath-weapon-necrotic',

    metallicAcid as 'breath-weapon-acid|race:metallic-dragonborn',
    metallicCold as 'breath-weapon-cold|race:metallic-dragonborn',
    metallicFire as 'breath-weapon-fire|race:metallic-dragonborn',
    metallicLightning as 'breath-weapon-lightning|race:metallic-dragonborn'
};