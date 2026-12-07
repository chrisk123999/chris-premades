import {dialogUtils, effectUtils, workflowUtils} from '../../../../../proxy.mjs';
async function early({document: item, workflow}) {
    if (!workflow.targets.count || workflow.item.type !== 'spell') return;
    if (!workflow.hasSave && !workflow.activity.damage?.parts.length) return;
    const allies = workflow.targets.documents.filter(target => target.disposition === workflow.token.document.disposition);
    if (!allies.length) return;
    const selection = (await dialogUtils.selectTargetDialog(item.name, 'CHRISPREMADES.Macros.Legacy.ArmyArcana.Select', allies, {
        type: 'multiple',
        maxAmount: allies.length,
        skipDeadAndUnconscious: false,
        preselected: Object.fromEntries(allies.map(target => [target.id, true]))
    }))?.result;
    if (!selection?.length) return;
    selection.forEach(target => workflowUtils.grantRollModifier(workflow, 'succeed', target.id, 'army-arcana', item.name));
    const effectData = {
        name: item.name,
        img: item.img,
        origin: item.uuid,
        system: {
            changes: [
                {key: 'system.traits.di.all', type: 'override', value: true, priority: 20}
            ]
        },
        flags: {cat: {noAnimation: true}}
    };
    for (const target of selection) await effectUtils.createEffects(target.actor, [effectData], {specialDuration: ['endOfWorkflow']});
}
export const armyArcana = {
    name: 'Army Arcana',
    version: '2.1.13',
    rules: '2014',
    monsterIdentifier: 'hobgoblin-devastator',
    roll: [
        {
            pass: 'actorPreambleComplete',
            macro: early,
            priority: 50
        }
    ]
};
