import {automationUtils, dialogUtils, effectUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
export async function sculptTargets(workflow, item, selection, key) {
    selection.forEach(target => workflowUtils.grantRollModifier(workflow, 'succeed', target.id, key, item.name));
    const effectData = {
        name: item.name,
        img: item.img,
        origin: item.uuid,
        system: {changes: [{key: 'flags.midi-qol.superSaver.all', type: 'custom', value: 1, priority: 20}]},
        flags: {cat: {noAnimation: true}}
    };
    await Promise.all(selection.map(target => effectUtils.createEffects(target.actor, [effectData], {specialDuration: ['endOfWorkflow']})));
}
async function early({document: item, workflow}) {
    if (!workflow.targets.count) return;
    if (workflow.item.type !== 'spell') return;
    if (workflow.item.system.school !== 'evo') return;
    if (!workflow.hasSave) return;
    const max = 1 + workflowUtils.getCastLevel(workflow);
    const allowEnemies = automationUtils.getConfigValue(item, 'allowEnemies');
    const targets = workflow.targets.documents.filter(target => target === workflow.token.document || tokenUtils.canSee(workflow.token.document, target));
    let selection = allowEnemies ? targets : targets.filter(i => i.disposition === workflow.token.document.disposition);
    if (selection.length > max || allowEnemies) {
        const dialogSelection = await dialogUtils.selectTargetDialog(item.name, _loc('CHRISPREMADES.Macros.Legacy.SculptSpells.Select', {max}), selection, {
            type: 'multiple',
            maxAmount: max,
            skipDeadAndUnconscious: false
        });
        if (!dialogSelection?.result?.length) return;
        selection = dialogSelection.result;
    }
    if (!selection.length) return;
    await sculptTargets(workflow, item, selection, 'sculpt-spells');
}
export const sculptSpells = {
    name: 'Sculpt Spells',
    version: '2.1.14',
    rules: '2014',
    roll: [
        {
            pass: 'actorPreambleComplete',
            macro: early,
            priority: 50
        }
    ],
    config: {
        allowEnemies: {
            default: false,
            type: 'checkbox',
            label: 'CHRISPREMADES.Config.AllowEnemies',
            category: 'mechanics'
        }
    }
};
