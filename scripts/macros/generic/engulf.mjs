import {actorUtils, automationUtils, constants, distanceUtils, documentUtils, effectUtils, genericUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
function getSourceEffect(activity, identifier) {
    const sourceEffect = activity.item.effects.get(automationUtils.getGenericConfigValue(activity, 'chris-premades', identifier, 'effect'));
    if (!sourceEffect) Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'Configured engulf effect not found.');
    return sourceEffect;
}
function getEffect(token, sourceEffect) {
    return token.actor ? actorUtils.getEffects(token.actor).find(effect => effect.origin === sourceEffect.uuid) : undefined;
}
async function moveOut(target, engulfer) {
    const range = distanceUtils.fromGridSpaces(engulfer.parent, engulfer.width / 2) + 5;
    const centerpoint = engulfer.getCenterPoint();
    const destination = await tokenUtils.aimDestinationAs(queryUtils.firstOwner(target, true), target, {range, centerpoint});
    if (!destination || destination.cancelled) return false;
    await tokenUtils.displaceToken(target, {sourceToken: engulfer, destination});
    return true;
}
function getEngulfed(token, sourceEffect) {
    return token.parent.tokens.filter(other => getEffect(other, sourceEffect));
}
function getRoom(token, sourceEffect, config) {
    const limit = config.maxSize ? CONFIG.DND5E.actorSizes[config.maxSize]?.numerical : undefined;
    const capacity = Number(config.max) || Infinity;
    const weight = target => limit !== undefined && actorUtils.getSize(target.actor) >= limit ? capacity : 1;
    const room = {used: getEngulfed(token, sourceEffect).reduce((total, target) => total + weight(target), 0)};
    room.fits = target => !!target.actor && !(limit !== undefined && actorUtils.getSize(target.actor) > limit) && room.used + weight(target) <= capacity;
    room.take = target => room.used += weight(target);
    return room;
}
async function applyFailedDamage(workflow, target) {
    const onSave = workflow.activity.damage?.onSave;
    for (const roll of workflow.damageRolls ?? []) {
        const value = onSave === 'half' ? roll.total - Math.floor(roll.total / 2) : onSave === 'full' ? 0 : roll.total;
        if (value > 0) await workflowUtils.applyDamage([target], value, roll.options.type);
    }
}
async function early({document: activity, macroClass: {identifier, source}, token, workflow}) {
    if (!token || workflow.activity.hasAttack) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'engulf', configKeys);
    const sourceEffect = getSourceEffect(activity, 'engulf');
    if (!sourceEffect) return;
    const room = getRoom(token, sourceEffect, config);
    const excluded = workflow.targets.documents.filter(target => {
        if (target === token || (target.actor && getEffect(target, sourceEffect))) return false;
        if (!room.fits(target)) return true;
        room.take(target);
        return false;
    });
    if (!excluded.length) return;
    await workflowUtils.removeTargets(workflow, excluded);
    return Logging.addMacroWarning(source, identifier, `Engulf removed targets that are too large or exceed capacity. (activity) ${activity.uuid} (targets) ${excluded.map(t => t.uuid).join(', ')} (max) ${config.max} (maxSize) ${config.maxSize}`);
}
async function use({document: activity, macroClass: {identifier, source}, token, workflow}) {
    if (!token) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'engulf', configKeys);
    const sourceEffect = getSourceEffect(activity, 'engulf');
    if (!sourceEffect) return;
    const room = getRoom(token, sourceEffect, config);
    const base = workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets;
    for (const target of base.documents) {
        if (!target.actor || target === token || getEffect(target, sourceEffect)) continue;
        if (!room.fits(target)) {
            Logging.addMacroWarning(source, identifier, `Engulf skipped a target that is too large or exceeds capacity. (activity) ${activity.uuid} (target) ${target.uuid}`);
            continue;
        }
        let saved = config.checkSaves && workflow.saveActivity && !workflow.failedSaves.has(target);
        if (saved && config.moveOut && !await moveOut(target, token)) {
            saved = false;
            await applyFailedDamage(workflow, target);
        }
        if (saved) continue;
        room.take(target);
        if (config.centerToken) {
            const center = token.getCenterPoint();
            const destination = {x: center.x - target.width * token.parent.grid.size / 2, y: center.y - target.height * token.parent.grid.size / 2, action: 'displace'};
            await target.move([destination], {constrainOptions: {ignoreTokens: true}});
        }
        if (target.sort <= token.sort) await documentUtils.update(target, {sort: token.sort + 1});
        const effectData = documentUtils.getEffectData(activity, {id: sourceEffect.id});
        genericUtils.setProperty(effectData, 'flags.cat.follow', {leader: token.uuid, mode: 'ride'});
        await effectUtils.createEffects(target.actor, [effectData]);
    }
}
async function turnStart({document: activity, macroClass: {identifier, source}, token}) {
    if (!token) return;
    const id = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'engulf', 'turnStartActivity');
    if (!id) return;
    const turnActivity = activity.item.system.activities.get(id);
    if (!turnActivity) return Logging.addMacroWarning(source, identifier, `Engulf skipped the turn-start activity: activity not found. (activity) ${activity.uuid} (activityId) ${id}`);
    const sourceEffect = getSourceEffect(activity, 'engulf');
    if (!sourceEffect) return;
    const targets = getEngulfed(token, sourceEffect);
    if (targets.length) await workflowUtils.syntheticActivityRoll(turnActivity, targets);
}
async function release(target, effect, engulfer, move) {
    await documentUtils.deleteDocument(effect);
    if (move) await moveOut(target, engulfer);
}
async function escapeTurnStart({document: activity, macroClass: {identifier, source}, token, combatant}) {
    const target = combatant?.token;
    if (!token || !target?.actor || target === token) return;
    const id = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'engulf', 'escapeActivity');
    if (!id) return;
    const escapeActivity = activity.item.system.activities.get(id);
    if (!escapeActivity) return Logging.addMacroWarning(source, identifier, `Engulf skipped the escape activity: activity not found. (activity) ${activity.uuid} (activityId) ${id}`);
    const sourceEffect = getSourceEffect(activity, 'engulf');
    if (!sourceEffect) return;
    const effect = getEffect(target, sourceEffect);
    if (!effect) return;
    const workflow = await workflowUtils.syntheticActivityRoll(escapeActivity, [target]);
    if (!workflow || workflow.failedSaves.has(target)) return;
    await release(target, effect, token, automationUtils.getGenericConfigValue(activity, 'chris-premades', 'engulf', 'moveOut'));
}
async function escape({document: activity, workflow}) {
    const sourceEffect = getSourceEffect(activity, 'engulfEscape');
    const engulfer = workflow.token?.document;
    if (!sourceEffect || !engulfer) return;
    const move = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'engulfEscape', 'moveOut');
    for (const target of workflow.targets.documents) {
        const effect = getEffect(target, sourceEffect);
        if (effect && !workflow.failedSaves.has(target)) await release(target, effect, engulfer, move);
    }
}
/**
 * Engulfs each target the activity hits, or each target when it has no attack, by copying the chosen effect onto it.
 * Targets that don't fit are skipped. Engulfed tokens move with the engulfer, and the Turn Start Activity rolls against
 * them at the start of its turn. Each engulfed creature rolls the Escape Activity at the start of its own turn.
 */
