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
                    identifier: 'wild-shape-uses',
                    type: 'number',
                    scale: {
                        2: {value: 2},
                        6: {value: 3},
                        17: {value: 4}
                    }
                },
                name: 'Wild Shape'
            }
        },
        {
            itemKey: 'class:druid',
            identifier: 'known-forms',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'known-forms',
                    type: 'number',
                    scale: {
                        2: {value: 4},
                        4: {value: 6},
                        8: {value: 8}
                    }
                },
                name: 'Known Forms'
            }
        }
    ]
};
