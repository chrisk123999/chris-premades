import {documentUtils} from '../../../../../proxy.mjs';
function ghastOrGhoul({source, target}) {
    return target === source || documentUtils.getIdentifier(target) === 'ghoul';
}
export const ghastTurningDefiance = {
    name: 'Turning Defiance',
    version: '2.2.0',
    rules: '2014',
    monsterIdentifier: 'ghast',
    aura: [
        {
            pass: 'filter',
            macro: ghastOrGhoul,
            priority: 50
        }
    ]
};
