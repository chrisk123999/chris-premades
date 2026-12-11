import {dialogUtils, tokenUtils} from '../../../../../proxy.mjs';
import {sculptTargets} from '../../../classFeatures/wizard/schoolOfEvocation/sculptSpells.mjs';
async function sculpt({document: activity, workflow}) {
    const targets = workflow.targets.documents.filter(target => target.actor && (target === workflow.token?.document || !workflow.token || tokenUtils.canSee(workflow.token.document, target)));
    if (!targets.length) return;
    const selection = await dialogUtils.selectTargetDialog(activity.item.name, _loc('CHRISPREMADES.Macros.Legacy.SculptSpells.Select', {max: 3}), targets, {type: 'multiple', maxAmount: 3, skipDeadAndUnconscious: false});
    if (!selection?.result?.length) return;
    await sculptTargets(workflow, activity.item, selection.result, 'sculpted-explosion');
}
export const evokerWizardSculptedExplosion = {
    name: 'Sculpted Explosion',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'evoker-wizard',
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: sculpt,
            priority: 50
        }
    ]
};
