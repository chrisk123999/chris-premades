import {activityUtils, actorUtils, automationUtils, constants, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../../proxy.mjs';
async function seasonEffect({macroClass: {identifier, source}, workflow}) {
    const token = workflow.token?.document;
    const log = (msg, notify) => Logging.addMacroWarning(source, identifier, msg, {notify});
    if (!token) return log(`Fey Step skipped for a caster with no placed token. (activity) ${workflow.activity.uuid}`);
    const hasExtras = automationUtils.getConfigValue(workflow.item, 'extras');
    const range = activityUtils.getRange(workflow.activity, {token});
    const {animation, options} = automationUtils.getResolvedAnimation(workflow.item, 'animation') ?? {options: {}};
    if (!hasExtras || actorUtils.getLevelOrCR(workflow.actor) < hasExtras)
        return await simpleTeleport(token, range, animation, options);
    const season = workflow.actor.flags[source]?.eladrin;
    if (!season) return log(_loc('CHRISPREMADES.Macros.Legacy.FeyStep.NoSeason', {actor: workflow.actor.name}), 'warn');
    const activity = itemUtils.getActivityByIdentifier(workflow.item, 'season-' + season);
    let teleported, rolled;
    options.season = season;
    options.teleport = async (t, animate) => {
        if (teleported) return;
        if (animate) animate = animation;
        await simpleTeleport(t, range, animate, options);
        teleported = true;
    };
    options.feature = async () => {
        if (rolled || !activity) return;
        const roll = await workflowUtils.syntheticActivityRoll(activity);
        rolled = true;
        if (roll) return roll.targets.documents;
    };
    if (!activity) log(`Fey Step could not find its season activity. (item) ${workflow.item.uuid} (identifier) season-${season}`);
    else {
        if (animation?.macros?.preAnimation)
            await animation.macros.preAnimation(token, options);
        if (teleported && rolled) return;
        // fallbacks if purpose built animation was not used
        switch (season) {
            case 'autumn':
                await options.teleport(token, true);
                await options.feature();
                return;
            case 'spring': {
                const [target] = await options.feature() ?? [token];
                await options.teleport(target, true);
                return;
            }
            case 'summer':
                await options.teleport(token, true);
                await options.feature();
                return;
            case 'winter':
                await options.feature();
                await options.teleport(token, true);
                return;
        }
    }
    await simpleTeleport(token, range, animation, options);
}
async function simpleTeleport(token, range, animation, options) {
    await tokenUtils.teleportToken(token, {animation, options, range});
}
export const feyStep = {
    name: 'Fey Step',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: seasonEffect,
            priority: 50
        }
    ],
    config: {
        extras: {
            default: 3,
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Legacy.FeyStep.Additional',
            get options() { return constants.characterLevelOptions; }
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'eladrinFeyStep'
            },
            type: 'selectAnimation',
            inputs: ['token', 'options', 'teleport'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        }
    }
};

