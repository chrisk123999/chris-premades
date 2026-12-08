const makeExport = (scales, version) => ({name: 'Breath Weapon', rules: '2024', scales, version});

const phbBreathScale = [{
    itemKey: 'race:dragonborn',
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
const acid = makeExport(phbBreathScale, '2.1.12');
const cold = makeExport(phbBreathScale, '2.1.12');
const fire = makeExport(phbBreathScale, '2.1.12');
const lightning = makeExport(phbBreathScale, '2.1.12');
const poison = makeExport(phbBreathScale, '2.1.12');

export {
    acid as 'breath-weapon-acid',
    cold as 'breath-weapon-cold',
    fire as 'breath-weapon-fire',
    lightning as 'breath-weapon-lightning',
    poison as 'breath-weapon-poison'
};
