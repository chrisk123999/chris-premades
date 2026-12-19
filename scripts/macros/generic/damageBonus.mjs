import {actorUtils, automationUtils, combatUtils, constants, DamageBonus, dataUtils, documentUtils, effectUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../proxy.mjs';
import {damageTypeConfig, matchesItem, rollFilterConfig} from './rollFilter.mjs';
function getSourceItem(document) {
    if (document.documentName === 'Item') return document;
    if (document.parent?.documentName === 'Item') return document.parent;
    const origin = effectUtils.getOriginSync(document);
    if (origin?.documentName === 'Item') return origin;
    if (origin?.documentName === 'ActiveEffect') return origin.parent?.documentName === 'Item' ? origin.parent : undefined;
    return origin?.item;
}
function matchesRoll(config, workflow, document) {
    if (config.applyTo === 'damage' && !workflow.activity.hasDamage) return false;
    if (config.applyTo === 'healing' && !workflow.activity.hasHealing) return false;
    if (config.excludeSelf && workflow.item && workflow.item.uuid === getSourceItem(document)?.uuid) return false;
    if (config.ownTurn && workflow.token && !combatUtils.isOwnTurn(workflow.token.document)) return false;
    if (config.requireAdvantage && !workflow.attackRoll?.hasAdvantage) return false;
    if (config.combatRound && workflow.token?.document.combatant?.combat?.round !== config.combatRound) return false;
    if (config.attackModes.length && !config.attackModes.includes(workflow.attackMode)) return false;
    if (config.attackType.length) {
        const thrown = config.thrownRanged && workflowUtils.isAttackType(workflow, 'rangedWeaponAttack') && workflow.item.system.properties?.has('thr');
        if (!thrown && !workflowUtils.isAttackType(workflow, config.attackType)) return false;
    }
    if (config.damageType.length) {
        const rolled = workflowUtils.getDamageTypes(workflow.damageRolls);
        if (!config.damageType.some(type => rolled.has(type))) return false;
    }
    const classIdentifier = workflow.item.system.classIdentifier;
    if (config.sourceClasses && classIdentifier && !config.sourceClasses.split(',').some(value => value.trim() === classIdentifier)) return false;
    return matchesItem(config, workflow);
}
function qualifyingTargets(config, workflow, combatData, stamps) {
    const narrowingKeys = ['requireHit', 'targetEffects', 'targetCreatureTypes', 'attackerRange', 'oncePerTurnPerTarget', 'targetWounded', 'targetStatuses', 'targetGrappled', 'allyNearTarget'];
    if (!narrowingKeys.some(key => Array.isArray(config[key]) ? config[key].length : config[key])) return;
    const attacker = workflow.token?.document;
    const grappled = attacker && config.targetGrappled ? tokenUtils.getGrappled(attacker) : [];
    const isAlly = other => other.id !== attacker.id && other.disposition === attacker.disposition;
    const hasEffect = actor => !config.targetEffects.length || config.targetEffects.some(identifier => documentUtils.getEffectByIdentifier(actor, identifier, {multiple: true, sourceActor: workflow.actor}).length);
    const hasType = actor => !config.targetCreatureTypes.length || config.targetCreatureTypes.includes(actorUtils.typeOrRace(actor));
    const inRange = token => !config.attackerRange || (attacker && token.object && tokenUtils.isWithinDistance(attacker, token, config.attackerRange));
    const fresh = token => !config.oncePerTurnPerTarget || !combatData || !combatUtils.isStampedThisTurn(stamps, token.id, combatData);
    const wounded = actor => !config.targetWounded || actorUtils.isWounded(actor);
    const hasStatus = actor => config.askWithoutStatus || hasTargetStatus(config, actor);
    const isGrappled = token => !config.targetGrappled || grappled.some(other => other.id === token.id);
    const allyNear = token => !config.allyNearTarget || (!!attacker && tokenUtils.findNearby(token, config.allyNearTarget, {includeIncapacitated: false}).some(isAlly));
    return (config.requireHit ? workflow.hitTargets : workflow.targets).documents.filter(token =>
        token.actor && hasEffect(token.actor) && hasType(token.actor) && inRange(token) && fresh(token) && wounded(token.actor) && hasStatus(token.actor) && isGrappled(token) && allyNear(token)
    );
}
function hasTargetStatus(config, actor) {
    return !config.targetStatuses.length || config.targetStatuses.some(status => actor.statuses.has(status));
}
async function damage({document, macroClass: {identifier, source}, workflow}) {
    if (!workflow.targets.count || (!workflow.activity.hasDamage && !workflow.activity.hasHealing)) return;
    if (!itemUtils.getEquipmentState(document)) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', identifier, configKeys);
    if (!config.bonus.length) return Logging.addMacroWarning(source, identifier, `Damage Bonus skipped: no bonus formula configured. (document) ${document.uuid}`);
    const combatData = (config.oncePerTurn || config.oncePerTurnPerTarget) && workflow.token ? tokenUtils.getCombatData(workflow.token.document) : undefined;
    const stamps = document.flags['chris-premades']?.damageBonus?.stamps ?? [];
    if (config.oncePerTurn && combatData && combatUtils.isStampedThisTurn(stamps, workflow.token.id, combatData)) return;
    const multiSingleTarget = workflow.workflowOptions['chris-premades']?.multiSingleTarget;
    const trackLastUse = !config.everyRoll && multiSingleTarget;
    if (trackLastUse && document.flags['chris-premades']?.lastUse === multiSingleTarget.rollID) return;
    const needsHit = config.everyRoll || config.useActivityCosts || multiSingleTarget?.remainingAttacks > 1;
    let optional = config.prompt || (!config.contextual && !config.everyRoll && needsHit);
    if (needsHit && workflow.activity.hasAttack && !workflow.hitTargets.count) return;
    if (config.useActivityCosts && !workflow.hitTargets.count) return;
    if (!matchesRoll(config, workflow, document)) return;
    const targets = qualifyingTargets(config, workflow, combatData, stamps);
    if (targets && !targets.length) return;
    if (config.askWithoutStatus && (targets ?? workflow.targets.documents).some(token => token.actor && !hasTargetStatus(config, token.actor))) optional = true;
    const bonus = new DamageBonus(document, {
        roll: new CONFIG.Dice.DamageRoll(config.bonus, {...dataUtils.getFormulaData({document, workflow}), ...(config.bonus.includes('@attackMod') && {attackMod: workflow.activity?.getRollData().mod ?? 0})}),
        maxTargets: config.maxTargets || undefined,
        allowCritical: config.allowCritical,
        type: config.bonusDamageType,
        optional
    }).withOnUse(async ({bonus}) => {
        if (trackLastUse) await documentUtils.setFlag(document, 'chris-premades', 'lastUse', multiSingleTarget.rollID);
        const usedOn = bonus.targets.size ? Array.from(bonus.targets) : workflow.hitTargets.documents;
        if (combatData?.inCombat) {
            let next = config.oncePerTurn ? combatUtils.addTurnStamp(stamps, workflow.token.id, combatData) : stamps;
            if (config.oncePerTurnPerTarget) next = usedOn.reduce((current, token) => combatUtils.addTurnStamp(current, token.id, combatData), next);
            await documentUtils.setFlag(document, 'chris-premades', 'damageBonus.stamps', next);
        }
        const used = workflowUtils.getWorkflowProperty(workflow, 'damageBonus') ?? {};
        workflowUtils.setWorkflowProperty(workflow, 'damageBonus', {...used, [document.uuid]: {formula: bonus.roll.formula, total: bonus.roll.total, type: bonus.roll.options.type, targets: usedOn.map(token => token.uuid)}});
        await workflowUtils.rollConfiguredSource(bonus, config, Array.from(bonus.targets ?? []));
    });
    if (targets) bonus.targets = bonus.targetOptions = targets;
    if (config.useActivityCosts) {
        const activity = config.rollActivity ? document.system.activities?.get(config.rollActivity) : undefined;
        bonus.withDefaultCosts({activity}).withFormulaScaling(config.bonus).initialize(workflow);
        if (!DamageBonus.CheckCost(bonus)) return Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(document), 'Not enough uses or resources.');
    }
    return bonus;
}
/**
 * Adds a bonus formula to the actor's matching damage or healing rolls, either offered as an optional bonus or applied
 * automatically. Its options limit which rolls and targets qualify. Each used bonus is recorded on the workflow
 * property `damageBonus`, keyed by the bonus document's uuid, as `{formula, total, type, targets}`.
 */
