import {automationUtils, dialogUtils, documentUtils, queryUtils} from '../../../proxy.mjs';
async function spend(item, content, type) {
    if (!item.system.uses.value || !automationUtils.getConfigValue(item, 'rollTypes').includes(type)) return false;
    if (!await dialogUtils.confirm(item.name, content, {userId: queryUtils.firstOwner(item.actor, true)})) return false;
    await documentUtils.update(item, {'system.uses.spent': item.system.uses.spent + 1});
    return true;
}
async function situational({document: item, config, options}, type) {
    if (config.advantage || options.advantage) return;
    if (!await spend(item, _loc('CHRISPREMADES.Macros.Modern.Lucky.Advantage', {uses: item.system.uses.value}), type)) return;
    options.advantage = true;
}
async function attack({document: item, workflow}) {
    if (!workflow.targets.count) return;
    if (!await spend(item, _loc('CHRISPREMADES.Macros.Modern.Lucky.Advantage', {uses: item.system.uses.value}), 'attack')) return;
    workflow.tracker.advantage.add('lucky', item.name);
}
async function attacked({document: item, workflow}) {
    if (!workflow.targets.count || workflow.actor === item.actor) return;
    if (!await spend(item, _loc('CHRISPREMADES.Macros.Modern.Lucky.Disadvantage', {attacker: workflow.token?.name ?? workflow.actor.name, uses: item.system.uses.value}), 'attacked')) return;
    workflow.tracker.disadvantage.add('lucky', item.name);
}
function situationalPass(type) {
    return [
        {
            pass: 'actorSituational',
            macro: data => situational(data, type),
            priority: 60
        }
    ];
}
const rollTypes = ['attack', 'attacked', 'check', 'save', 'skill', 'tool'];
export const lucky = {
    name: 'Lucky',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorAttackRollConfig',
            macro: attack,
            priority: 60
        },
        {
            pass: 'targetAttackRollConfig',
            macro: attacked,
            priority: 60
        }
    ],
    check: situationalPass('check'),
    save: situationalPass('save'),
    skill: situationalPass('skill'),
    tool: situationalPass('tool'),
    config: {
        rollTypes: {
            default: rollTypes,
            type: 'select-many',
            label: 'CHRISPREMADES.Macros.Modern.Lucky.RollTypes.Label',
            hint: 'CHRISPREMADES.Macros.Modern.Lucky.RollTypes.Hint',
            category: 'homebrew',
            get options() { return rollTypes.map(value => ({value, label: 'CHRISPREMADES.Macros.Modern.Lucky.RollTypes.' + value.capitalize()})); }
        }
    }
};
