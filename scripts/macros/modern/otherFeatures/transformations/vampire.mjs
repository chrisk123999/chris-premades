import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, documentUtils, itemUtils, Logging, queryUtils, workflowUtils} from '../../../../proxy.mjs';
function transformationStage(item) {
    const stage = Number(automationUtils.getConfigValue(item, 'stage'));
    if (stage) return stage;
    const stages = item.actor.items.map(i => Number(documentUtils.getIdentifier(i)?.match(/^stage-(\d)-(boon|flaw)-/)?.[1] ?? 0));
    return Math.max(1, ...stages);
}
async function biteDamage({document: biteActivity, workflow}) {
    if (!workflow.hitTargets.count) return;
    const document = biteActivity.item;
    const activity = itemUtils.getActivityByIdentifier(document, 'blood');
    if (!activity) return Logging.addMacroWarning('chris-premades', 'stage-1-boon-fanged-bite', 'Missing blood activity.');
    if (!await dialogUtils.confirm(document.name, 'CHRISPREMADES.Macros.Modern.Vampire.FangedBite.HasBlood', {userId: queryUtils.firstOwner(document.actor, true)})) return;
    const dc = 8 + document.actor.system.attributes.prof + transformationStage(document);
    const saveWorkflow = await workflowUtils.syntheticActivityDataRoll(activityUtils.getSaveDCModifiedActivityData(activity, dc), document, workflow.hitTargets.documents);
    if (!saveWorkflow?.failedSaves.count) return;
    const damageType = automationUtils.getConfigValue(document, 'damageType');
    await workflowUtils.bonusDamage(workflow, automationUtils.getConfigValue(document, 'formula'), {ignoreCrit: true, damageType, source: document.name});
    workflowUtils.setWorkflowProperty(workflow, 'fangedBite', workflow.damageRolls.at(-1).total);
}
async function biteHeal({document: activity, workflow}) {
    const document = activity.item;
    const biteTotal = workflowUtils.getWorkflowProperty(workflow, 'fangedBite');
    if (!biteTotal || !workflow.token) return;
    const damageType = automationUtils.getConfigValue(document, 'damageType');
    const rolledType = workflow.damageRolls.filter(roll => roll.options.type === damageType).reduce((sum, roll) => sum + roll.total, 0);
    if (!rolledType) return;
    const healing = Math.floor((workflow.damageList ?? []).reduce((total, entry) => {
        const typed = (entry.calculatedDamages ?? []).filter(part => part.type === damageType).reduce((sum, part) => sum + Math.max(0, part.value ?? 0), 0);
        return total + Math.min(typed, Math.max(0, entry.hpDamage ?? 0) + Math.max(0, entry.tempDamage ?? 0));
    }, 0) * Math.min(biteTotal / rolledType, 1));
    if (!healing) return;
    const {value, effectiveMax} = workflow.actor.system.attributes.hp;
    await workflowUtils.applyDamage([workflow.token.document], healing, 'healing');
    if (value >= effectiveMax || actorUtils.checkTrait(workflow.actor, 'di', 'healing')) return;
    await automationUtils.calledEvent('fangedBiteHealed', workflow.actor, {canOverlap: true, data: {item: document, healing}});
}
async function strigoiDamage({document, workflow}) {
    if (!workflow.advantage || workflow.disadvantage || !workflow.damageRolls?.length) return;
    if (documentUtils.getIdentifier(workflow.item) !== 'stage-1-boon-fanged-bite' || workflow.activity.identifier !== 'bite') return;
    const [first] = workflow.damageRolls;
    const dieIndex = first.terms.findIndex(term => term instanceof foundry.dice.terms.Die);
    const [base] = new Roll(automationUtils.getConfigValue(document, 'formula')).dice;
    if (dieIndex < 0 || !base) return;
    const scale = first.terms[dieIndex].number / (workflow.activity.damage.parts[0]?.number || 1);
    const data = first.toJSON();
    data.evaluated = false;
    data.terms = data.terms.map(term => term.results ? {...term, results: [], evaluated: false} : {...term, evaluated: false});
    data.terms[dieIndex] = {...data.terms[dieIndex], number: base.number * scale, faces: base.faces};
    const roll = CONFIG.Dice.DamageRoll.fromData(data);
    roll.resetFormula();
    workflow.damageRolls[0] = await roll.evaluate();
    await workflow.setDamageRolls(workflow.damageRolls);
}
async function feed({document: activity, workflow}) {
    const document = activity.item;
    const statuses = automationUtils.getConfigValue(document, 'statuses');
    const excludedTypes = automationUtils.getConfigValue(document, 'excludedTypes');
    const exhaustion = Number(automationUtils.getConfigValue(document, 'exhaustion'));
    const canFeed = actor => !excludedTypes.includes(actorUtils.typeOrRace(actor)) && statuses.some(status => status === 'charmed' ? actorUtils.hasStatusFromActor(actor, ['charmed'], workflow.actor) : actor.statuses.has(status));
    const targets = workflow.targets.documents.filter(token => token.actor && canFeed(token.actor));
    if (targets.length < workflow.targets.count) Logging.addMacroWarning('chris-premades', 'stage-1-flaw-the-sanguine-curse', 'CHRISPREMADES.Macros.Modern.Vampire.SanguineCurse.InvalidTarget', {notify: 'info'});
    if (!exhaustion) return;
    for (const token of targets) await documentUtils.update(token.actor, {'system.attributes.exhaustion': Math.min((token.actor.system.attributes.exhaustion ?? 0) + exhaustion, CONFIG.DND5E.conditionTypes.exhaustion.levels)});
}
export const fangedBite = {
    name: 'Stage 1 Boon: Fanged Bite',
    version: '2.1.12',
    rules: '2024',
    roll: [
        {
            pass: 'activityDamageRollBonuses',
            macro: biteDamage,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: biteHeal,
            priority: 50
        }
    ],
    config: {
        damageType: {
            default: 'necrotic',
            type: 'select',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.DamageType',
            hint: '',
            get options() { return constants.damageTypeOptions; }
        },
        formula: {
            default: '1d6',
            type: 'text',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Formula',
            hint: ''
        },
        stage: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Modern.Vampire.Stage',
            hint: 'CHRISPREMADES.Macros.Modern.Vampire.StageHint'
        }
    }
};
export const strigoiBloodline = {
    name: 'Stage 1 Boon: Strigoi Bloodline',
    version: '2.1.12',
    rules: '2024',
    roll: [
        {
            pass: 'actorDamageRoll',
            macro: strigoiDamage,
            priority: 200
        }
    ],
    config: {
        formula: {
            default: '2d4',
            type: 'text',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Formula',
            hint: ''
        }
    }
};
export const sanguineCurse = {
    name: 'Stage 1 Flaw: The Sanguine Curse',
    version: '2.1.12',
    rules: '2024',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: feed,
            priority: 50
        }
    ],
    config: {
        statuses: {
            default: ['charmed', 'incapacitated', 'paralyzed', 'restrained', 'unconscious'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.Conditions',
            hint: 'CHRISPREMADES.Macros.Modern.Vampire.SanguineCurse.StatusesHint',
            get options() { return constants.statusOptions; }
        },
        excludedTypes: {
            default: ['construct', 'undead'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Modern.Vampire.SanguineCurse.ExcludedTypesHint',
            get options() { return constants.creatureTypeOptions; }
        },
        exhaustion: {
            default: 1,
            type: 'number',
            category: 'homebrew',
            label: 'CHRISPREMADES.Macros.Modern.Vampire.SanguineCurse.Exhaustion',
            hint: ''
        }
    }
};
