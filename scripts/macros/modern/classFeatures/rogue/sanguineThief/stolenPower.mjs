export const stolenPower = {
    name: 'Stolen Power',
    version: '2.0.3',
    rules: '2024',
    scales: [
        {
            itemKey: 'class:rogue',
            identifier: 'sneak-attack'
        }
    ],
    config: {
        diceSize: {
            default: 'd8',
            type: 'text',
            label: 'CHRISPREMADES.Config.DieSize',
            category: 'behavior',
            hint: ''
        }
    }
};