import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, documentUtils, Logging, queryUtils, rollUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
export async function arcaneWardHelper({document: item, ditem, projectedWardActivity, token, targetToken}) {
    if (!ditem.isHit || actorUtils.hasAntimagic(item.actor) || actorUtils.hasAntimagic(targetToken?.actor)) return;
    const temp = ditem.oldTempHP * automationUtils.getConfigValue(item, 'tempFirst');
    const hpDamage = ditem.totalDamage - temp;
    if (hpDamage <= 0) return;
    const uses = item.system.uses.value;
    if (!uses) return;
    const absorbed = Math.min(hpDamage, uses);
    let rollItem = item;
    if (projectedWardActivity) {
        if (targetToken.disposition !== token.disposition) return;
        const range = activityUtils.getRange(projectedWardActivity, {token});
        if (!targetToken.object || !tokenUtils.isWithinDistance(token, targetToken, range))
            return Logging.addMacroWarning('chris-premades', 'projected-ward', `Projected Ward skipped a target that is out of range or has no placed token. (item) ${projectedWardActivity.uuid}, (self) ${token.uuid}, (target) ${targetToken.uuid} (range) ${range}`);
        const selection = await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Legacy.ArcaneWard.Protect', {tokenName: targetToken.name}), {userId: queryUtils.firstOwner(token.actor, true)});
        if (!selection) return;
        rollItem = projectedWardActivity.item;
    }
    const options = rollItem === item ? {activityIdentifier: 'spend-hp'} : undefined;
    if (!await workflowUtils.completeItemUse(rollItem, [targetToken], {config: {scaling: absorbed - 1}, options})) return;
    workflowUtils.modifyDamageAppliedFlat(ditem, -absorbed);
}
async function addWardHP({document: activity, workflow}) {
    if (!activity.item.system.uses.spent) return;
    if (workflow.item.type !== 'spell') return;
    if (workflowUtils.isSustainedRoll(workflow)) return;
    if (workflow.item.system.school !== automationUtils.getConfigValue(activity.item, 'school')) return;
    let level = workflowUtils.getCastLevel(workflow);
    if (!activity.item.flags['chris-premades']?.arcaneWard?.alreadyUsed) {
        await documentUtils.setFlag(activity.item, 'chris-premades', 'arcaneWard.alreadyUsed', true);
        level = Math.min(rollUtils.rollDiceSync(activity.consumption.scaling.max, {document: activity}).total || 999, 999);
    }
    if (level) await workflowUtils.completeActivityUse(activity, [], {config: {scaling: level - 1}});
}
async function longRest({document: item}) {
    await documentUtils.setFlag(item, 'chris-premades', 'arcaneWard.alreadyUsed', false);
}
async function clearUsesOnCreate({document: item}) {
    await documentUtils.update(item, {'system.uses.spent': item.system.uses.max});
}
export const arcaneWard = {
    name: 'Arcane Ward',
    version: '2.2.0',
    rules: 'all',
    roll: [
        {
            pass: 'targetDamageComplete',
            macro: arcaneWardHelper,
            priority: 50
        }
    ],
    item: ['created', 'medkit', 'munched'].map(pass => ({
        pass, macro: clearUsesOnCreate, priority: 50
    })),
    rest: [
        {
            pass: 'actorLong',
            macro: longRest,
            priority: 50
        }
    ],
    config: {
        tempFirst: {
            default: false,
            type: 'checkbox',
            label: 'CHRISPREMADES.Macros.Legacy.ArcaneWard.TempHP',
            category: 'homebrew'
        },
        school: {
            default: 'abj',
            type: 'select',
            get options() { return constants.spellSchoolOptions; },
            label: 'CHRISPREMADES.Config.SpellSchool',
            category: 'mechanics'
        }
    }
};
export const arcaneWardAddHP = {
    rules: arcaneWard.rules,
    version: arcaneWard.version,
    roll: [
        {
            pass: 'actorRollFinished',
            macro: addWardHP,
            priority: 50
        }
    ]
};
