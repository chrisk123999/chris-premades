export const favoredEnemy = {
    name: 'Favored Enemy',
    version: '2.0.0',
    rules: '2024',
    scales: [
        {
            itemKey: 'class:ranger',
            identifier: 'favored-enemy',
            data: {
                type: 'ScaleValue',
                configuration: {
                    distance: {
                        units: ''
                    },
                    identifier: 'favored-enemy',
                    type: 'number',
                    scale: {
                        1: {
                            value: 2
                        },
                        5: {
                            value: 3
                        },
                        9: {
                            value: 4
                        },
                        13: {
                            value: 5
                        },
                        17: {
                            value: 6
                        }
                    }
                },
                value: {},
                title: 'Favored Enemy',
                icon: null
            }
        }
    ]
};