export const damageBonus = {
    rules: 'all',
    version: '2.2.0',
    category: 'damage',
    generic: true,
    documents: ['activeeffect', 'item'],
    roll: [
        {
            pass: 'actorOptionalBonusDamage',
            macro: damage,
            priority: 250
        }
    ],
    genericConfig: {
        bonus: {
            default: '',
            type: 'formula',
            label: 'CHRISPREMADES.Config.DamageBonus',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.Bonus.Hint',
            category: 'damage'
        },
        bonusDamageType: {
            default: [],
            type: 'select-many',
            category: 'damage',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.BonusDamageType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.BonusDamageType.Hint',
            get options() { return constants.damageTypeOptions; }
        },
        applyTo: {
            default: 'damage',
            type: 'select',
            category: 'damage',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.ApplyTo.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.ApplyTo.Hint',
            options: [
                {label: 'DND5E.HEAL.Type.HealingShort', value: 'healing'},
                {label: 'DND5E.Damage', value: 'damage'},
                {label: 'DND5E.DistAny', value: 'any'}
            ]
        },
        allowCritical: {
            default: true,
            type: 'checkbox',
            category: 'damage',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.Critical.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.Critical.Hint'
        },
        contextual: {
            default: false,
            type: 'checkbox',
            category: 'damage',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.Contextual.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.Contextual.Hint'
        },
        everyRoll: {
            default: false,
            type: 'checkbox',
            category: 'damage',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.EveryRoll.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.EveryRoll.Hint'
        },
        maxTargets: {
            default: 0,
            type: 'number',
            category: 'damage',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.MaxTargets.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.MaxTargets.Hint'
        },
        attackType: {
            default: '',
            type: 'select',
            category: 'rolls',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
            get options() { return constants.attackTypeOptions; }
        },
        attackModes: {
            default: [],
            type: 'select-many',
            category: 'rolls',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.AttackModes.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.AttackModes.Hint',
            get options() { return Object.entries(CONFIG.DND5E.attackModes).map(([value, {label}]) => ({value, label})); }
        },
        thrownRanged: {
            default: false,
            type: 'checkbox',
            category: 'rolls',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.ThrownRanged.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.ThrownRanged.Hint'
        },
        damageType: damageTypeConfig,
        ...rollFilterConfig,
        requireAdvantage: {
            default: false,
            type: 'checkbox',
            category: 'rolls',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.RequireAdvantage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.RequireAdvantage.Hint'
        },
        excludeSelf: {
            default: false,
            type: 'checkbox',
            category: 'rolls',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.ExcludeSelf.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.ExcludeSelf.Hint'
        },
        requireHit: {
            default: false,
            type: 'checkbox',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.RequireHit.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.RequireHit.Hint'
        },
        attackerRange: {
            default: 0,
            type: 'number',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.AttackerRange.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.AttackerRange.Hint'
        },
        targetWounded: {
            default: false,
            type: 'checkbox',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetWounded.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetWounded.Hint'
        },
        targetStatuses: {
            default: [],
            type: 'select-many',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetStatuses.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetStatuses.Hint',
            get options() { return constants.statusOptions; }
        },
        askWithoutStatus: {
            default: false,
            type: 'checkbox',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.AskWithoutStatus.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.AskWithoutStatus.Hint'
        },
        targetGrappled: {
            default: false,
            type: 'checkbox',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetGrappled.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetGrappled.Hint'
        },
        allyNearTarget: {
            default: 0,
            type: 'number',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.AllyNearTarget.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.AllyNearTarget.Hint'
        },
        targetEffects: {
            default: [],
            type: 'selectIdentifiers',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetEffects.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetEffects.Hint'
        },
        targetCreatureTypes: {
            default: [],
            type: 'select-many',
            category: 'targeting',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetCreatureTypes.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.TargetCreatureTypes.Hint',
            get options() { return constants.creatureTypeOptions; }
        },
        useActivityCosts: {
            default: false,
            type: 'checkbox',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.Common.Costs',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.UseActivityCosts.Hint'
        },
        rollActivity: {
            default: '',
            type: 'selectActivity',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.Common.RollActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.RollActivity.Hint'
        },
        rollItem: {
            default: false,
            type: 'checkbox',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.Common.RollItem.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.RollItem.Hint'
        },
        prompt: {
            default: false,
            type: 'checkbox',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.Prompt.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.Prompt.Hint'
        },
        oncePerTurn: {
            default: false,
            type: 'checkbox',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.OncePerTurn.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.OncePerTurn.Hint'
        },
        oncePerTurnPerTarget: {
            default: false,
            type: 'checkbox',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.OncePerTurnPerTarget.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.OncePerTurnPerTarget.Hint'
        },
        ownTurn: {
            default: false,
            type: 'checkbox',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.AttackRider.OwnTurn.Label',
            hint: 'CHRISPREMADES.Macros.Generic.AttackRider.OwnTurn.Hint'
        },
        combatRound: {
            default: 0,
            type: 'number',
            category: 'uses',
            label: 'CHRISPREMADES.Macros.Generic.DamageBonus.CombatRound.Label',
            hint: 'CHRISPREMADES.Macros.Generic.DamageBonus.CombatRound.Hint'
        }
    }
};
export const damageBonusToOneRoll = {
    rules: 'all',
    version: '2.1.14',
    roll: damageBonus.roll,
    genericConfig: damageBonus.genericConfig
};
const configKeys = Object.keys(damageBonus.genericConfig);
