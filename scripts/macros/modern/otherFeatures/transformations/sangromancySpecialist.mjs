import {documentUtils} from '../../../../proxy.mjs';
async function restoreDie({document}) {
    if (!document.system.uses.spent) return;
    await documentUtils.update(document, {'system.uses.spent': document.system.uses.spent - 1});
}
export const sangromancySpecialist = {
    name: 'Stage 3 Boon: Sangromancy Specialist',
    version: '2.1.12',
    rules: '2024',
    called: [
        {
            pass: 'actorFangedBiteHealed',
            macro: restoreDie,
            priority: 50
        }
    ],
    config: {
        diceSize: {
            default: 'd12',
            type: 'text',
            label: 'CHRISPREMADES.Config.DieSize',
            category: 'behavior',
            hint: ''
        }
    }
};
