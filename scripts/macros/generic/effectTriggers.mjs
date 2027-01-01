import {actorUtils, automationUtils, constants, documentUtils, effectUtils, genericUtils, itemUtils, Logging, rollUtils, workflowUtils} from '../../proxy.mjs';
async function snapshot({document: effect}) {
    if (effect.parent?.documentName !== 'Actor') return;
    const item = (await effectUtils.getOriginActivity(effect))?.item;
    if (item) await documentUtils.setFlag(effect, 'chris-premades', 'triggerItem', item.toObject());
}
async function getTriggerItem(effect) {
    const item = (await effectUtils.getOriginActivity(effect))?.item;
    if (item) return item;
    const itemData = effect.flags['chris-premades']?.triggerItem;
    const actor = effectUtils.getActor(effect);
    if (itemData && actor) return itemUtils.syntheticItem(itemData, actor);
}
function getAnyToken(actor) {
    if (!actor) return;
    if (actor.isToken) return actor.token;
    return actorUtils.getFirstToken(actor) ?? game.scenes.contents.flatMap(scene => scene.tokens.filter(token => token.actorLink && token.actorId === actor.id))[0];
}
async function rollTriggers(effect, activityIds, token) {
    if (!activityIds?.length) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(effect), 'No trigger activities configured.');
        return [];
    }
    const item = await getTriggerItem(effect);
    if (!item) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(effect), 'The source item of this effect no longer exists.');
        return [];
    }
    if (!token) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(effect), `Effect Trigger skipped: no token found for the affected actor. (effect) ${effect.uuid}`);
        return [];
    }
    const userId = item.actor?.items.has(item.id) ? undefined : game.user.id;
    const results = [];
    for (const id of activityIds) {
        const activity = item.system.activities.get(id);
        if (!activity) {
            Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(effect), `Effect Trigger skipped a trigger activity that was not found. (effect) ${effect.uuid} (item) ${item.uuid} (activityId) ${id}`);
            continue;
        }
        results.push({activity, workflow: await workflowUtils.syntheticActivityRoll(activity, [token], {userId})});
    }
    return results;
}
function savedAny(results) {
    return results.some(({activity, workflow}) => activity.save && workflow && !workflow.failedSaves.count);
}
async function rested(effect, token, event, result) {
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'activityOnRest', restKeys);
    if (!config.events.includes(event)) return;
    if (event === 'long' && config.events.includes('short')) return;
    if (config.spentHitDice && !(result?.dhd < 0)) {
        if (config.triggerOnce) await documentUtils.deleteDocument(effect);
        return;
    }
    const results = await rollTriggers(effect, config.triggerActivities, token ?? getAnyToken(effectUtils.getActor(effect)));
    if (!results.length) return;
    if (config.triggerOnce || (config.expireOnSave && savedAny(results))) await documentUtils.deleteDocument(effect);
}
async function shortRest({document, token, result}) {
    await rested(document, token, 'short', result);
}
async function longRest({document, token, result}) {
    await rested(document, token, 'long', result);
}
const manualReasons = new Set(['manual-deletion', 'effect-deleted']);
async function expired({document: effect, options}) {
    if (options?.existing === 'effect-stacking') return;
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'activityOnEffectExpiry', ['triggerActivities', 'endEarly']);
    const remaining = effect.updateDuration().remaining;
    const reason = options?.['expiry-reason'];
    const ended = (reason && !manualReasons.has(reason)) || (Number.isFinite(remaining) && remaining <= 0);
    if (config.endEarly && !ended) return;
    const actor = effectUtils.getActor(effect);
    if (!actor) return;
    await rollTriggers(effect, config.triggerActivities, getAnyToken(actor));
}
async function timeUpdated({document: effect, macroClass: {identifier, source}, worldTime, token}) {
    token ??= getAnyToken(effectUtils.getActor(effect));
    if (!token) return;
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'timeTrigger', ['triggerActivities', 'interval', 'units', 'expireOnSave']);
    const interval = effectUtils.durationToSeconds({value: Number(config.interval), units: config.units});
    if (!interval) return Logging.addMacroWarning(source, identifier, `Time Trigger skipped: no interval configured. (effect) ${effect.uuid} (interval) ${config.interval} ${config.units}`);
    const lastUsed = effect.flags['chris-premades']?.timeTrigger?.lastUsed ?? effect.start?.time ?? worldTime;
    const passed = Math.floor((worldTime - lastUsed) / interval);
    if (passed <= 0) return;
    if (!(await getTriggerItem(effect))) return Logging.addMacroWarning(source, identifier, `Time Trigger skipped: the source item of this effect no longer exists. (effect) ${effect.uuid}`);
    await documentUtils.setFlag(effect, 'chris-premades', 'timeTrigger.lastUsed', lastUsed + passed * interval);
    for (let i = 0; i < passed; i++) {
        const results = await rollTriggers(effect, config.triggerActivities, token);
        if (!config.expireOnSave || !savedAny(results)) continue;
        await documentUtils.deleteDocument(effect);
        return;
    }
}
async function damaged({document: effect, macroClass: {identifier, source}, workflow, sourceToken}) {
    const actor = effectUtils.getActor(effect);
    if (!actor || !workflow.damageList?.some(ditem => ditem.actorUuid === actor.uuid && (ditem.hpDamage > 0 || ditem.tempDamage > 0))) return;
    const activity = await effectUtils.getOriginActivity(effect);
    if (!activity?.save) return Logging.addMacroWarning(source, identifier, `Reroll Save On Damage skipped: origin activity not found or has no save. (effect) ${effect.uuid}`);
    const config = automationUtils.getGenericConfigValues(effect, 'chris-premades', 'rerollSaveOnDamage', ['excludeSource', 'saveDC', 'advantage']);
    if (config.excludeSource && workflow.actor?.uuid === activity.actor?.uuid) return;
    const token = sourceToken ?? actorUtils.getFirstToken(actor);
    if (!token) return;
    const activityData = activity.toObject();
    delete activityData.flags?.cat;
    activityData.effects = [];
    if (activityData.damage) activityData.damage.parts = [];
    activityData.consumption.targets = [];
    activityData.range = {units: 'any', override: true};
    activityData.duration = {value: '', units: 'inst', concentration: false, override: true};
    genericUtils.setProperty(activityData, 'target.template.type', '');
    genericUtils.setProperty(activityData, 'target.affects', {count: '1', type: 'creature', choice: false, special: ''});
    activityData.target.prompt = false;
    activityData.target.override = true;
    if (config.saveDC) activityData.save.dc = {calculation: '', formula: String(config.saveDC)};
    const options = {};
    if (config.advantage) workflowUtils.grantRollModifier(options, 'adv', token.id, 'reroll-save-on-damage', effect.name);
    const saveWorkflow = await workflowUtils.syntheticActivityDataRoll(activityData, activity.item, [token], {consumeResources: false, spellSlot: false, options});
    if (!saveWorkflow || saveWorkflow.failedSaves.count) return;
    await documentUtils.deleteDocument(effect);
}
async function killAtZeroHP(actor, workflow) {
    const ditem = workflow.damageList?.find(ditem => ditem.actorUuid === actor?.uuid);
    if (!ditem || ditem.oldHP <= 0 || ditem.newHP > 0 || actor.statuses.has('dead')) return;
    await actorUtils.applyConditions(actor, ['dead'], {overlay: true});
}
async function zeroHP({document: effect, workflow}) {
    await killAtZeroHP(effectUtils.getActor(effect), workflow);
}
async function zeroHPTargets({workflow}) {
    for (const target of workflow.targets.documents) await killAtZeroHP(target.actor, workflow);
}
async function zeroHPOwnerTargets({document, workflow}) {
    if (document.documentName === 'Item' && workflow.damageList?.length) await zeroHPTargets({workflow});
}
function healingImmuneRest(actor, result) {
    if (!game.settings.get('chris-premades', 'healingImmuneRest')) return;
    if (!actor.system.traits?.di?.value?.has('healing') || !result.updateData) return;
    foundry.utils.deleteProperty(result.updateData, 'system.attributes.hp.value');
    if (result.deltas) result.deltas.hitPoints = 0;
    result.dhp = 0;
}
function noShortRest(actor) {
    const effect = actorUtils.getEffects(actor).find(effect => effect.flags['chris-premades']?.noShortRest);
    if (!effect) return;
    genericUtils.notify('CHRISPREMADES.Macros.Generic.NoShortRest', {type: 'warn', format: {actor: actor.name, effect: effect.name}});
    return false;
}
export const healingImmunityHooks = {preRestCompleted: healingImmuneRest, preShortRest: noShortRest};
function getWound(actor, item) {
    return actorUtils.getEffects(actor).find(effect => effect.origin?.startsWith(item.uuid) && effect.flags.cat?.macros?.combat?.some(macro => macro.identifier === 'damageTurnStartEffect'));
}
function getWounds(actor, item) {
    return actorUtils.getEffects(actor).filter(effect => effect.origin?.startsWith(item.uuid) && effect.flags.cat?.macros?.combat?.some(macro => macro.identifier === 'damageTurnStartEffect'));
}
async function woundPreamble({document: activity, workflow}) {
    const wounded = Object.fromEntries(workflow.targets.documents.filter(token => token.actor && getWound(token.actor, activity.item)).map(token => [token.uuid, getWound(token.actor, activity.item).id]));
    workflowUtils.setWorkflowProperty(workflow, 'damageTurnStart.' + activity.id, wounded);
}
async function woundFinished({document: activity, workflow}) {
    const wounded = workflowUtils.getWorkflowProperty(workflow, 'damageTurnStart.' + activity.id) ?? {};
    const {stack, excludedTypes} = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'damageTurnStart', ['stack', 'excludedTypes']);
    const hit = workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets;
    for (const token of hit.documents) {
        if (!token.actor) continue;
        if (excludedTypes.includes(actorUtils.typeOrRace(token.actor))) {
            for (const wound of getWounds(token.actor, activity.item).filter(effect => effect.id !== wounded[token.uuid])) await documentUtils.deleteDocument(wound);
            continue;
        }
        const original = wounded[token.uuid];
        if (!original) continue;
        for (const extra of getWounds(token.actor, activity.item).filter(effect => effect.id !== original)) await documentUtils.deleteDocument(extra);
        const wound = token.actor.effects.get(original);
        if (!wound || !stack) continue;
        const stacks = wound.flags['chris-premades']?.damageTurnStart?.stacks ?? 1;
        await documentUtils.setFlag(wound, 'chris-premades', 'damageTurnStart.stacks', stacks + 1);
    }
}
async function woundTurnStart({document: effect, token}) {
    if (!token?.actor) return;
    const formula = automationUtils.getGenericConfigValue(effect, 'chris-premades', 'damageTurnStartEffect', 'formula');
    if (!formula) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(effect), 'No formula configured.');
        return;
    }
    const stacks = effect.flags['chris-premades']?.damageTurnStart?.stacks ?? 1;
    const {roll} = await rollUtils.rollDice(Array(stacks).fill('(' + formula + ')').join(' + '), {document: effect, message: true, flavor: effect.name});
    if (roll.total > 0) await workflowUtils.applyDamage([token], roll.total, 'none');
}
const triggerActivities = {
    default: [],
    type: 'selectActivities',
    category: 'behavior',
    label: 'CHRISPREMADES.Macros.Generic.Common.TriggerActivities.Label',
    hint: 'CHRISPREMADES.Macros.Generic.Common.TriggerActivities.Hint'
};
/**
 * Rolls the chosen activities of the effect's origin item against the effect's owner after it finishes a rest. A long
 * rest also counts as a short rest. The activities still roll after the source item is deleted.
 */
