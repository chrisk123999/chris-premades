import {recast} from '../../../spells/magicWeapon.mjs';
export const sacredWeapon = {
    name: 'Sacred Weapon',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: recast,
            priority: 50
        }
    ]
};
