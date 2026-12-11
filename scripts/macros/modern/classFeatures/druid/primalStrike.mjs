export const primalStrike = {
    name: 'Elemental Fury: Primal Strike',
    version: '2.1.14',
    rules: '2024',
    scales: [
        {
            itemKey: 'class:druid',
            identifier: 'elemental-fury',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'elemental-fury',
                    type: 'dice',
                    scale: {
                        7: {number: 1, faces: 8},
                        15: {number: 2, faces: 8}
                    }
                },
                name: 'Primal Strike'
            }
        }
    ]
};