export const activityOnRest = {
    rules: 'all',
    version: '2.2.0',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect'],
    effect: [
        {
            pass: 'created',
            macro: snapshot,
            priority: 50
        }
    ],
    rest: [
        {
            pass: 'actorShort',
            macro: shortRest,
            priority: 50
        },
        {
            pass: 'actorLong',
            macro: longRest,
            priority: 50
        }
    ],
    genericConfig: {
        events: {
            default: ['long'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.Events.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.Events.Hint',
            options: [
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ShortRest', value: 'short'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.LongRest', value: 'long'}
            ]
        },
        triggerActivities,
        expireOnSave: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.ExpireOnSave.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.ExpireOnSave.Hint'
        },
        triggerOnce: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.TriggerOnce.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.TriggerOnce.Hint'
        },
        spentHitDice: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.SpentHitDice.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.SpentHitDice.Hint'
        }
    }
};
const restKeys = Object.keys(activityOnRest.genericConfig);
/**
 * Rolls the chosen activities of the effect's origin item against the effect's owner when the effect is deleted. With
 * End Early on, nothing is rolled when the effect is removed before its duration or special duration ends it.
 */
export const activityOnEffectExpiry = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect'],
    effect: [
        {
            pass: 'created',
            macro: snapshot,
            priority: 50
        },
        {
            pass: 'deleted',
            macro: expired,
            priority: 50
        }
    ],
    genericConfig: {
        triggerActivities,
        endEarly: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ActivityOnEffectExpiry.EndEarly.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ActivityOnEffectExpiry.EndEarly.Hint'
        }
    }
};
/**
 * Rolls the chosen activities of the effect's origin item against the effect's owner each time the interval passes in
 * world time. A long time skip rolls once per interval. The activities still roll after the source item is deleted.
 */
