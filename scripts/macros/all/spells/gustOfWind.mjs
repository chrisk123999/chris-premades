import {automationUtils, effectUtils, itemUtils, Logging, regionUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
function getRegion(item, scene) {
    const activity = itemUtils.getActivityByIdentifier(item, 'gust-of-wind');
    if (!activity || !scene) return;
    return regionUtils.getPlacedRegions(scene, activity).at(-1);
}
async function early({workflow}) {
    if (workflow.activity.identifier !== 'gust-of-wind-push' || !workflow.token) return;
    if (!workflow.targets.has(workflow.token)) return;
    if (workflow.targets.count === 1) {
        Logging.addMacroWarning('chris-premades', 'gust-of-wind', 'CHRISPREMADES.Macros.All.GustOfWind.SkipCaster');
        return true;
    }
    await workflowUtils.removeTargets(workflow, [workflow.tokenDocument]);
}
async function push(item, workflow, region) {
    const tokens = workflow.failedSaves.tokens.filter(token => token !== workflow.token && token.actor);
    if (!tokens.length) return;
    const shape = region?.shapes[0];
    if (!shape) return Logging.addMacroWarning('chris-premades', 'gust-of-wind', 'CHRISPREMADES.Macros.All.GustOfWind.NoRegion');
    const ray = foundry.canvas.geometry.Ray.fromAngle(0, 0, Math.toRadians(shape.rotation), 1);
    const distance = Number(automationUtils.getConfigValue(item, 'distance'));
    if (!distance) return Logging.addMacroWarning('chris-premades', 'gust-of-wind', `Gust of Wind skipped the push with no configured distance. (item) ${item.uuid} (distance) ${distance}`, {notify: 'warn'});
    await Promise.all(tokens.map(token => tokenUtils.slideToken(token.document, {ray, distance})));
}
async function use({document, workflow}) {
    const identifier = workflow.activity.identifier;
    if (identifier === 'gust-of-wind') {
        const region = workflow.template;
        if (!region || !workflow.token) {
            await effectUtils.endConcentration(workflow.actor, workflow.item);
            Logging.addMacroWarning('chris-premades', 'gust-of-wind', 'CHRISPREMADES.Macros.All.GustOfWind.NoRegion');
            return;
        }
        const {animation, options} = automationUtils.getResolvedAnimation(document, 'animation');
        if (animation?.macros?.play) await animation.macros.play(workflow.token.document, region, options);
        await push(document, workflow, region);
        return;
    }
    if (identifier !== 'gust-of-wind-push') return;
    await push(document, workflow, getRegion(document, workflow.targets.documents[0]?.parent));
}
export const gustOfWind = {
    name: 'Gust of Wind',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemPreItemRoll',
            macro: early,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: {
        distance: {
            default: 15,
            type: 'number',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.All.GustOfWind.Distance.Hint',
            category: 'homebrew'
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'gustOfWind'
            },
            type: 'selectAnimation',
            inputs: ['sourceToken', 'region', 'options'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        }
    }
};
