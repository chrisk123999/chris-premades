import {animationUtils, dialogUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
const animation = 'jb2a.eldritch_blast.purple';
async function late({document: activity, macroClass: {identifier, source}, workflow}) {
    const playAnimation = !!animationUtils.jb2aCheck();
    if (playAnimation && workflow.token) workflow.targets.tokens.forEach(token => animationUtils.simpleAttack(workflow.token, token, animation));
    const echoes = itemUtils.getActivityByIdentifier(activity.item, 'suffering-echoes-echo');
    if (!echoes) return Logging.addMacroWarning(source, identifier, `Suffering Echoes skipped: echo activity not found. (activity) ${activity.uuid}`);
    for (const target of workflow.failedSaves.documents) {
        const nearby = tokenUtils.findNearby(target, 30, {includeIncapacitated: true}).filter(token => token.actor && token !== workflow.token?.document);
        if (!nearby.length) continue;
        const selection = (await dialogUtils.selectTargetDialog(activity.item.name, _loc('CHRISPREMADES.Macros.SufferingEchoes.Select', {maxAmount: 3}), nearby, {type: 'multiple', maxAmount: 3, skipDeadAndUnconscious: false}))?.result;
        if (!selection?.length) continue;
        if (playAnimation) selection.forEach(token => animationUtils.simpleAttack(target, token, animation));
        await workflowUtils.syntheticActivityRoll(echoes, selection);
    }
}
export const sufferingEchoes = {
    name: 'Suffering Echoes',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'gallows-speaker',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ]
};
