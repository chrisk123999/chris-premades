import {actorUtils, automationUtils, dialogUtils, genericUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
export async function transferHalfDamage(ditem, wearerToken, guardianToken, maxDistance, {identifier, source}, {roundDown = false} = {}) {
    if (!wearerToken.object || !guardianToken.object || !tokenUtils.isWithinDistance(wearerToken, guardianToken, maxDistance, {wallsBlock: false, checkCover: false})) return Logging.addMacroWarning(source, identifier, `Bound skipped damage transfer because the guardian is unplaced or out of range. (wearer) ${wearerToken.uuid}, (guardian) ${guardianToken.uuid} (range) ${maxDistance}`);
    const transfer = roundDown ? Math.floor(ditem.totalDamage / 2) : Math.ceil(ditem.totalDamage / 2);
    workflowUtils.setDamageItemDamage(ditem, roundDown ? transfer : ditem.totalDamage - transfer);
    await workflowUtils.applyDamage([guardianToken], transfer, 'none');
}
async function bind({document: item, workflow}) {
    if (workflow.activity.identifier !== 'bind') return;
    const actor = workflow.targets.documents[0]?.actor;
    if (!actor) return;
    await automationUtils.setConfigValue(item, 'target', actor.uuid);
    genericUtils.notify('CHRISPREMADES.Macros.Modern.ShieldGuardian.Bound', {format: {name: actor.name}});
}
async function damaged({document: item, ditem, macroClass, targetToken}) {
    if (!ditem.isHit || ditem.totalDamage <= 0 || targetToken.actor?.uuid !== automationUtils.getConfigValue(item, 'target')) return;
    const guardianToken = actorUtils.getFirstToken(item.actor);
    if (guardianToken) await transferHalfDamage(ditem, targetToken, guardianToken, automationUtils.getConfigValue(item, 'distance'), macroClass);
}
async function protect({document: item, macroClass: {identifier, source}, workflow}) {
    if (!workflow.attackRoll || workflow.attackRoll.isCritical || !workflowUtils.isAttackType(workflow, 'attack')) return;
    const bound = actorUtils.getItemByIdentifier(item.actor, 'bound');
    const wearerUuid = bound && automationUtils.getConfigValue(bound, 'target');
    const wearer = wearerUuid && workflow.targets.documents.find(token => token.actor?.uuid === wearerUuid);
    if (!wearer || workflow.attackTotal < wearer.actor.system.attributes.ac.value) return;
    const token = actorUtils.getFirstToken(item.actor);
    if (!token || (token.inCombat && actorUtils.hasUsedReaction(item.actor)) || !wearer.object || !tokenUtils.isWithinDistance(token, wearer, 5)) return Logging.addMacroWarning(source, identifier, `Shield Guardian skipped Protect with no placed token, a spent reaction, or the wearer out of range. (item) ${item.uuid}, (wearer) ${wearer.uuid} (range) 5`);
    const userId = queryUtils.firstOwner(item.actor, true);
    if (!await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Modern.ShieldGuardian.Protect', {item: item.name, name: wearer.name}), {userId})) return;
    await workflowUtils.syntheticItemRoll(item, [wearer], {userId});
    if (token.inCombat) await actorUtils.setReactionUsed(item.actor);
    workflowUtils.addTargetAC(workflow, wearer.actor, 5);
}
export const shieldGuardianBound = {
    name: 'Bound',
    version: '2.2.1',
    rules: '2024',
    monsterIdentifier: 'shield-guardian',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: bind,
            priority: 50
        },
        {
            pass: 'sceneDamageFlatReductions',
            macro: damaged,
            priority: 250,
            canOverlap: true
        }
    ],
    config: {
        target: {
            default: '',
            type: 'text',
            label: 'CHRISPREMADES.Macros.Modern.ShieldGuardian.Wearer',
            category: 'mechanics'
        },
        distance: {
            default: 60,
            type: 'number',
            label: 'CHRISPREMADES.Config.Distance',
            category: 'homebrew'
        }
    }
};
export const shieldGuardianProtection = {
    name: 'Protection',
    version: shieldGuardianBound.version,
    rules: shieldGuardianBound.rules,
    monsterIdentifier: shieldGuardianBound.monsterIdentifier,
    roll: [
        {
            pass: 'sceneAttackRoll',
            macro: protect,
            priority: 100,
            canOverlap: true
        }
    ]
};
