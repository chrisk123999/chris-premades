export const divineStrike = {
    name: 'Blessed Strikes: Divine Strike',
    version: '2.1.14',
    rules: '2024',
    scales: [
        {
            itemKey: 'class:cleric',
            identifier: 'divine-strike',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'divine-strike',
                    type: 'dice',
                    scale: {
                        7: {number: 1, faces: 8},
                        14: {number: 2, faces: 8}
                    }
                },
                name: 'Divine Strike'
            }
        }
    ]
};