export const timeTrigger = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect'],
    effect: [
        {
            pass: 'created',
            macro: snapshot,
            priority: 50
        }
    ],
    time: [
        {
            pass: 'actorTimeUpdated',
            macro: timeUpdated,
            priority: 50
        }
    ],
    genericConfig: {
        triggerActivities,
        interval: {
            default: 24,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.TimeTrigger.Interval.Label',
            hint: 'CHRISPREMADES.Macros.Generic.TimeTrigger.Interval.Hint'
        },
        units: {
            default: 'hours',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.TimeTrigger.Units.Label',
            hint: 'CHRISPREMADES.Macros.Generic.TimeTrigger.Units.Hint',
            options: [
                {label: 'TIME.Minute.other', value: 'minutes'},
                {label: 'TIME.Hour.other', value: 'hours'},
                {label: 'TIME.Day.other', value: 'days'}
            ]
        },
        expireOnSave: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.ExpireOnSave.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ActivityOnRest.ExpireOnSave.Hint'
        }
    }
};
/**
 * Whenever the effect's owner takes damage, it repeats the save of the activity that applied the effect, ending the
 * effect on a success. With Advantage on, the repeat save is rolled with advantage.
 */
export const rerollSaveOnDamage = {
    rules: 'all',
    version: '2.2.2',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect'],
    roll: [
        {
            pass: 'targetRollFinished',
            macro: damaged,
            priority: 100
        }
    ],
    genericConfig: {
        excludeSource: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RerollSaveOnDamage.ExcludeSource.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RerollSaveOnDamage.ExcludeSource.Hint'
        },
        saveDC: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.SaveDC',
            hint: 'CHRISPREMADES.Macros.Generic.RerollSaveOnDamage.SaveDC.Hint'
        },
        advantage: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.RerollSaveOnDamage.Advantage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.RerollSaveOnDamage.Advantage.Hint'
        }
    }
};
/**
 * The effect's owner dies when damage drops it to 0 hit points. On an activity, each target this activity's damage
 * drops to 0 hit points dies. On an item, each target any of the owner's damage drops to 0 hit points dies.
 */
