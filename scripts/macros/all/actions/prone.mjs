import {actorUtils, documentUtils, effectUtils, genericUtils} from '../../../proxy.mjs';
export async function spendHalfSpeed(actor, name, origin) {
    if (!actor.inCombat) return;
    const spent = actorUtils.getEffectByIdentifier(actor, 'half-speed-spent');
    if (spent) {
        await documentUtils.update(spent, {'system.changes': spent.system.toObject().changes.map(change => ({...change, value: 0}))});
        return;
    }
    await effectUtils.createEffects(actor, [{
        name,
        img: 'icons/skills/movement/feet-winged-boots-brown.webp',
        origin,
        duration: {value: 0, units: 'rounds', expiry: 'turnEnd'},
        system: {changes: [{key: 'system.attributes.movement.multiplier', type: 'multiply', value: 0.5, priority: 20, phase: 'initial'}]},
        flags: {cat: {identifier: 'half-speed-spent'}}
    }]);
}
async function check({activity, actor}) {
    if (activity.identifier !== 'stand-up') return;
    if (!actor.statuses.has('prone')) {
        genericUtils.notify('CHRISPREMADES.Macros.All.Prone.NotProne', {type: 'info'});
        return true;
    }
    if (actorUtils.getStatusSources(actor, ['prone'])?.some(effect => effect.flags['chris-premades']?.cannotStand)) {
        genericUtils.notify('CHRISPREMADES.Macros.All.Prone.CannotStand', {type: 'warn'});
        return true;
    }
    if (actorUtils.getSpeed(actor, 'max') > 0) return;
    genericUtils.notify('CHRISPREMADES.Macros.All.Prone.NoSpeed', {type: 'warn'});
    return true;
}
async function use({workflow}) {
    const actor = workflow.actor;
    if (workflow.activity.identifier === 'drop-prone') return await actorUtils.applyConditions(actor, ['prone']);
    if (workflow.activity.identifier !== 'stand-up') return;
    await Promise.all((actorUtils.getStatusSources(actor, ['prone']) ?? []).map(effect => documentUtils.deleteDocument(effect)));
    await spendHalfSpeed(actor, _loc('CHRISPREMADES.Macros.All.Prone.StoodUp'), workflow.item.uuid);
}
export const prone = {
    name: 'Prone',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemPreTargeting',
            macro: check,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
