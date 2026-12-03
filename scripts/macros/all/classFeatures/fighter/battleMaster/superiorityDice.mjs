export const superiorityDice = {
    name: 'Superiority Dice',
    version: '2.1.12',
    rules: 'all',
    scales: [
        {
            itemKey: 'subclass:battle-master',
            identifier: 'combat-superiority-die',
            data: {
                type: 'ScaleValue',
                configuration: {
                    distance: {
                        units: ''
                    },
                    identifier: 'combat-superiority-die',
                    type: 'dice',
                    scale: {
                        3: {
                            number: 1,
                            faces: 8,
                            modifiers: []
                        },
                        10: {
                            number: 1,
                            faces: 10,
                            modifiers: []
                        },
                        18: {
                            number: 1,
                            faces: 12,
                            modifiers: []
                        }
                    }
                },
                value: {},
                title: 'Combat Superiority Die',
                icon: null
            }
        }
    ]
};