export const dieAtZeroHP = {
    rules: 'all',
    version: '2.1.14',
    category: 'conditions',
    generic: true,
    documents: ['activeeffect', 'activity', 'item'],
    roll: [
        {
            pass: 'targetRollFinished',
            macro: zeroHP,
            priority: 100
        },
        {
            pass: 'activityRollFinished',
            macro: zeroHPTargets,
            priority: 100
        },
        {
            pass: 'actorRollFinished',
            macro: zeroHPOwnerTargets,
            priority: 100
        }
    ]
};
/**
 * Keeps one Damage on Turn Start wound from this item per target. With Stack on, another hit adds one more roll of the
 * wound's hit point loss each turn.
 */
export const damageTurnStart = {
    rules: 'all',
    version: '2.1.12',
    category: 'damage',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: woundPreamble,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: woundFinished,
            priority: 50
        }
    ],
    genericConfig: {
        stack: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DamageTurnStart.Stack.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageTurnStart.Stack.Hint'
        },
        excludedTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.DamageTurnStart.ExcludedTypes.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageTurnStart.ExcludedTypes.Hint',
            get options() { return constants.creatureTypeOptions; }
        }
    }
};
/**
 * The effect's owner loses hit points equal to the formula at the start of each of its turns. Stacks added by Damage on
 * Turn Start roll the formula once more each.
 */
export const damageTurnStartEffect = {
    rules: 'all',
    version: '2.1.12',
    category: 'damage',
    generic: true,
    documents: ['activeeffect'],
    combat: [
        {
            pass: 'actorTurnStart',
            macro: woundTurnStart,
            priority: 50
        }
    ],
    genericConfig: {
        formula: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Formula',
            hint: 'CHRISPREMADES.Macros.Generic.DamageTurnStartEffect.Formula.Hint'
        }
    }
};
