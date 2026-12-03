import {'wild-shape' as wildShapeAll} from '../../../all.mjs';
export const wildShape = {
    name: wildShapeAll.name,
    version: '2.1.8',
    rules: '2024',
    scales: [
        ...wildShapeAll.scales,
        {
            itemKey: 'class:druid',
            identifier: 'wild-shape-uses',
            data: {
                type: 'ScaleValue',
                configuration: {
                    distance: {
                        units: ''
                    },
                    identifier: 'wild-shape-uses',
                    type: 'number',
                    scale: {
                        2: {value: 2},
                        6: {value: 3},
                        17: {value: 4}
                    }
                },
                value: {},
                title: 'Wild Shape'
            }
        },
        {
            itemKey: 'class:druid',
            identifier: 'known-forms',
            data: {
                type: 'ScaleValue',
                configuration: {
                    distance: {
                        units: ''
                    },
                    identifier: 'known-forms',
                    type: 'number',
                    scale: {
                        2: {value: 4},
                        4: {value: 6},
                        8: {value: 8}
                    }
                },
                value: {},
                title: 'Known Forms'
            }
        }
    ]
};
