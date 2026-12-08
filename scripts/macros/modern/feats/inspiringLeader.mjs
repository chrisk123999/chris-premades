import {actorUtils, automationUtils, dialogUtils, itemUtils, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
import {getChosenFeatAbility} from '../../generic/featAbility.mjs';
async function selectTargets(item, token) {
    const {maxTargets, range} = automationUtils.getConfigValues(item, ['maxTargets', 'range']);
    const nearby = tokenUtils.findNearby(token, range, {disposition: 'ally', includeToken: true}).filter(target => target.actor);
    if (!nearby.length) return;
    const selection = await dialogUtils.selectTargetDialog(item.name, _loc('CHRISPREMADES.Macros.Modern.InspiringLeader.Select', {maxAmount: maxTargets}), nearby, {type: 'multiple', maxAmount: maxTargets, skipDeadAndUnconscious: false, userId: queryUtils.firstOwner(item.actor, true)});
    return selection?.result?.length ? selection.result : undefined;
}
async function preambleComplete({document: item, workflow}) {
    if (workflow.activity.identifier !== 'bolstering-performance') return;
    const count = workflow.targets.documents.filter(token => token.actor).length;
    if ((!count || count > automationUtils.getConfigValue(item, 'maxTargets')) && workflow.token) {
        const targets = await selectTargets(item, workflow.token.document);
        if (!targets) return true;
        await workflowUtils.updateTargets(workflow, targets);
    }
    const ability = getChosenFeatAbility(item, ['wis', 'cha']) ?? 'cha';
    if (ability === 'cha') return;
    const activityData = workflow.activity.toObject();
    activityData.healing.custom.formula = '@details.level + @abilities.' + ability + '.mod';
    await workflowUtils.setActivity(workflow, activityData);
}
async function rest({document: item, result}) {
    const restType = automationUtils.getConfigValue(item, 'restType');
    if (restType === 'none' || (restType !== 'any' && restType !== result?.type)) return;
    const token = actorUtils.getFirstToken(item.actor);
    const activity = itemUtils.getActivityByIdentifier(item, 'bolstering-performance');
    if (!token || !activity) return;
    const targets = await selectTargets(item, token);
    if (!targets) return;
    await workflowUtils.completeActivityUse(activity, targets);
}
export const inspiringLeader = {
    name: 'Inspiring Leader',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: preambleComplete,
            priority: 50
        }
    ],
    rest: [
        {
            pass: 'actorShort',
            macro: rest,
            priority: 50
        }
    ],
    config: {
        maxTargets: {
            default: 6,
            type: 'number',
            label: 'CHRISPREMADES.Config.Max',
            hint: 'CHRISPREMADES.Macros.Modern.InspiringLeader.MaxTargets.Hint',
            category: 'homebrew'
        },
        range: {
            default: 30,
            type: 'number',
            label: 'CHRISPREMADES.Config.Range',
            category: 'homebrew'
        },
        restType: {
            default: 'any',
            type: 'select',
            label: 'CHRISPREMADES.Macros.Modern.InspiringLeader.RestType.Label',
            hint: 'CHRISPREMADES.Macros.Modern.InspiringLeader.RestType.Hint',
            category: 'homebrew',
            get options() { return ['any', 'short', 'long', 'none'].map(value => ({value, label: 'CHRISPREMADES.Macros.Modern.InspiringLeader.RestType.' + value.capitalize()})); }
        }
    }
};
