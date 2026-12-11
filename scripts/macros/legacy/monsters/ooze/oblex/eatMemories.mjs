import {actorUtils, documentUtils, effectUtils, workflowUtils} from '../../../../../proxy.mjs';
const dice = [4, 6, 8, 10, 12];
const immune = ['construct', 'ooze', 'plant', 'undead'];
async function early({document: activity, workflow}) {
    for (const target of workflow.targets.documents) {
        if (target.actor && immune.includes(actorUtils.typeOrRace(target.actor))) workflowUtils.grantRollModifier(workflow, 'succeed', target.id, 'eat-memories', activity.item.name);
    }
}
function drainData(item, die) {
    const value = '-1d' + die;
    return {
        name: item.name + ' (d' + die + ')',
        img: item.img,
        origin: item.uuid,
        system: {changes: ['system.rolls.attack.bonus', 'system.rolls.ability.check.bonus'].map(key => ({key, type: 'add', value, priority: 20}))},
        duration: {expiry: 'shortRest'},
        flags: {cat: {identifier: 'memory-drained', memoryDie: die}}
    };
}
function memoryData(item, actor) {
    const languages = Array.from(actor.system.traits.languages?.value ?? []).map(value => ({key: 'system.traits.languages.value', type: 'add', value, priority: 20}));
    const skills = Object.entries(actor.system.skills ?? {}).filter(([, skill]) => skill.value >= 1).map(([id]) => ({key: 'system.skills.' + id + '.value', type: 'upgrade', value: '1', priority: 20}));
    if (!languages.length && !skills.length) return;
    return {name: item.name + ': ' + actor.name, img: item.img, origin: item.uuid, system: {changes: [...languages, ...skills]}, flags: {cat: {identifier: 'eaten-memories', memorySource: actor.uuid}}};
}
async function drain({document: activity, workflow}) {
    const eaten = new Set(activity.actor.effects.map(effect => effect.flags.cat?.memorySource).filter(Boolean));
    const memories = workflow.failedSaves.documents.filter(target => !eaten.has(target.actor.uuid)).map(target => memoryData(activity.item, target.actor)).filter(Boolean);
    if (memories.length) await effectUtils.createEffects(activity.actor, memories);
    for (const target of workflow.failedSaves.documents) {
        const existing = actorUtils.getEffectByIdentifier(target.actor, 'memory-drained');
        const next = existing ? dice[dice.indexOf(existing.flags.cat.memoryDie) + 1] : 4;
        if (existing) await documentUtils.deleteDocument(existing);
        const effectData = next ? drainData(activity.item, next) : {name: activity.item.name, img: activity.item.img, origin: activity.item.uuid, statuses: ['unconscious'], duration: {value: 3600, units: 'seconds'}};
        await effectUtils.createEffects(target.actor, [effectData]);
    }
}
const roll = [
    {
        pass: 'activityPreambleComplete',
        macro: early,
        priority: 50
    },
    {
        pass: 'activityRollFinished',
        macro: drain,
        priority: 50
    }
];
export const adultOblexEatMemories = {
    name: 'Eat Memories',
    version: '2.1.14',
    rules: '2014',
    monsterIdentifier: 'adult-oblex',
    roll
};
export const elderOblexEatMemories = {...adultOblexEatMemories, monsterIdentifier: 'elder-oblex'};
