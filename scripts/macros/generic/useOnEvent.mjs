import {activityUtils, actorUtils, automationUtils, combatUtils, constants, dialogUtils, documentUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
import {canAttackWithWeapon} from './attackWithWeapon.mjs';
async function use(activity, token, event, targets) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'useOnEvent', configKeys);
    if (!config.events.includes(event)) return;
    if (event === 'long' && config.events.includes('short')) return;
    if (['turnStart', 'turnEnd'].includes(event) && (activity.actor.statuses.has('dead') || (!config.whileIncapacitated && activity.actor.statuses.has('incapacitated')))) return;
    if (config.requiredEffects.length && !actorUtils.getEffects(activity.actor).some(effect => config.requiredEffects.includes(documentUtils.getIdentifier(effect)))) return;
    if (!activityUtils.checkCosts(activity)) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'CHRISPREMADES.Macros.Generic.Common.NotEnoughUses');
    const pools = activityUtils.getRecoveryPools(activity).filter(({document}) => document.documentName === 'Item').map(({document}) => document);
    if (config.poolCondition === 'empty' && !(pools.length && pools.every(pool => !pool.system.uses.value))) return;
    if (config.poolCondition === 'notFull' && !pools.some(pool => pool.system.uses.spent)) return;
    if (config.hpCondition === 'bloodied' && !(activity.actor.system.attributes.hp.value >= 1 && actorUtils.isBloodied(activity.actor))) return;
    if (config.confirm) {
        const userId = queryUtils.firstOwner(activity.actor, true);
        const others = (targets ?? []).filter(target => target.actor !== activity.actor);
        const name = activity.item.system.activities.size > 1 && activity.name && activity.name !== activity.item.name ? activity.item.name + ': ' + activity.name : activity.item.name;
        let selection;
        if (pools.length) selection = await dialogUtils.confirmRecoverUses(activity.item, pools[0], {userId});
        else if (others.length) selection = await dialogUtils.confirm('COMMON.Confirm', _loc('CAT.Dialog.UseOn', {document: name, target: others.map(target => target.name).join(', ')}), {userId});
        else selection = await dialogUtils.confirm('COMMON.Confirm', config.prompt ? _loc(config.prompt) : _loc('CAT.Dialog.Use', {document: name}), {userId});
        if (!selection) return;
    }
    await workflowUtils.completeActivityUse(activity, targets ?? (token ? [token] : []));
    return true;
}
async function itemUsed({document: activity, workflow}) {
    if (!workflow.activity || workflow.item === activity.item) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'useOnEvent', configKeys);
    if (!config.events.includes('itemUsed')) return;
    if (config.identifiers.length && !config.identifiers.includes(documentUtils.getIdentifier(workflow.item))) return;
    if (config.activityIdentifiers.length && !config.activityIdentifiers.includes(workflow.activity.identifier)) return;
    if (config.criticalHit && !workflow.isCritical) return;
    if (config.excludeActivityIdentifiers.includes(workflow.activity.identifier)) return;
    if (config.spellLevels.length && (workflow.item.type !== 'spell' || !config.spellLevels.includes(String(workflow.item.system.level)))) return;
    if (config.exclusive && workflowUtils.getWorkflowProperty(workflow, 'useOnEventExclusive')?.includes(activity.item.id)) return;
    const cachedFor = workflow.item.flags.dnd5e?.cachedFor;
    const source = (cachedFor && fromUuidSync(cachedFor, {relative: workflow.actor, strict: false})) || workflow.activity;
    if (config.activationTypes.length && !config.activationTypes.includes(source.activation.type)) return;
    if (config.ownTurn && workflow.token && !combatUtils.isOwnTurn(workflow.token.document)) return;
    if (config.consumedItems.length && !activityUtils.getConsumedIdentifiers(source).some(identifier => config.consumedItems.includes(identifier))) return;
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    if (config.opportunityAttack && !workflowUtils.isOpportunityAttack(workflow)) return;
    if (config.requireHit && !workflow.hitTargets.count) return;
    const movementId = config.chargeDistance ? tokenUtils.getChargeMovementId(workflow.token?.document, workflow.targets.count === 1 ? workflow.targets.documents[0] : undefined, config.chargeDistance, activity.item.flags['chris-premades']?.useOnEvent?.movementId) : undefined;
    if (config.chargeDistance && !movementId) return;
    if (config.maxTargetSize && !workflow.targets.documents.some(token => actorUtils.isWithinSize(token.actor, config.maxTargetSize))) return;
    if (activity.activation.type === 'bonus' && actorUtils.hasUsedBonusAction(activity.actor)) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), `Use On Event skipped: bonus action already used. (activity) ${activity.uuid}`);
    if (movementId) await documentUtils.setFlag(activity.item, 'chris-premades', 'useOnEvent.movementId', movementId);
    const sameTargets = config.requireHit ? workflow.hitTargets : workflow.targets;
    const isSingleTarget = Number(activity.target?.affects?.count) === 1;
    let targets;
    if (config.sameTargets) targets = sameTargets.documents;
    else if (activity.target?.affects?.type !== 'self') {
        targets = Array.from(game.user.targets, token => token.document).filter(token => token.actor !== activity.actor);
        const range = activityUtils.getRange(activity);
        if (!targets.length && range && workflow.token && isSingleTarget) {
            targets = tokenUtils.findNearby(workflow.token.document, range, {disposition: 'enemy'});
            if (!targets.length) return;
        }
    }
    if (targets?.length > 1 && isSingleTarget) {
        const selection = await dialogUtils.selectTargetDialog(activity.item.name, 'CHRISPREMADES.Generic.SelectTarget', targets, {userId: queryUtils.firstOwner(activity.actor, true), skipDeadAndUnconscious: false});
        if (!selection?.result) return;
        targets = [selection.result];
    }
    const used = await use(activity, workflow.token?.document, 'itemUsed', targets);
    if (used && config.exclusive) workflowUtils.setWorkflowProperty(workflow, 'useOnEventExclusive', [...workflowUtils.getWorkflowProperty(workflow, 'useOnEventExclusive') ?? [], activity.item.id]);
}
async function attackAction({document: activity, workflow}) {
    if (!workflow.token || workflow.item === activity.item || workflow.activity?.activation?.type !== 'action' || !workflowUtils.isAttackType(workflow, 'weaponAttack') || workflowUtils.isOpportunityAttack(workflow)) return;
    if (!automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'events')?.includes('attackAction')) return;
    const combatData = tokenUtils.getCombatData(workflow.token.document);
    const stamps = activity.item.flags['chris-premades']?.useOnEvent?.attackAction ?? [];
    if (combatUtils.isStampedThisTurn(stamps, workflow.token.id, combatData)) return;
    if (combatData.inCombat) await documentUtils.setFlag(activity.item, 'chris-premades', 'useOnEvent.attackAction', combatUtils.addTurnStamp(stamps, workflow.token.id, combatData));
    await use(activity, workflow.token.document, 'attackAction', workflow.targets.documents);
}
async function short({document, token}) {
    await use(document, token, 'short');
}
async function long({document, token}) {
    await use(document, token, 'long');
}
function grappledTargets(activity, token) {
    if (!automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'targetGrappled')) return;
    return token ? tokenUtils.getGrappled(token) : [];
}
function areaTargets(activity, token) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'useOnEvent', ['areaTargets', 'range', 'disposition']);
    if (!config.areaTargets) return;
    const owner = token ?? actorUtils.getFirstToken(activity.actor);
    if (!owner) return [];
    return owner.parent.tokens.filter(target => {
        if (target === owner || !target.actor || !tokenUtils.isWithinDistance(owner, target, Number(config.range), {wallsBlock: true})) return false;
        if (config.disposition === 'enemy') return tokenUtils.isEnemy(owner, target);
        if (config.disposition === 'ally') return !tokenUtils.isEnemy(owner, target);
        return true;
    });
}
async function turnStart({document, token}) {
    const targets = grappledTargets(document, token) ?? areaTargets(document, token);
    if (targets && !targets.length) return;
    await use(document, undefined, 'turnStart', targets);
}
async function turnEnd({document, token}) {
    const targets = grappledTargets(document, token) ?? areaTargets(document, token);
    if (targets && !targets.length) return;
    await use(document, undefined, 'turnEnd', targets);
}
function nearbyOwner(activity, event, other) {
    if (!other?.actor || !automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'events')?.includes(event)) return;
    const owner = actorUtils.getFirstToken(activity.actor);
    if (!owner || owner === other || owner.parent !== other.parent || activity.actor.statuses.has('incapacitated')) return;
    return owner;
}
function nearbyAllowed(activity, config, owner, other, {identifier, source}) {
    if (config.disposition === 'enemy' && !tokenUtils.isEnemy(owner, other)) return false;
    if (config.disposition === 'ally' && tokenUtils.isEnemy(owner, other)) return false;
    if (config.canSee && !tokenUtils.canSee(owner, other)) {
        Logging.addMacroWarning(source, identifier, `Use On Event skipped a creature that could not be seen. (activity) ${activity.uuid} (self) ${owner.uuid} (target) ${other.uuid}`);
        return false;
    }
    if (config.requireReaction && actorUtils.hasUsedReaction(activity.actor)) {
        Logging.addMacroWarning(source, identifier, `Use On Event skipped: reaction already used. (activity) ${activity.uuid} (target) ${other.uuid}`);
        return false;
    }
    return true;
}
async function nearbyTurnEnd({document: activity, macroClass, token}) {
    const owner = nearbyOwner(activity, 'nearbyTurnEnd', token);
    if (!owner) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'useOnEvent', configKeys);
    if (!nearbyAllowed(activity, config, owner, token, macroClass)) return;
    await use(activity, owner, 'nearbyTurnEnd', [token]);
}
async function damaged({document: activity, macroClass: {identifier, source}, workflow}) {
    if (workflow.item?.uuid === activity.item.uuid) return;
    const actor = activity.actor;
    const token = actorUtils.getFirstToken(actor);
    const damage = token ? workflowUtils.getDamageDealt(workflow, token) : 0;
    if (damage <= 0) return;
    const ditem = workflow.damageList.find(entry => entry.actorUuid === actor.uuid);
    if (!automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'events')?.includes('damaged')) return;
    if (actor.statuses.has('incapacitated') && !automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'whileIncapacitated')) return;
    const threshold = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'damageThreshold');
    if (threshold && (damage < threshold || !actor.system.attributes.hp.value)) return;
    const damageTypes = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'useOnEvent', 'damageTypes');
    if (damageTypes?.length && !ditem.calculatedDamages?.some(detail => damageTypes.includes(detail.type) && detail.value > 0)) return;
    if (!activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Use On Event skipped: not enough uses or resources. (activity) ${activity.uuid}`);
    if (activity.activation.type === 'reaction' && actorUtils.hasUsedReaction(actor)) return Logging.addMacroWarning(source, identifier, `Use On Event skipped: reaction already used. (activity) ${activity.uuid}`);
    await use(activity, token, 'damaged', [token]);
}
async function nearbyAttack({document: activity, macroClass, workflow}) {
    if (!workflow.attackRoll || !workflow.token || workflow.actor === activity.actor) return;
    const attacker = workflow.token.document;
    const owner = nearbyOwner(activity, 'nearbyAttack', attacker);
    if (!owner) return;
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'useOnEvent', configKeys);
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    if (config.attackerEffects.length && !config.attackerEffects.some(effect => documentUtils.getEffectByIdentifier(attacker.actor, effect, {multiple: true, sourceActor: activity.actor}).length)) return;
    if (config.range && !tokenUtils.isWithinDistance(owner, attacker, Number(config.range))) return;
    if (!nearbyAllowed(activity, config, owner, attacker, macroClass)) return;
    if (!canAttackWithWeapon(activity, owner, attacker)) return;
    await use(activity, owner, 'nearbyAttack', [attacker]);
}
async function initiative({document, token}) {
    await use(document, token, 'initiative');
}
/**
 * Uses the activity on the chosen events: rests, turn start or end, initiative, another item's use, a nearby creature's
 * attack or turn end, or damage taken.
 */
export const useOnEvent = {
    rules: 'all',
    version: '2.2.2',
    category: 'uses',
    generic: true,
    documents: ['activity'],
    rest: [
        {
            pass: 'actorShort',
            macro: short,
            priority: 50
        },
        {
            pass: 'actorLong',
            macro: long,
            priority: 50
        }
    ],
    roll: [
        {
            pass: 'actorPreambleComplete',
            macro: attackAction,
            priority: 200,
            canOverlap: true
        },
        {
            pass: 'actorRollFinished',
            macro: itemUsed,
            priority: 200,
            canOverlap: true
        },
        {
            pass: 'targetRollFinished',
            macro: damaged,
            priority: 200,
            canOverlap: true
        },
        {
            pass: 'sceneAttackRollComplete',
            macro: nearbyAttack,
            priority: 200,
            canOverlap: true
        }
    ],
    combat: [
        {
            pass: 'actorTurnStart',
            macro: turnStart,
            priority: 50
        },
        {
            pass: 'actorTurnEnd',
            macro: turnEnd,
            priority: 50
        },
        {
            pass: 'nearbyTurnEnd',
            macro: nearbyTurnEnd,
            priority: 50,
            configDistance: 'range',
            canOverlap: true
        },
        {
            pass: 'actorPreInitiative',
            macro: initiative,
            priority: 50
        }
    ],
    genericConfig: {
        events: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Events.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Events.Hint',
            options: [
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ShortRest', value: 'short'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.LongRest', value: 'long'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.TurnStart', value: 'turnStart'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.TurnEnd', value: 'turnEnd'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ItemUsed', value: 'itemUsed'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Initiative', value: 'initiative'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.NearbyTurnEnd', value: 'nearbyTurnEnd'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Damaged', value: 'damaged'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.NearbyAttack', value: 'nearbyAttack'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.AttackAction', value: 'attackAction'}
            ]
        },
        poolCondition: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.PoolCondition.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.PoolCondition.Hint',
            options: [
                {label: 'CHRISPREMADES.Config.None', value: ''},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Empty', value: 'empty'},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.NotFull', value: 'notFull'}
            ]
        },
        hpCondition: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.HpCondition.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.HpCondition.Hint',
            options: [
                {label: 'CHRISPREMADES.Config.None', value: ''},
                {label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Bloodied', value: 'bloodied'}
            ]
        },
        damageThreshold: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.DamageThreshold.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.DamageThreshold.Hint'
        },
        damageTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageType',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.DamageTypes.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        whileIncapacitated: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.WhileIncapacitated.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.WhileIncapacitated.Hint'
        },
        identifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Identifiers.Hint'
        },
        activityIdentifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ActivityIdentifiers.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ActivityIdentifiers.Hint'
        },
        excludeActivityIdentifiers: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ExcludeActivityIdentifiers.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ExcludeActivityIdentifiers.Hint'
        },
        spellLevels: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.SpellLevels.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.SpellLevels.Hint',
            get options() { return constants.spellSlotOptions; }
        },
        activationTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ActivationTypes.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ActivationTypes.Hint',
            get options() { return Object.entries(CONFIG.DND5E.activityActivationTypes).map(([value, {label}]) => ({value, label})); }
        },
        ownTurn: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.OwnTurn.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.OwnTurn.Hint'
        },
        consumedItems: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ConsumedItems.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ConsumedItems.Hint'
        },
        attackType: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.AttackType.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.attackTypeOptions]; }
        },
        chargeDistance: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ChargeDistance.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.ChargeDistance.Hint'
        },
        criticalHit: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.CriticalHit.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.CriticalHit.Hint'
        },
        maxTargetSize: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.MaxSize',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.MaxTargetSize.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.sizeOptions]; }
        },
        requiredEffects: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.RequiredEffects.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.RequiredEffects.Hint'
        },
        opportunityAttack: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.OpportunityAttack.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.OpportunityAttack.Hint'
        },
        requireHit: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.RequireHit.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.RequireHit.Hint'
        },
        attackerEffects: {
            default: [],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.AttackerEffects.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.AttackerEffects.Hint'
        },
        range: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Range',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Range.Hint'
        },
        areaTargets: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.AreaTargets.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.AreaTargets.Hint'
        },
        disposition: {
            default: 'any',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Common.Disposition',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Disposition.Hint',
            options: [
                {label: 'CHRISPREMADES.Macros.Generic.RollBonus.Disposition.Any', value: 'any'},
                {label: 'CHRISPREMADES.Macros.Generic.RollBonus.Disposition.Enemy', value: 'enemy'},
                {label: 'CHRISPREMADES.Macros.Generic.RollBonus.Disposition.Ally', value: 'ally'}
            ]
        },
        canSee: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.CanSee.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.CanSee.Hint'
        },
        requireReaction: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.RequireReaction.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.RequireReaction.Hint'
        },
        targetGrappled: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.TargetGrappled.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.TargetGrappled.Hint'
        },
        sameTargets: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.SameTargets.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.SameTargets.Hint'
        },
        exclusive: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Exclusive.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Exclusive.Hint'
        },
        confirm: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.PromptToUse',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Confirm.Hint'
        },
        prompt: {
            default: '',
            type: 'text',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Prompt.Label',
            hint: 'CHRISPREMADES.Macros.Generic.UseOnEvent.Prompt.Hint'
        }
    }
};
const configKeys = Object.keys(useOnEvent.genericConfig);
