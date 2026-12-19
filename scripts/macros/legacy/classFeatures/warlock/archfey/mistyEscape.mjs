import {automationUtils, documentUtils, effectUtils, tokenUtils} from '../../../../../proxy.mjs';
async function use({document, workflow}) {
    const range = automationUtils.getConfigValue(document, 'range');
    await tokenUtils.teleportToken(workflow.token.document, {range});
    const effectData = documentUtils.getEffectData(workflow.activity, {
        identifier: 'mistyEscape',
        duration: {value: 1, units: 'rounds'},
        specialDuration: ['turnStart', '1Attack', '1Spell']
    });
    await effectUtils.createEffects(workflow.actor, [effectData]);
}
export const mistyEscape = {
    name: 'Misty Escape',
    version: '2.2.2',
    rules: '2014',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ],
    config: {
        range: {
            default: 60,
            type: 'number',
            label: 'CHRISPREMADES.Config.Range',
            category: 'homebrew'
        }
    }
};
