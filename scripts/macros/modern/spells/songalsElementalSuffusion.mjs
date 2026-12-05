import {activityUtils, actorUtils, dialogUtils, documentUtils, effectUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
const damageTypes = ['acid', 'cold', 'fire', 'lightning', 'thunder'];
async function pulse(item, token, atLevel) {
    const activity = itemUtils.getActivityByIdentifier(item, 'songals-elemental-suffusion-pulse');
    if (!token) return;
    if (!activity) return Logging.addMacroWarning('chris-premades', 'songals-elemental-suffusion', `Songal's Elemental Suffusion skipped the pulse because the pulse activity is missing. (item) ${item.uuid}`);
    const userId = queryUtils.firstOwner(item.actor, true);
    const nearby = tokenUtils.findNearby(token, 15);
    if (!nearby.length) return;
    const preselected = Object.fromEntries(nearby.map(target => [target.id, tokenUtils.isEnemy(token, target)]));
    const selection = await dialogUtils.selectTargetDialog(item.name, 'CHRISPREMADES.Macros.Modern.SongalsElementalSuffusion.Select', nearby, {type: 'multiple', preselected, skipDeadAndUnconscious: false, userId});
    const targets = selection?.result ?? [];
    if (!targets.length) return;
    const damageType = await dialogUtils.selectDamageType(damageTypes, item.name, 'CHRISPREMADES.Macros.Modern.SongalsElementalSuffusion.Damage', {userId});
    if (!damageType) return;
    const activityData = activityUtils.getDamageModifiedActivityData(activity, '2d6', {types: [damageType]});
    await workflowUtils.syntheticActivityDataRoll(activityData, item, targets, {atLevel, userId, consumeResources: false, spellSlot: false});
}
async function cast({macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier === 'songals-elemental-suffusion-pulse' || !workflow.token) return;
    const item = workflow.item;
    const userId = queryUtils.firstOwner(workflow.actor, true);
    const resistance = await dialogUtils.selectDamageType(damageTypes, item.name, 'CHRISPREMADES.Macros.Modern.SongalsElementalSuffusion.Resistance', {userId});
    if (!resistance) return;
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'songalsElementalSuffusion');
    const effectData = sourceEffect && documentUtils.getEffectData(workflow.activity, sourceEffect.id, {activityUuid: workflow.activity.uuid, concentrationItem: item, parentEntity: effectUtils.getConcentrationEffect(workflow.actor, item)});
    if (!effectData) return Logging.addMacroWarning(source, identifier, `Songal's Elemental Suffusion exited early because the songalsElementalSuffusion effect is missing from the item. (item) ${item.uuid}`);
    effectData.system.changes.find(change => change.key === 'system.traits.dr.value').value = resistance;
    const circle = workflow.activity.flags['chris-premades']?.circleSpell;
    const extra = (circle?.targets ?? []).map(uuid => fromUuidSync(uuid, {strict: false})).filter(token => token?.actor && token.actor !== workflow.actor).slice(0, Math.min(circle?.count ?? 0, 9));
    const tokens = [workflow.token.document, ...extra];
    for (const token of tokens) await effectUtils.createEffects(token.actor, [effectData]);
    for (const token of tokens) await pulse(item, token, workflow.castData.castLevel);
}
async function turnStart({document: effect, token}) {
    const level = effectUtils.getCastData(effect)?.castLevel;
    const item = effectUtils.getOriginActivitySync(effect)?.item;
    if (item) await pulse(item, token ?? actorUtils.getFirstToken(effect.parent), level || item.system.level);
}
export const songalsElementalSuffusion = {
    name: 'Songal\'s Elemental Suffusion',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {pass: 'itemRollFinished', macro: cast, priority: 50}
    ]
};
export const songalsElementalSuffusionTurn = {
    name: 'Songal\'s Elemental Suffusion: Turn Start',
    version: songalsElementalSuffusion.version,
    rules: songalsElementalSuffusion.rules,
    combat: [
        {pass: 'actorTurnStart', macro: turnStart, priority: 50}
    ]
};
