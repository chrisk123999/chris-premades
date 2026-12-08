import {actorUtils, dialogUtils, documentUtils, effectUtils, genericUtils, Logging, queryUtils, rollUtils, tokenUtils} from '../../../proxy.mjs';
import {spendHalfSpeed} from './prone.mjs';
function getEffect(actor, identifier) {
    return actor ? actorUtils.getEffects(actor).find(effect => effect.flags.cat?.identifier === identifier) : undefined;
}
async function check({activity, actor}) {
    const identifier = activity.identifier;
    if (!['mount', 'dismount', 'fall-off'].includes(identifier)) return;
    const mounted = getEffect(actor, 'mounted');
    if (identifier === 'mount' && mounted) {
        genericUtils.notify('CHRISPREMADES.Macros.All.Mount.AlreadyMounted', {type: 'info'});
        return true;
    }
    const mount = identifier === 'mount' ? game.user.targets.first()?.document : undefined;
    if (mount?.actor && mount.actor !== actor) {
        if (actorUtils.getSize(mount.actor) <= actorUtils.getSize(actor)) {
            genericUtils.notify('CHRISPREMADES.Macros.All.Mount.TooSmall', {type: 'warn', format: {mount: mount.name}});
            return true;
        }
        if (getEffect(mount.actor, 'ridden')) {
            genericUtils.notify('CHRISPREMADES.Macros.All.Mount.Occupied', {type: 'warn', format: {mount: mount.name}});
            return true;
        }
    }
    if (identifier !== 'mount' && !mounted) {
        genericUtils.notify('CHRISPREMADES.Macros.All.Mount.NotMounted', {type: 'info'});
        return true;
    }
    if (identifier === 'fall-off' || actorUtils.getSpeed(actor, 'max') > 0) return;
    genericUtils.notify('CHRISPREMADES.Macros.All.Mount.NoSpeed', {type: 'warn'});
    return true;
}
async function use({macroClass: {identifier: macroIdentifier, source}, workflow}) {
    const identifier = workflow.activity.identifier;
    const rider = workflow.token?.document;
    if (!rider) return Logging.addMacroWarning(source, macroIdentifier, `Mount skipped with no placed token. (activity) ${workflow.activity.uuid}`);
    if (identifier === 'dismount') {
        await dismount(rider, {cost: true});
        return;
    }
    if (identifier === 'fall-off') {
        await fallSave(rider);
        return;
    }
    if (identifier !== 'mount') return;
    const mount = workflow.targets.documents[0];
    if (!mount?.actor || mount === rider) return Logging.addMacroWarning(source, macroIdentifier, `Mount skipped with no valid mount targeted. (activity) ${workflow.activity.uuid} (rider) ${rider.uuid}`);
    const grid = rider.parent.grid.size;
    const center = mount.getCenterPoint();
    const destination = {x: Math.round(center.x - rider.width * grid / 2), y: Math.round(center.y - rider.height * grid / 2), elevation: mount.elevation, action: 'displace'};
    const moveOptions = {constrainOptions: {ignoreWalls: true, ignoreTokens: true}, cat: {movement: {follow: true}}};
    if (queryUtils.hasPermission(rider, game.user.id)) await rider.move([destination], moveOptions);
    else await queryUtils.query('moveToken', queryUtils.gmUser(), {uuid: rider.uuid, waypoints: [destination], options: moveOptions});
    await documentUtils.update(rider, {sort: mount.sort + 1, rotation: mount.rotation});
    const name = _loc('CHRISPREMADES.Macros.All.Mount.Mounted', {mount: mount.name});
    const [riderEffect] = await effectUtils.createEffects(rider.actor, [{
        name,
        img: workflow.item.img,
        origin: workflow.item.uuid,
        flags: {
            cat: {identifier: 'mounted', follow: {leader: mount.uuid, mode: 'ride'}, macros: {move: [{source: 'chris-premades', rules: 'all', identifier: 'mounted'}]}},
            'chris-premades': {mount: {token: mount.uuid}}
        }
    }]) ?? [];
    if (!riderEffect) return;
    const [mountEffect] = await effectUtils.createEffects(mount.actor, [{
        name: _loc('CHRISPREMADES.Macros.All.Mount.Ridden', {rider: rider.name}),
        img: workflow.item.img,
        origin: workflow.item.uuid,
        flags: {
            cat: {identifier: 'ridden', macros: {move: [{source: 'chris-premades', rules: 'all', identifier: 'ridden'}], effect: [{source: 'chris-premades', rules: 'all', identifier: 'ridden'}]}},
            'chris-premades': {mount: {rider: rider.uuid, partner: riderEffect.uuid}}
        }
    }]) ?? [];
    if (mountEffect) await documentUtils.makeDependent(riderEffect, [mountEffect]);
    await spendHalfSpeed(rider.actor, workflow.item.name, workflow.item.uuid);
}
async function dismount(rider, {cost, prone, choose = true} = {}) {
    const effect = getEffect(rider.actor, 'mounted');
    if (!effect) return;
    const mount = fromUuidSync(effect.flags['chris-premades']?.mount?.token, {strict: false});
    await documentUtils.deleteDocument(effect);
    if (mount && choose) {
        const range = (Math.max(mount.width, mount.height) * rider.parent.grid.distance) / 2 + 5;
        await tokenUtils.displaceToken(rider, {centerpoint: mount.getCenterPoint(), range, userId: queryUtils.firstOwner(rider, true)});
    }
    if (prone) await actorUtils.applyConditions(rider.actor, ['prone']);
    if (cost) await spendHalfSpeed(rider.actor, _loc('CHRISPREMADES.Macros.All.Mount.Dismounted'), effect.origin);
}
async function fallSave(rider) {
    const roll = await rollUtils.requestRoll(rider.actor, 'save', 'dex', {rollDC: 10});
    if (roll && roll.total >= 10) return;
    await dismount(rider, {prone: true});
}
async function removed({document: effect}) {
    const partner = fromUuidSync(effect.flags['chris-premades']?.mount?.partner, {strict: false});
    if (partner) await documentUtils.deleteDocument(partner);
}
async function riderMoved({document: effect, options}) {
    if (options?.cat?.movement?.follow) return;
    await documentUtils.deleteDocument(effect);
}
async function mountMoved({document: effect, options, action}) {
    if (options?.cat?.movement?.follow || action !== 'catForce') return;
    const rider = fromUuidSync(effect.flags['chris-premades']?.mount?.rider, {strict: false});
    if (rider?.actor) await fallSave(rider);
}
async function createActiveEffect(effect, _options, userId) {
    if (userId !== game.user.id || !effect.statuses.has('prone')) return;
    const actor = effect.parent instanceof Actor ? effect.parent : undefined;
    if (!actor) return;
    const riding = getEffect(actor, 'mounted');
    if (riding) {
        const rider = actorUtils.getFirstToken(actor);
        if (rider) await fallSave(rider);
        return;
    }
    const ridden = getEffect(actor, 'ridden');
    if (!ridden) return;
    const rider = fromUuidSync(ridden.flags['chris-premades'].mount.rider, {strict: false});
    if (!rider?.actor) return;
    const ownerId = queryUtils.firstOwner(rider, true);
    if (!actorUtils.hasUsedReaction(rider.actor) && await dialogUtils.confirm(effect.name, _loc('CHRISPREMADES.Macros.All.Mount.LandOnFeet', {mount: actor.name}), {userId: ownerId})) {
        await actorUtils.setReactionUsed(rider.actor);
        return await dismount(rider);
    }
    await dismount(rider, {prone: true});
}
export const mountHooks = {createActiveEffect};
export const mount = {
    name: 'Mount',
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
export const mounted = {
    name: 'Mount: Mounted',
    version: mount.version,
    rules: mount.rules,
    move: [
        {
            pass: 'actorMoved',
            macro: riderMoved,
            priority: 50
        }
    ]
};
export const ridden = {
    name: 'Mount: Ridden',
    version: mount.version,
    rules: mount.rules,
    move: [
        {
            pass: 'actorMoved',
            macro: mountMoved,
            priority: 50
        }
    ],
    effect: [
        {
            pass: 'deleted',
            macro: removed,
            priority: 50
        }
    ]
};
