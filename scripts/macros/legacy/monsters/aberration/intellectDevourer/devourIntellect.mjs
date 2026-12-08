import {effectUtils, rollUtils} from '../../../../../proxy.mjs';
async function late({document: item, workflow}) {
    for (const target of workflow.failedSaves.documents) {
        if (!target.actor) continue;
        const {roll} = await rollUtils.rollDice('3d6', {document: item, message: true, flavor: item.name});
        if (roll.total < target.actor.system.abilities.int.value) continue;
        await effectUtils.createEffects(target.actor, [{
            name: item.name,
            img: item.img,
            origin: item.uuid,
            statuses: ['stunned'],
            system: {
                changes: [
                    {key: 'system.abilities.int.value', type: 'override', value: 0, priority: 20}
                ]
            }
        }]);
    }
}
export const devourIntellect = {
    name: 'Devour Intellect',
    version: '2.1.13',
    rules: '2014',
    monsterIdentifier: 'intellect-devourer',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: late,
            priority: 50
        }
    ]
};
