import {actorUtils, documentUtils, effectUtils, genericUtils, workflowUtils} from '../../../../../proxy.mjs';
const dice = [4, 6, 8, 10, 12];
const immune = ['construct', 'ooze', 'plant', 'undead'];
async function early({document: activity, workflow}) {
    for (const target of workflow.targets.documents) {
        if (target.actor && immune.includes(actorUtils.typeOrRace(target.actor))) workflowUtils.grantRollModifier(workflow, 'succeed', target.id, 'eat-memories', activity.item.name);
    }
}
function drainData(item, die) {
    const value = '-1d' + die;
    const effectData = documentUtils.getEffectData(item, {identifier: 'memory-drained', changeValues: {'system.rolls.attack.bonus': value, 'system.rolls.ability.check.bonus': value}});
    effectData.name += ' (d' + die + ')';
    genericUtils.setProperty(effectData, 'flags.cat.memoryDie', die);
    return effectData;
}
function memoryData(item, actor) {
    const languages = Array.from(actor.system.traits.languages?.value ?? []).map(value => ({key: 'system.traits.languages.value', type: 'add', value, priority: 20}));
    const skills = Object.entries(actor.system.skills ?? {}).filter(([, skill]) => skill.value >= 1).map(([id]) => ({key: 'system.skills.' + id + '.value', type: 'upgrade', value: '1', priority: 20}));
    if (!languages.length && !skills.length) return;
    const effectData = documentUtils.getEffectData(item, {identifier: 'eaten-memories', changes: [...languages, ...skills]});
    effectData.name += ': ' + actor.name;
    genericUtils.setProperty(effectData, 'flags.cat.memorySource', actor.uuid);
    return effectData;
}
async function drain({document: activity, workflow}) {
    const eaten = new Set(activity.actor.effects.map(effect => effect.flags.cat?.memorySource).filter(Boolean));
    const memories = workflow.failedSaves.documents.filter(target => !eaten.has(target.actor.uuid)).map(target => memoryData(activity.item, target.actor)).filter(Boolean);
    if (memories.length) await effectUtils.createEffects(activity.actor, memories);
    for (const target of workflow.failedSaves.documents) {
        const existing = actorUtils.getEffectByIdentifier(target.actor, 'memory-drained');
        const next = existing ? dice[dice.indexOf(existing.flags.cat.memoryDie) + 1] : 4;
        if (existing) await documentUtils.deleteDocument(existing);
        const effectData = next ? drainData(activity.item, next) : documentUtils.getEffectData(activity.item, {identifier: 'eatMemoriesUnconscious'});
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
    version: '2.2.2',
    rules: '2014',
    monsterIdentifier: 'adult-oblex',
    roll
};
export const elderOblexEatMemories = {...adultOblexEatMemories, monsterIdentifier: 'elder-oblex'};
