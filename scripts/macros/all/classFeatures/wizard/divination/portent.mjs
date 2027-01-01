import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, genericUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function storePortents({macroClass: {identifier, source}, workflow}) {
    const rolls = workflow.utilityRoll?.terms[0]?.results;
    const log = msg => Logging.addMacroWarning(source, identifier, msg);
    if (!rolls?.length) return log(`Portent failed to parse its utility roll. (activity) ${workflow.activity.uuid}`);
    const data = clearPortents(workflow.activity);
    const name = _loc('CHRISPREMADES.Macros.All.Portent.ActivityName');
    for (const {result} of rolls) {
        const _id = foundry.utils.randomID();
        data[_id] = {
            flags: {cat: {macros: {roll: [{source, rules: portent.rules, identifier: 'usePortent'}]}}},
            consumption: {targets: [{type: 'itemUses', value: '1'}]},
            img: 'systems/dnd5e/icons/svg/dice/d20.svg',
            roll: {formula: String(result), name},
            activation: {type: 'special'},
            name: `${name}: ${result}`,
            range: {units: 'any'},
            type: 'utility',
            _id
        };
    }
    await documentUtils.update(workflow.item, {'system.activities': data});
}
async function resetPortents({document: activity}) {
    const updates = clearPortents(activity);
    if (!genericUtils.isEmpty(updates))
        await documentUtils.update(activity.item, {'system.activities': updates});
}
async function promptPortent({config, document: activity, macroClass: {identifier, source}, checkId, saveId, skillId, toolId, options, token, workflow}) {
    if (activity.actor.inCombat && !activity.item.system.uses.value) return;
    if (workflow && !workflow.activity.hasAttack) return;
    const settings = automationUtils.getConfigValues(activity.item, Object.keys(portent.config));
    if (!settings.prompt) return;
    const self = actorUtils.getFirstToken(activity.actor);
    const type = config.saveType || rollType({checkId, saveId, skillId, toolId});
    const log = msg => Logging.addMacroWarning(source, identifier, msg);
    const portents = Array.from(activity.item.system.activities)
        .map(a => Number(a.roll?.formula))
        .filter(n => Number.isFinite(n));
    if (!portents.length) return log(`Portent skipped with no remaining portent dice. (activity) ${activity.uuid}`);
    if (!self) return log(`Portent skipped a caster with no placed token. (activity) ${activity.uuid}`);
    if (tokenUtils.isEnemy(self, token)) {
        if (!portents.some(p => p <= settings.enemyThreshold)) return;
        if (settings.enemyTypes.length && !settings.enemyTypes.includes(type)) return;
    } else {
        if (!portents.some(p => p >= settings.allyThreshold)) return;
        if (settings.allyTypes.length && !settings.allyTypes.includes(type)) return;
    }
    if (self.uuid !== token.uuid && !tokenUtils.canSee(self, token))
        return log(`Portent skipped for a target out of sight. (self) ${self.uuid} (target) ${token.uuid}`);
    const userId = queryUtils.firstOwner(activity.actor, true);
    const prompt = `<p><b>${rollLabel(type, config)}</b></p>
        ${_loc('CAT.Dialog.UseOn', {document: activity.item.name, target: dialogUtils.getTokenName(token)})}`;
    const buttons = Array.from(activity.item.system.activities.entries()).filter(([id]) => id !== activity.id)
        .map(([id, data]) => [data.name, id, {image: data.img}]);
    buttons.push(['COMMON.No', false, {image: constants.damageIcons.no}]);
    const choice = await dialogUtils.buttonDialog('COMMON.Confirm', prompt, buttons, {displayAsRows: true, userId});
    const chosenPortent = activity.item.system.activities.get(choice);
    if (!chosenPortent) return;
    const result = (await workflowUtils.syntheticActivityRoll(chosenPortent, [token], {userId}))?.utilityRoll.total;
    if (options) options.minimum = options.maximum = result;
    else if (workflow) {
        workflow.tracker.modifiers.max(result, identifier, activity.item.name);
        workflow.tracker.modifiers.min(result, identifier, activity.item.name);
    }
}
async function portentUsed({document: activity}) {
    await activity.delete();
}
function clearPortents(activity) {
    return Array.from(activity.item.system.activities).reduce((obj, a) => {
        if (a.id !== activity.id) obj[a.id] = _del;
        return obj;
    }, {});
}
function rollType({checkId, saveId, skillId, toolId}) {
    if (checkId) return 'check';
    if (saveId) return 'save';
    if (skillId) return 'skill';
    if (toolId) return 'tool';
    return 'attack';
}
function rollLabel(type, {ability, skill, tool} = {}) {
    const {abilities, skills} = CONFIG.DND5E;
    const a = abilities[ability]?.label ?? ability;
    switch(type) {
        case 'attack': return _loc('DND5E.AttackRoll');
        case 'check': return _loc('DND5E.AbilityPromptTitle', {ability: a});
        case 'concentration': return _loc('DND5E.ToolPromptTitle', {tool: _loc('DND5E.Concentration')});
        case 'death': return _loc('DND5E.DeathSavingThrow');
        case 'save': return _loc('DND5E.SavePromptTitle', {ability: a});
        case 'skill': return _loc('DND5E.SkillPromptTitle', {ability: a, skill: skills[skill]?.label ?? skill});
        case 'tool': return _loc('DND5E.ToolPromptTitle', {tool: constants.toolOptions.find(o => o.value === tool)?.label ?? tool});
    }
}
const rollTypes = [
    {value: 'attack',        label: 'DND5E.Attack'},
    {value: 'check',         label: 'DND5E.ActionAbil'},
    {value: 'concentration', label: 'DND5E.Concentration'},
    {value: 'death',         label: 'DND5E.DeathSave'},
    {value: 'save',          label: 'DND5E.SavingThrow'},
    {value: 'skill',         label: 'CAT.Skill.Title'},
    {value: 'tool',          label: 'DND5E.ToolCheck'}
];
export const portent = {
    name: 'Portent',
    version: '2.2.2',
    rules: 'all',
    notes: 'This automation does not prompt by default. Configure which rolls should prompt in the CatKit.',
    ...['check', 'save', 'skill', 'tool'].reduce((obj, event) => (obj[event] = [{
        pass: 'sceneSituational', macro: promptPortent, priority: 600, canOverlap: true, thirdParty: true
    }], obj), {}),
    roll: [
        {
            pass: 'activityRollFinished',
            macro: storePortents,
            priority: 50
        },
        {
            pass: 'sceneAttackRollConfig',
            macro: promptPortent,
            priority: 50,
            canOverlap: true,
            thirdParty: true
        }
    ],
    rest: [
        {
            pass: 'actorLong',
            macro: resetPortents,
            priority: 200
        }
    ],
    config: {
        prompt: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.PromptToUse',
            hint: 'CHRISPREMADES.Macros.All.Portent.PromptHint'
        },
        allyThreshold: {
            default: 1,
            type: 'number',
            category: 'behavior',
            min: 1, max: 20, step: 1,
            label: 'CHRISPREMADES.Macros.All.Portent.Ally',
            hint: 'CHRISPREMADES.Macros.All.Portent.AllyHint'
        },
        allyTypes: {
            default: ['attack', 'check', 'concentration', 'death', 'save', 'skill', 'tool'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.All.Portent.AllyType',
            hint: 'CHRISPREMADES.Macros.All.Portent.AllyTypeHint',
            options: rollTypes
        },
        enemyThreshold: {
            default: 20,
            type: 'number',
            category: 'behavior',
            min: 1, max: 20, step: 1,
            label: 'CHRISPREMADES.Macros.All.Portent.Enemy',
            hint: 'CHRISPREMADES.Macros.All.Portent.EnemyHint'
        },
        enemyTypes: {
            default: ['attack', 'check', 'concentration', 'death', 'save', 'skill', 'tool'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.All.Portent.EnemyType',
            hint: 'CHRISPREMADES.Macros.All.Portent.EnemyTypeHint',
            options: rollTypes
        }
    }
};
export const usePortent = {
    version: portent.version,
    rules: portent.rules,
    roll: [
        {
            pass: 'activityRollFinished',
            macro: portentUsed,
            priority: 50
        }
    ]
};
