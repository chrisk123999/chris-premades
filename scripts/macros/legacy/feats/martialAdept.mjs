import {actorUtils, genericUtils} from '../../../proxy.mjs';
import {addItemEnchantment} from '../../generic/itemEnchantment.mjs';
const identifier = 'martial-adept-pool';
const pools = ['martial-adept', 'fighting-style-superior-technique'];
function consumptionChanges(maneuver, primary) {
    return Object.values(maneuver._source.system.activities).filter(activity => activity.consumption.targets.some(target => target.target === 'feat:superiority-dice')).map(activity => ({
        key: 'system.activities.' + activity._id + '.consumption.targets',
        type: 'override',
        value: genericUtils.duplicate(activity.consumption.targets).map(target => target.target === 'feat:superiority-dice' ? {...target, target: 'feat:' + primary} : target),
        phase: 'initial',
        priority: 20
    }));
}
function poolChanges(pool, primary) {
    const changes = Object.values(pool._source.system.activities).filter(activity => activity.consumption.targets.some(target => target.type === 'itemUses')).map(activity => ({
        key: 'system.activities.' + activity._id + '.consumption.targets',
        type: 'override',
        value: genericUtils.duplicate(activity.consumption.targets).map(target => target.type === 'itemUses' ? {...target, target: 'feat:' + primary} : target),
        phase: 'initial',
        priority: 20
    }));
    return [...changes, {key: 'system.uses.max', type: 'override', value: '', phase: 'initial', priority: 20}, {key: 'system.uses.recovery', type: 'override', value: [], phase: 'initial', priority: 20}];
}
function maxChanges(count) {
    return count ? [{key: 'system.uses.max', type: 'override', value: '{} + ' + count, phase: 'initial', priority: 20}] : [];
}
async function sync({document: item}) {
    const actor = item.actor;
    if (!actor) return;
    const owned = pools.map(pool => actorUtils.getItemByIdentifier(actor, pool)).filter(Boolean);
    const dice = actorUtils.getItemByIdentifier(actor, 'superiority-dice');
    const primary = dice ? undefined : owned[0];
    for (const maneuver of actor.items.filter(candidate => candidate.system.type?.subtype === 'maneuver')) await addItemEnchantment(primary, maneuver, identifier, {changes: primary ? consumptionChanges(maneuver, primary.system.identifier) : []});
    const target = dice ?? primary;
    for (const pool of owned) if (pool !== primary) await addItemEnchantment(target, pool, identifier, {changes: target ? poolChanges(pool, target.system.identifier) : []});
    if (dice) await addItemEnchantment(owned[0], dice, identifier, {changes: maxChanges(owned.length)});
    else if (primary) await addItemEnchantment(owned[1], primary, identifier, {changes: maxChanges(owned.length - 1)});
}
const item = [
    {
        pass: 'created',
        macro: sync,
        priority: 50
    },
    {
        pass: 'medkit',
        macro: sync,
        priority: 50
    },
    {
        pass: 'munched',
        macro: sync,
        priority: 50
    },
    {
        pass: 'deleted',
        macro: sync,
        priority: 50
    }
];
export const martialAdept = {
    name: 'Martial Adept',
    version: '2.2.0',
    rules: '2014',
    item
};
export const martialAdeptPool = {
    name: 'Martial Adept: Pool',
    version: '2.2.0',
    rules: '2014',
    item: [item[0], item[3]]
};
