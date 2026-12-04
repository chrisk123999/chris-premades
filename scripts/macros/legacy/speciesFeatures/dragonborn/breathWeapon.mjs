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

const fizbanChromaticScale = [{
    itemKey: 'race:chromatic-dragonborn',
    identifier: 'breath-weapon',
    data: {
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
    }
}];
const chromaticBlack = makeExport(fizbanChromaticScale, '2.1.12');
const chromaticBlue = makeExport(fizbanChromaticScale, '2.1.12');
const chromaticGreen = makeExport(fizbanChromaticScale, '2.1.12');
const chromaticRed = makeExport(fizbanChromaticScale, '2.1.12');
const chromaticWhite = makeExport(fizbanChromaticScale, '2.1.12');

const fizbanGemScale = [{
    itemKey: 'race:gem-dragonborn',
    identifier: 'breath-weapon',
    data: {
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
    }
}];
const amethyst = makeExport(fizbanGemScale, '2.1.12');
const crystal = makeExport(fizbanGemScale, '2.1.12');
const emerald = makeExport(fizbanGemScale, '2.1.12');
const sapphire = makeExport(fizbanGemScale, '2.1.12');
const topaz = makeExport(fizbanGemScale, '2.1.12');

const fizbanMetallicScale = [{
    itemKey: 'race:metallic-dragonborn',
    identifier: 'breath-weapon',
    data: {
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
    }
}];
const metallicBrass = makeExport(fizbanMetallicScale, '2.1.12');
const metallicBronze = makeExport(fizbanMetallicScale, '2.1.12');
const metallicCopper = makeExport(fizbanMetallicScale, '2.1.12');
const metallicGold = makeExport(fizbanMetallicScale, '2.1.12');
const metallicSilver = makeExport(fizbanMetallicScale, '2.1.12');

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

    chromaticBlack as 'fizban-breath-weapon-black',
    chromaticBlue as 'fizban-breath-weapon-blue',
    chromaticGreen as 'fizban-breath-weapon-green',
    chromaticRed as 'fizban-breath-weapon-red',
    chromaticWhite as 'fizban-breath-weapon-white',

    amethyst as 'fizban-breath-weapon-amethyst',
    crystal as 'fizban-breath-weapon-crystal',
    emerald as 'fizban-breath-weapon-emerald',
    sapphire as 'fizban-breath-weapon-sapphire',
    topaz as 'fizban-breath-weapon-topaz',

    metallicBrass as 'fizban-breath-weapon-brass',
    metallicBronze as 'fizban-breath-weapon-bronze',
    metallicCopper as 'fizban-breath-weapon-copper',
    metallicGold as 'fizban-breath-weapon-gold',
    metallicSilver as 'fizban-breath-weapon-silver'
};