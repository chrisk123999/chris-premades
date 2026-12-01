import {automationUtils} from '../../../../../proxy.mjs';
async function animation({document: activity, workflow}) {
    const targets = workflow.targets.tokens.map(t => t.document);
    if (!targets.length || !workflow.token?.document) return;
    const {animation, _} = automationUtils.getResolvedAnimation(activity.item, 'animation');
    if (animation?.macros?.play) animation.macros.play(workflow.token.document, targets);
}
export const eyesOfNight = {
    name: 'Eyes of Night',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: animation,
            priority: 50
        }
    ],
    config: {
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'eyesOfNight'
            },
            type: 'selectAnimation',
            category: 'animations',
            inputs: ['sourceToken', 'targetTokens'],
            label: 'CHRISPREMADES.Config.Animation'
        }
    }
};
