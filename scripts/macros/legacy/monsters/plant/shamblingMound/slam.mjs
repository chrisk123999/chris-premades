import {actorUtils, dialogUtils, documentUtils, effectUtils, itemUtils, queryUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function late({document: activity, token, workflow}) {
    const target = workflow.hitTargets.first()?.document;
    if (!token || !target?.actor || workflow.hitTargets.size !== 1) return;
    const markers = documentUtils.getEffectByIdentifier(target.actor, 'shamblingMoundSlam', {multiple: true}).filter(effect => effect.origin === activity.uuid);
    const combat = game.combat;
    const marker = markers.find(effect => !combat || (effect.start.round === combat.round && effect.start.turn === combat.turn));
    for (const stale of markers.filter(effect => effect !== marker)) await documentUtils.deleteDocument(stale);
    if (!marker) {
        const effectData = documentUtils.getBaseEffectData(activity, {
            name: activity.item.name,
            img: activity.item.img,
            origin: activity.uuid,
            identifier: 'shamblingMoundSlam',
            duration: {value: null, units: 'seconds', expiry: 'sourceEnd'}
        });
        await effectUtils.createEffects(target.actor, [effectData]);
        return;
    }
    await documentUtils.deleteDocument(marker);
    if (actorUtils.getSize(target.actor) > CONFIG.DND5E.actorSizes.med.numerical) return;
    await tokenUtils.grapple(token, target, {rules: '2014', contest: false, flatDC: 14});
    if (!target.actor.statuses.has('grappled')) return;
    const engulf = itemUtils.getActivityByIdentifier(actorUtils.getItemByIdentifier(workflow.actor, 'engulf'), 'engulf');
    if (!engulf) return;
    if (!await dialogUtils.confirmUseItem(engulf.item, {userId: queryUtils.firstOwner(workflow.actor, true)})) return;
    await workflowUtils.syntheticActivityRoll(engulf, [target]);
}
export const shamblingMoundSlam = {
    name: 'Slam',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'shambling-mound',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ]
};
