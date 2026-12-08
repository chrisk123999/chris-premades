import {activityUtils, actorUtils, automationUtils, dialogUtils, genericUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function early({document, config, dialog}) {
    if (document.item.system.uses.value) return;
    const spendActivity = itemUtils.getActivityByIdentifier(document.item, 'warping-implosion-cost');
    if (!spendActivity) {
        Logging.addMacroWarning('chris-premades', 'warping-implosion', 'Sorcery point cost activity missing.', {notify: 'warn'});
        return true;
    }
    const sorceryPoints = actorUtils.getItemByIdentifier(document.actor, 'font-of-magic');
    const cost = Number(spendActivity.consumption.targets[0]?.value ?? 0);
    if (!sorceryPoints || sorceryPoints.system.uses.value < cost) {
        Logging.addMacroWarning('chris-premades', 'warping-implosion', 'Not enough sorcery points.');
        return true;
    }
    const selection = await dialogUtils.confirmUseExtraCost(document.item, cost, sorceryPoints.name);
    if (!selection) return true;
    dialog.configure = false;
    genericUtils.setProperty(config, 'consume.resources', false);
    await workflowUtils.completeActivityUse(spendActivity, []);
}
async function use({document, macroClass: {identifier, source}, workflow}) {
    if (!workflow.token) return Logging.addMacroWarning(source, identifier, `Warping Implosion skipped the pull and teleport because the caster has no placed token. (activity) ${workflow.activity.uuid}, (actor) ${workflow.actor.uuid}`);
    const sourceToken = workflow.token.document;
    const pulled = workflow.failedSaves.tokens.map(target => target.document)
        .map(targetToken => ({targetToken, distance: tokenUtils.getDistance(sourceToken, targetToken)}))
        .filter(({distance}) => Number.isFinite(distance))
        .sort((a, b) => a.distance - b.distance);
    for (const {targetToken, distance} of pulled) {
        const slide = Math.min(0, 5 - distance);
        if (slide) await tokenUtils.slideToken(targetToken, {sourceToken, distance: slide});
    }
    const {animation, options} = automationUtils.getResolvedAnimation(document, 'animation');
    await tokenUtils.teleportToken(sourceToken, {animation, options, range: activityUtils.getRange(workflow.activity)});
}
export const warpingImplosion = {
    name: 'Warping Implosion',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'activityPreTargeting', macro: early, priority: 50},
        {pass: 'activityRollFinished', macro: use, priority: 50}
    ],
    config: {
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'mistyStep'
            },
            type: 'selectAnimation',
            inputs: ['token', 'options', 'teleport'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        }
    }
};