export const engulf = {
    rules: 'all',
    version: '2.1.13',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: early,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    combat: [
        {
            pass: 'actorTurnStart',
            macro: turnStart,
            priority: 50
        },
        {
            pass: 'actorEveryTurn',
            macro: escapeTurnStart,
            priority: 50
        }
    ],
    genericConfig: {
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CAT.Config.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.Effect.Hint'
        },
        checkSaves: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.CheckSaves.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.CheckSaves.Hint'
        },
        max: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Max',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.Max.Hint'
        },
        maxSize: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.MaxSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        },
        centerToken: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Engulf.CenterToken.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.CenterToken.Hint'
        },
        turnStartActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Engulf.TurnStartActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.TurnStartActivity.Hint'
        },
        escapeActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Engulf.EscapeActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.EscapeActivity.Hint'
        },
        moveOut: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Engulf.MoveOut.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.MoveOut.Hint'
        }
    }
};
const configKeys = Object.keys(engulf.genericConfig);
/**
 * Frees each target that succeeds on the activity's check from the chosen engulf effect. With Move Out on, the freed
 * creature picks a space within 5 feet of the engulfer.
 */
export const engulfEscape = {
    rules: 'all',
    version: '2.1.12',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: escape,
            priority: 50
        }
    ],
    genericConfig: {
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CAT.Config.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.EngulfEscape.Effect.Hint'
        },
        moveOut: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Engulf.MoveOut.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Engulf.MoveOut.Hint'
        }
    }
};
