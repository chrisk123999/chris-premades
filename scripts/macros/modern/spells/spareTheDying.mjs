import {stabilizeActor} from '../../all/actions/stabilize.mjs';
async function use({document: item, workflow}) {
    const actors = workflow.targets.documents.map(token => token.actor).filter(actor => actor && actor.system.attributes.hp.value <= 0 && !actor.statuses.has('dead') && !actor.statuses.has('stable'));
    await Promise.all(actors.map(actor => stabilizeActor(actor, item, workflow.actor)));
}
export const spareTheDying = {
    name: 'Spare the Dying',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
