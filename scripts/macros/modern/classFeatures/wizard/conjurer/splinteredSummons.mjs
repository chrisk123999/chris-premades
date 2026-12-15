import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, genericUtils, itemUtils, workflowUtils} from '../../../../../proxy.mjs';
async function prompt({document: activity, activity: rolled, config}) {
    if (!rolled.isSpell || rolled.type !== 'summon' || workflowUtils.isSustainedRoll(config.workflow)) return;
    const school = automationUtils.getConfigValue(activity.item, 'school');
    if (school.length && !school.includes(rolled.item.system.school)) return;
    if (!rolled.profiles.every(p => p.count == '1')) return;
    const restore = itemUtils.getActivityByIdentifier(activity.item, 'restore')?.
        consumption.targets.find(c => c.type === 'spellSlots' && c.scaling.mode === 'level')?.target;
    if (!activityUtils.checkCosts(activity) && (!restore || !actorUtils.hasSpellSlots(activity.actor, restore))) return;
    if (!await dialogUtils.confirmUseItem(activity.item)) return;
    await workflowUtils.syntheticActivityRoll(activity);
    const options = {};
    const data = rolled.toObject();
    data.profiles.forEach(p => p.count += ' + 1');
    workflowUtils.setWorkflowProperty(options, 'splinteredSummons', true);
    await workflowUtils.syntheticActivityDataRoll(data, rolled.item, workflowUtils.getPreTargetingTargets(config), {config, options});
    return true;
}
async function split({summon, updates}) {
    if (!workflowUtils.getWorkflowProperty(summon, 'splinteredSummons')) return;
    const hp = Math.ceil(0.5 * (genericUtils.getProperty(updates, 'system.attributes.hp.max') ?? (await summon.getSourceActor()).system.attributes.hp.max));
    genericUtils.setProperty(updates, 'system.attributes.hp.max', hp);
    genericUtils.setProperty(updates, 'system.attributes.hp.value', hp);
}
export const splinteredSummons = {
    name: 'Splintered Summons',
    version: '2.2.0',
    rules: '2024',
    roll: [
        {
            pass: 'actorPreTargeting',
            macro: prompt,
            priority: 200
        }
    ],
    summon: [
        {
            pass: 'actorPreCreate',
            macro: split,
            priority: 900 // halve hp after other changes
        }
    ],
    config: {
        school: {
            default: ['con'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.SummonModifier.SpellSchools.Label',
            get options() { return constants.spellSchoolOptions; }
        }
    }
};
