import {documentUtils, effectUtils, genericUtils, itemUtils, rollUtils} from '../../../proxy.mjs';
async function landed({document: effect}) {
    const actor = effectUtils.getActor(effect);
    const item = effectUtils.getOriginActivitySync(effect)?.item;
    if (!actor || !item) return;
    const {roll} = await rollUtils.rollDice('1d12', {document: actor, message: true, flavor: item.name});
    const effectData = documentUtils.getEffectData(item, {identifier: 'wingsOfFlyingRecharge', duration: {value: roll.total * 3600, units: 'seconds'}});
    genericUtils.setProperty(effectData, 'flags.cat.wingsOfFlying', item.uuid);
    await effectUtils.createEffects(actor, [effectData]);
}
async function recharged({document: effect}) {
    const item = await fromUuid(effect.flags.cat?.wingsOfFlying);
    const activity = item && itemUtils.getActivityByIdentifier(item, 'fly');
    if (activity?.uses.spent) await documentUtils.update(activity, {'uses.spent': 0});
}
export const wingsOfFlying = {
    name: 'Wings of Flying',
    version: '2.2.2',
    rules: 'all',
    effect: [
        {
            pass: 'deleted',
            macro: landed,
            priority: 50
        }
    ]
};
export const wingsOfFlyingRecharge = {
    name: 'Wings of Flying: Recharging',
    version: wingsOfFlying.version,
    rules: wingsOfFlying.rules,
    effect: [
        {
            pass: 'deleted',
            macro: recharged,
            priority: 50
        }
    ]
};
