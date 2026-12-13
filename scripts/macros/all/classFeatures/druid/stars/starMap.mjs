import {abilityConfig, prepareAbility} from './starryForm.mjs';
export const starMap = {
    name: 'Star Map',
    version: '2.2.0',
    rules: 'all',
    roll: [
        {
            pass: 'itemPreTargeting',
            macro: prepareAbility,
            priority: 50
        }
    ],
    config: {
        ability: abilityConfig
    }
};
