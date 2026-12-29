import {actorUtils, automationUtils, documentUtils, effectUtils, genericUtils} from '../../../proxy.mjs';
function getLight(item, hood = false) {
    return actorUtils.getEffects(item.actor).find(effect => effect.flags['chris-premades']?.lightSource?.item === item.uuid && !!effect.flags['chris-premades'].lightSource.hood === hood);
}
async function spend(item) {
    if (item.system.quantity > 1) await documentUtils.update(item, {'system.quantity': item.system.quantity - 1});
    else await documentUtils.deleteDocument(item);
}
function isDirectional(effectData) {
    return effectData.system.changes.some(change => change.key === 'token.light.angle');
}
function facing(origin, destination) {
    const dx = destination.x - origin.x;
    const dy = destination.y - origin.y;
    if (!dx && !dy) return;
    return Math.normalizeDegrees(Math.toDegrees(Math.atan2(dy, dx)) - 90);
}
async function faceLastMove(token) {
    const history = token?.movementHistory ?? [];
    const destination = history.at(-1);
    const origin = destination && history.findLast(waypoint => waypoint.x !== destination.x || waypoint.y !== destination.y);
    const rotation = origin && facing(origin, destination);
    if (rotation !== undefined) await documentUtils.update(token, {rotation});
}
async function light(item, workflow) {
    if (getLight(item)) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.LightSource.AlreadyLit', {type: 'info', format: {item: item.name}});
        return;
    }
    const config = automationUtils.getConfigValues(item, ['fuel', 'burnTime', 'autoFace']);
    let remaining = item.flags['chris-premades']?.lightSource?.remaining ?? 0;
    if (remaining <= 0) {
        if (config.fuel) {
            const fuel = config.fuel.split(',').map(identifier => actorUtils.getItemByIdentifier(item.actor, identifier.trim())).find(fuelItem => fuelItem?.system.quantity);
            if (!fuel) {
                genericUtils.notify('CHRISPREMADES.Macros.Modern.LightSource.NoFuel', {type: 'warn', format: {item: item.name}});
                return;
            }
            await spend(fuel);
        }
        remaining = config.burnTime;
    }
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'lightSource');
    if (!sourceEffect) return;
    const effectData = documentUtils.getEffectData(workflow.activity, {id: sourceEffect.id, duration: remaining ? {value: remaining, units: 'seconds'} : undefined});
    genericUtils.setProperty(effectData, 'flags.chris-premades.lightSource.item', item.uuid);
    await effectUtils.createEffects(item.actor, [effectData]);
    if (config.autoFace && isDirectional(effectData)) await faceLastMove(workflow.token?.document);
}
async function hood(item, workflow) {
    const lit = getLight(item);
    if (!lit) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.LightSource.NotLit', {type: 'info'});
        return;
    }
    const hooded = getLight(item, true);
    if (hooded) {
        await documentUtils.deleteDocument(hooded);
        return;
    }
    const sourceEffect = documentUtils.getEffectByIdentifier(item, 'lightSourceHood');
    if (!sourceEffect) return;
    const effectData = documentUtils.getEffectData(workflow.activity, {id: sourceEffect.id, parentEntity: lit});
    genericUtils.setProperty(effectData, 'flags.chris-premades.lightSource', {item: item.uuid, hood: true});
    await effectUtils.createEffects(item.actor, [effectData]);
}
async function use({document: item, workflow}) {
    const identifier = workflow.activity.identifier;
    if (identifier === 'light') await light(item, workflow);
    else if (identifier === 'hood') await hood(item, workflow);
    else if (identifier === 'extinguish') {
        const lit = getLight(item);
        if (lit) await documentUtils.deleteDocument(lit);
    }
}
async function burnedOut({document: effect}) {
    const data = effect.flags['chris-premades']?.lightSource;
    if (!data || data.hood || !effect.duration.value) return;
    const item = fromUuidSync(data.item, {strict: false});
    if (!item?.actor) return;
    const remaining = Math.max(0, Math.floor(effect.duration.secondsRemaining ?? 0));
    if (remaining > 0) {
        await documentUtils.update(item, {'flags.chris-premades.lightSource.remaining': remaining});
        return;
    }
    const fueled = automationUtils.getConfigValue(item, 'fuel');
    if (!fueled && item.system.quantity <= 1) {
        await documentUtils.deleteDocument(item);
        return;
    }
    await documentUtils.update(item, {'flags.chris-premades.lightSource.-=remaining': null, ...(!fueled && {'system.quantity': item.system.quantity - 1})});
}
async function turned({document: effect, token, origin}) {
    if (!token || !origin || !isDirectional(effect)) return;
    const item = fromUuidSync(effect.flags['chris-premades']?.lightSource?.item, {strict: false});
    if (!item || !automationUtils.getConfigValue(item, 'autoFace')) return;
    const rotation = facing(origin, token);
    if (rotation !== undefined && rotation !== token.rotation) await documentUtils.update(token, {rotation});
}
function sourceConfig(fuel, burnTime) {
    return {
        fuel: {
            default: fuel,
            type: 'text',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Modern.LightSource.Fuel.Hint',
            category: 'homebrew'
        },
        burnTime: {
            default: burnTime,
            type: 'number',
            label: 'CHRISPREMADES.Config.DurationSeconds',
            hint: 'CHRISPREMADES.Macros.Modern.LightSource.BurnTime.Hint',
            category: 'homebrew'
        }
    };
}
export const lightSource = {
    name: 'Light Source',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: sourceConfig('oil, oil-flask', 21600)
};
export const lightSourceBullseye = {
    ...lightSource,
    config: {
        ...lightSource.config,
        autoFace: {
            default: true,
            type: 'checkbox',
            label: 'CHRISPREMADES.Macros.Modern.LightSource.AutoFace.Label',
            hint: 'CHRISPREMADES.Macros.Modern.LightSource.AutoFace.Hint',
            category: 'behavior'
        }
    }
};
export const lightSourceSelf = {
    ...lightSource,
    config: sourceConfig('', 3600)
};
export const lightSourceEffect = {
    name: 'Light Source: Light',
    version: lightSource.version,
    rules: lightSource.rules,
    effect: [
        {
            pass: 'deleted',
            macro: burnedOut,
            priority: 50
        }
    ],
    move: [
        {
            pass: 'actorMoved',
            macro: turned,
            priority: 50
        }
    ]
};
