import {activityUtils, automationUtils, constants, dialogUtils, Logging, rollUtils, workflowUtils} from '../../../../../proxy.mjs';
async function maxmimize({document: activity, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.hasAttack && !workflow.hitTargets.count) return;
    const types = automationUtils.getConfigValue(activity.item, 'types');
    const rolls = workflow.damageRolls.filter(r => !types.length || types.includes(r.options.type));
    if (!rolls.length) return;
    if (!activity.canUse || !activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Destructive Wrath skipped with no uses remaining. (activity) ${activity.uuid}, (item) ${workflow.item.uuid}`);
    if (!await dialogUtils.confirm('COMMON.Confirm', _loc('CAT.Dialog.UseOn', {
        document: activity.item.name,
        target: workflow.item.name
    }) + `<br><b>${_loc('DND5E.DamageRoll')}:</b> ${rolls.map(r => r.formula).join(' + ')}`)) return;
    if (!await workflowUtils.syntheticActivityRoll(activity)) return;
    await workflow.setDamageRolls(await Promise.all(workflow.damageRolls.map(r => {
        if (types.length && !types.includes(r.options.type)) return r;
        return rollUtils.maximizeRoll(r);
    })));
}
export const destructiveWrath = {
    name: 'Channel Divinity: Destructive Wrath',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'actorDamageRollComplete',
            macro: maxmimize,
            priority: 200
        }
    ],
    config: {
        types: {
            default: ['lightning', 'thunder'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Common.DamageType.Hint',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
