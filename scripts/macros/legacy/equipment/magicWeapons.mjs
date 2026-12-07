import {actorUtils, activityUtils, dialogUtils, documentUtils, itemUtils, Logging, queryUtils, rollUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
function slewTarget(workflow) {
    const [entry] = workflow.damageList ?? [];
    return workflow.hitTargets.count === 1 && entry && !entry.newHP && entry.oldHP ? entry : undefined;
}
function magicApplies(item, workflow) {
    return itemUtils.getEquipmentState(item) && !workflow.hitTargets.documents.some(token => actorUtils.hasAntimagic(token.actor));
}
async function bloodSpearKill({document: item, workflow}) {
    if (!slewTarget(workflow) || !magicApplies(item, workflow)) return;
    const {roll} = await rollUtils.rollDice('2d6', {document: workflow.actor, message: true, flavor: workflow.item.name});
    await workflowUtils.applyDamage([workflow.token.document], roll.total, 'temphp');
}
async function crystalHeal({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.type !== 'attack' || workflow.hitTargets.count !== 1 || !item.system.uses.value || !magicApplies(item, workflow)) return;
    const radiant = workflow.damageList?.[0]?.calculatedDamages?.filter(detail => detail.type === 'radiant').reduce((total, detail) => total + detail.value, 0);
    const heal = itemUtils.getActivityByIdentifier(item, 'crystal-blade-heal');
    if (!radiant) return;
    if (!heal) return Logging.addMacroWarning(source, identifier, `Crystal Blade skipped healing because the crystal-blade-heal activity is missing. (item) ${item.uuid}`);
    if (!await dialogUtils.confirmUseItem(heal)) return;
    await workflowUtils.syntheticActivityDataRoll(activityUtils.getDamageModifiedActivityData(heal, String(radiant)), item, [workflow.token.document]);
}
async function crystalLight({document: item, activity}) {
    const lights = {'crystal-blade-bright': 'crystalBladeBright', 'crystal-blade-dim': 'crystalBladeDim'};
    if (!lights[activity.identifier]) return;
    const current = Object.values(lights).map(identifier => actorUtils.getEffectByIdentifier(item.actor, identifier)).find(Boolean);
    if (!current) return;
    await documentUtils.deleteDocument(current);
    if (current.flags.cat.identifier === lights[activity.identifier]) return true;
}
async function dragonsWrathBurst({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.type !== 'attack' || workflow.hitTargets.count !== 1 || workflow.d20AttackRoll !== 20 || !magicApplies(item, workflow)) return;
    const burst = itemUtils.getActivityByIdentifier(item, 'dragons-wrath-critical');
    const target = workflow.hitTargets.documents[0];
    if (!target.object) return;
    const nearby = tokenUtils.findNearby(target, 5, {disposition: 'ally'}).filter(token => token.actor);
    if (!nearby.length) return;
    if (!burst) return Logging.addMacroWarning(source, identifier, `Dragon's Wrath Weapon skipped the critical burst because the dragons-wrath-critical activity is missing. (item) ${item.uuid}`);
    await workflowUtils.syntheticActivityRoll(burst, nearby, {consumeResources: false});
}
async function grovelthrashDamage({document: item, workflow}) {
    if (workflow.activity.type !== 'attack' || workflow.hitTargets.count !== 1) return;
    if (documentUtils.getIdentifier(item) === 'grovelthrash-exalted' && actorUtils.isBloodied(workflow.actor)) await workflowUtils.bonusDamage(workflow, '2d6', {damageType: 'bludgeoning'});
    if (!await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Legacy.Grovelthrash.Damage'))) return;
    await workflowUtils.bonusDamage(workflow, '2d6', {damageType: 'bludgeoning'});
    const {roll} = await rollUtils.rollDice('1d6', {document: workflow.actor, message: true, flavor: item.name});
    await workflowUtils.applyDamage([workflow.token.document], roll.total, 'psychic');
}
async function grovelthrashReaction({document: item, macroClass: {identifier, source}, targetToken: token, workflow, ditem}) {
    if (!ditem.newHP || !workflow.token || !token.object) return;
    if (!item.system.uses.value || actorUtils.hasUsedReaction(item.actor)) return Logging.addMacroWarning(source, identifier, `Grovelthrash skipped the reaction with no uses left or a spent reaction. (item) ${item.uuid}, (attacker) ${workflow.token.document.uuid}`);
    if (!tokenUtils.isWithinDistance(token, workflow.token.document, 30) || !tokenUtils.canSee(token, workflow.token.document)) return Logging.addMacroWarning(source, identifier, `Grovelthrash skipped an attacker out of range or out of sight. (item) ${item.uuid}, (self) ${token.uuid}, (attacker) ${workflow.token.document.uuid} (range) 30`);
    const dealt = ditem.calculatedDamages.reduce((total, detail) => total + detail.value, 0);
    const reaction = itemUtils.getActivityByIdentifier(item, 'grovelthrash-reaction');
    if (!dealt) return;
    if (!reaction) return Logging.addMacroWarning(source, identifier, `Grovelthrash skipped the reaction because the grovelthrash-reaction activity is missing. (item) ${item.uuid}`);
    if (!await dialogUtils.confirmUseItem(item, {userId: queryUtils.firstOwner(item.actor, true)})) return;
    await workflowUtils.syntheticActivityDataRoll(activityUtils.getDamageModifiedActivityData(reaction, String(dealt)), item, [workflow.token.document], {consumeResources: true});
    await actorUtils.setReactionUsed(item.actor);
}
function ruinsWakeReaction({document: item, workflow}) {
    if (workflow.activity.identifier !== 'ruins-wake-reaction') return;
    workflow.tracker.advantage.add('ruins-wake', item.name);
}
async function ruinsWakeKill({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.type !== 'attack') return;
    const entry = slewTarget(workflow);
    const heal = itemUtils.getActivityByIdentifier(item, 'ruins-wake-heal');
    if (!entry) return;
    if (!heal?.uses.value) return Logging.addMacroWarning(source, identifier, `Ruin's Wake skipped healing because the ruins-wake-heal activity is missing or has no uses left. (item) ${item.uuid}`);
    if (!await dialogUtils.confirmUseItem(heal)) return;
    await workflowUtils.syntheticActivityDataRoll(activityUtils.getDamageModifiedActivityData(heal, String(Math.floor(entry.totalDamage))), item, [workflow.token.document], {consumeResources: true});
}
export const bloodSpear = {
    name: 'Blood Spear',
    version: '2.1.12',
    rules: '2014',
    roll: [{pass: 'itemRollFinished', macro: bloodSpearKill, priority: 50}]
};
export const crystalBlade = {
    name: 'Crystal Blade',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'itemPreTargeting', macro: crystalLight, priority: 50},
        {pass: 'itemRollFinished', macro: crystalHeal, priority: 50}
    ]
};
export const dragonsWrath = {
    name: 'Dragon\'s Wrath Weapon',
    version: '2.1.13',
    rules: '2014',
    roll: [{pass: 'itemRollFinished', macro: dragonsWrathBurst, priority: 50}]
};
export const grovelthrash = {
    name: 'Grovelthrash',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'itemDamageRollComplete', macro: grovelthrashDamage, priority: 50},
        {pass: 'targetDamageComplete', macro: grovelthrashReaction, priority: 50}
    ]
};
export const ruinsWake = {
    name: 'Ruin\'s Wake',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'itemAttackRollConfig', macro: ruinsWakeReaction, priority: 50},
        {pass: 'itemRollFinished', macro: ruinsWakeKill, priority: 50}
    ]
};
