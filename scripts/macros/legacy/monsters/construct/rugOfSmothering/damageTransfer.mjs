import {tokenUtils} from '../../../../../proxy.mjs';
import {transferHalfDamage} from '../../../../modern/monsters/construct/shieldGuardian/bound.mjs';
async function damaged({ditem, macroClass, targetToken}) {
    if (ditem.totalDamage <= 0) return;
    const grappled = tokenUtils.getGrappled(targetToken)[0];
    if (grappled) await transferHalfDamage(ditem, targetToken, grappled, 5, macroClass);
}
async function damaged2024({ditem, macroClass, targetToken}) {
    if (ditem.totalDamage <= 0) return;
    const grappled = tokenUtils.getGrappled(targetToken)[0];
    if (grappled) await transferHalfDamage(ditem, targetToken, grappled, 5, macroClass, {roundDown: true});
}
export const rugOfSmotheringDamageTransfer = {
    name: 'Damage Transfer',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'rug-of-smothering',
    roll: [
        {
            pass: 'targetDamageFlatReductions',
            macro: damaged,
            priority: 250
        }
    ]
};
export const animatedRugOfSmotheringSmother = {
    name: 'Smother',
    version: '2.1.14',
    rules: '2024',
    monsterIdentifier: 'animated-rug-of-smothering',
    roll: [
        {
            pass: 'targetDamageFlatReductions',
            macro: damaged2024,
            priority: 250
        }
    ]
};
