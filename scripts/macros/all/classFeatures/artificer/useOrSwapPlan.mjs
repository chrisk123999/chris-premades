import {actorUtils, automationUtils, compendiumUtils, constants, dialogUtils, documentUtils, effectUtils, genericUtils, itemUtils, Logging, rollUtils, workflowUtils} from '../../../../proxy.mjs';
import {cpr} from '../../../../module.mjs';
const keys = {
    swapActivity: 'swap-plan',
    createActivity: 'create-plan',
    infusionIdentifier: 'infusion',
    itemHolder: 'artificerItemHolder',
    planIdentifier: 'magic-item-plans',
    createdItemFlag: 'artificerMagicItem',
    infusionOptionsMarker: 'infusionOptions',
    calledEventInfusionItems: 'infusionItems',
    calledEventPlanFilter: 'artificerPlanFilter',
    planTemplateFlag: 'artificerPlanTemplateUuid',
    preselectedMarker: 'preselectedArtificerPlan',
    prechecksComplete: 'infusionPrechecksComplete',
    createdEffectIdentifier: 'createdArtificerPlan'
};
async function swapPlan({macroClass: {identifier, source}, workflow}) {
    const data = await getConfig(workflow, source, identifier);
    if (!data) return;
    data.packIds = [];
    data.predicates = [];
    data.tab = 'physical';
    if (data.compendium?.length) data.packIds = data.compendium.map(c => c.split(':')[1]);
    const existing = getPlansAndInfusions(workflow.actor, source);
    if (existing.length > data.known)
        return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.All.ArtificerPlans.MaxKnown', {notify: 'warn', format: {count: existing.length, max: data.known}});
    let selected = await fromUuid(workflowUtils.getWorkflowProperty(workflow, keys.preselectedMarker));
    if (!selected) {
        const belowLimit = existing.length < data.known;
        const prompt = _loc('CHRISPREMADES.Macros.All.ArtificerPlans.ChooseSwapPlan');
        if (belowLimit) {
            const template = await getPlanTemplate(identifier, source);
            if (template) {
                template.name = _loc('CHRISPREMADES.Macros.All.ArtificerPlans.LearnNew');
                template.id = 'makeNewPlan';
                existing.push(template);
            }
        }
        selected = await dialogUtils.selectDocumentDialog(workflow.item.name, prompt, existing, {displayTooltips: true});
    }
    if (!selected) return Logging.addMacroWarning(source, identifier, 'Artificer plan swap exited early due to a declined prompt.');
    if (selected.id === 'makeNewPlan') selected = false;
    await automationUtils.calledEvent(keys.calledEventPlanFilter, workflow.actor, {canOverlap: true, data});
    if (data.itemTypes?.length) genericUtils.setProperty(data, 'lockedFilters.types', new Set(data.itemTypes));
    if (data.predicates?.length) data.filterPredicate = entry => data.predicates.every(fn => fn(entry));
    const plan = (await compendiumUtils.selectFromCompendiumBrowser(data.tab, {
        maxAmount: 1,
        icon: workflow.item.img,
        title: workflow.item.name,
        hint: _loc('CHRISPREMADES.Macros.All.ArtificerPlans.Choose'),
        ...data
    }))?.[0];
    if (!plan) return;
    let planData;
    const options = {};
    const planIsInfusion = documentUtils.getIdentifier(plan).startsWith(keys.infusionIdentifier);
    if (planIsInfusion) {
        planData = plan.toObject();
        options.recursive = false;
        options.diff = false;
    } else {
        planData = {
            name: `${_loc(`CHRISPREMADES.Macros.Modern.ReplicateMagicItem.PlanName`)}: ${plan.name}`,
            flags: {[source]: {[keys.planTemplateFlag]: plan.uuid}},
            system: {description: {value: plan.system.description.value ?? ''}}
        };
    }
    genericUtils.setProperty(planData, 'flags.dnd5e.advancementOrigin', workflow.actor.classes[data.classIdentifier]?.id ?? '');
    if (!selected) {
        if (!planIsInfusion) {
            const template = await getPlanTemplate(identifier, source);
            if (!template) return;
            planData.name = `${template.name}: ${plan.name}`;
            planData = genericUtils.mergeObject(template, planData);
        }
        await itemUtils.createItems(workflow.actor, [planData]);
    } else {
        if (!planIsInfusion && documentUtils.getIdentifier(selected).startsWith(keys.infusionIdentifier)) {
            const template = await getPlanTemplate(identifier, source);
            if (!template) return;
            planData.name = `${template.name}: ${plan.name}`;
            planData = genericUtils.mergeObject(template, planData);
            options.recursive = false;
            options.diff = false;
        }
        const created = actorUtils.getEffectByIdentifier(workflow.actor, keys.createdEffectIdentifier, {multiple: true});
        const thisPlan = created.find(p => p.origin === selected.uuid);
        if (thisPlan) await documentUtils.deleteDocument(thisPlan); // created item or infusion should be dependent on this effect
        await documentUtils.update(selected, planData, options);
    }
}
async function usePlan({macroClass: {identifier, source}, workflow}) {
    const config = await getConfig(workflow, source, identifier);
    if (!config) return;
    if (config.requireTools?.length && !actorUtils.hasTools(workflow.actor, config.requireTools)) {
        const tools = constants.toolOptions.filter(o => config.requireTools.includes(o.value)).map(t => t.label).join(', ');
        return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Modern.TinkersMagic.NeedTools', {notify: 'warn', format: {feature: workflow.item.name, tools}});
    }
    const created = actorUtils.getEffectByIdentifier(workflow.actor, keys.createdEffectIdentifier, {multiple: true});
    if (created.length >= config.createdLimit)
        return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.All.ArtificerPlans.MaxCreated', {notify: 'warn', format: {count: created.length, max: config.createdLimit}});
    let selected = await fromUuid(workflowUtils.getWorkflowProperty(workflow, keys.preselectedMarker));
    if (selected && created.some(e => e.origin === selected.uuid))
        return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.All.ArtificerPlans.AlreadyCreated', {notify: 'warn', format: {item: selected.name}});
    if (!selected) {
        let plans = getPlansAndInfusions(workflow.actor, source);
        if (!plans.length) return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.All.ArtificerPlans.NoPlans', {notify: 'warn'});
        plans = plans.filter(p => !created.some(c => c.origin === p.uuid));
        if (!plans.length) return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.All.ArtificerPlans.AllCreated', {notify: 'warn'});
        selected = await dialogUtils.selectDocumentDialog(workflow.item.name, 'CHRISPREMADES.Macros.All.ArtificerPlans.Create', plans, {displayTooltips: true});
    }
    if (!selected) return;
    const itemHolder = await fromUuid(workflowUtils.getWorkflowProperty(workflow, keys.itemHolder)) ?? workflow.targets.documents[0] ?? workflow.token?.document;
    if (!itemHolder) Logging.addMacroWarning(source, identifier, 'Feature was used without a token on a scene.');
    if (documentUtils.getIdentifier(selected).startsWith(keys.infusionIdentifier)) {
        const infusionActivity = itemUtils.getActivityByIdentifier(selected, keys.createActivity);
        if (!infusionActivity)
            return Logging.addMacroWarning(source, identifier, `Artificer infusion failed due to missing create activity with identifier: ${keys.createActivity}`);
        const options = {};
        workflowUtils.setWorkflowProperty(options, keys.prechecksComplete, true);
        // infusion macro expected to hook up dependent active effect
        return await workflowUtils.syntheticActivityRoll(infusionActivity, itemHolder ? [itemHolder] : [], {options});
    }
    const data = (await fromUuid(selected.flags[source]?.[keys.planTemplateFlag]))?.toObject();
    if (!data) return Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Modern.ReplicateMagicItem.NotFound', {notify: 'warn', format: {item: selected.name}});
    genericUtils.setProperty(data, `flags.${source}.${keys.createdItemFlag}`, selected.uuid);
    const targetActor = itemHolder?.actor ?? workflow.actor;
    const createdItem = (await itemUtils.createItems(targetActor, [data]))?.[0];
    if (!createdItem) return Logging.addMacroWarning(source, identifier, `Artificer replicate item failed to create item. (plan name) ${selected.name} (plan uuid) ${selected.uuid}`);
    const parentEffect = (await effectUtils.createEffects(workflow.actor, [{
        name: `[${targetActor.name}] ${createdItem.name}`,
        img: selected.img,
        origin: selected.uuid,
        flags: {
            cat: {identifier: keys.createdEffectIdentifier},
            dae: {stackable: 'noneName'}
        }
    }], {parentEntity: createdItem}))?.[0];
    if (!parentEffect) return Logging.addMacroWarning(source, identifier, `Artificer replicate item failed to create parent effect. (plan name) ${selected.name} (plan uuid) ${selected.uuid}`);
    await documentUtils.makeDependent(parentEffect, [createdItem]);
}
async function added({actor, macroClass: {identifier, rules, source}}) {
    if (rules !== '2024') return;
    const template = await getPlanTemplate(identifier, source);
    if (template) await markPlansNotPrepared(source, actor, template, identifier);
}
async function fromPlanSwapPlan({actor, document: activity}) {
    return await rollFeature(actor, keys.swapActivity, activity.item);
}
async function fromPlanCreatePlan({actor, document: activity, macroClass: {source, identifier}}) {
    if (activity.item.flags[source]?.[keys.planTemplateFlag])
        return await rollFeature(actor, keys.createActivity, activity.item);
    await markPlansNotPrepared(source, actor, activity.item, identifier);
    return true;
}
async function preInfusion({workflow}) {
    if (!workflowUtils.getWorkflowProperty(workflow, keys.prechecksComplete)) {
        rollFeature(workflow.actor, keys.createActivity, workflow.item, workflow.targets.documents);
        workflow.aborted = true;
        return true;
    }
    const infusionIdentifier = documentUtils.getIdentifier(workflow.item);
    const targetActor = workflow.targets.documents[0]?.actor ?? workflow.actor;
    const items = (await automationUtils.calledEvent(keys.calledEventInfusionItems, workflow.actor, {
        canOverlap: true,
        multiResult: true,
        data: {infusionIdentifier, targetActor}
    }))?.flat().filter(i => i instanceof Item.implementation);
    if (!items?.length) return;
    const uniqueItems = [...new Map(items.map(item => [item.id, item])).values()];
    workflowUtils.setWorkflowProperty(workflow, keys.infusionOptionsMarker, uniqueItems.map(item => item.uuid));
}
// helpers
async function getConfig(workflow, source, identifier) {
    const config = automationUtils.getConfigValues(workflow.item, Object.keys(swapArtificerPlan.config));
    const data = {
        ...config,
        createdLimit: (await rollUtils.rollDice(config.limit, {document: workflow.activity}))?.total ?? 0,
        known: (await rollUtils.rollDice(config.known, {document: workflow.activity}))?.total ?? 0
    };
    data.itemTypes = [...data.itemTypes];
    if (actorUtils.getItemByIdentifier(workflow.actor, 'armor-modifications')) data.createdLimit += 2;
    if (actorUtils.getItemByIdentifier(workflow.actor, 'improved-armorer')) {
        data.createdLimit += 1;
        data.known += 1;
    }
    if (data.known && data.createdLimit) return data;
    Logging.addMacroWarning(source, identifier, `Artificer class scale formula could not be evaluated: (known plans) ${config.known} | (created limit) ${config.limit}`);
}
function getPlansAndInfusions(actor, source) {
    const all = [];
    for (const item of actor.itemTypes.feat) {
        const id = documentUtils.getIdentifier(item);
        if (id.startsWith(keys.planIdentifier)) {
            if (!item.flags[source]?.[keys.planTemplateFlag]) continue;
            all.push(item);
            continue;
        }
        if (id.startsWith(keys.infusionIdentifier)) all.push(item);
    }
    return all;
}
async function getPlanTemplate(identifier, source) {
    const template = await compendiumUtils.getDocumentByIdentifier(cpr.packs.modern.features, keys.planIdentifier, {object: true});
    if (!template) {
        Logging.addMacroWarning(source, identifier, `Missing pack item for modern artificer plans! (pack) ${cpr.packs.modern.features} | (identifier) ${keys.planIdentifier}`);
        return;
    }
    return template;
}
async function markPlansNotPrepared(source, actor, planTemplate, identifier) {
    const name = _loc('CHRISPREMADES.Macros.Modern.ReplicateMagicItem.PlanName');
    const unprepared = actor.itemTypes.feat.filter(
        i => !i.flags[source]?.[keys.planTemplateFlag] && i.name.includes(name)
    );
    if (!unprepared.length) return;
    const notPrepared = _loc('CHRISPREMADES.Macros.All.ArtificerPlans.NotPrepared');
    const itemName = i => i.name.split(':')[1]?.trim() || i.name;
    const updates = unprepared.map(u => genericUtils.mergeObject(genericUtils.duplicate(planTemplate), {
        name: `${notPrepared} ${name}: ${itemName(u)}`,
        _id: u._id
    }));
    Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.All.ArtificerPlans.NotPreparedPrompt', {notify: 'warn', format: {
        items: unprepared.map(i => itemName(i)).join(', ')
    }});
    await documentUtils.updateEmbeddedDocuments(actor, 'Item', updates);
}
async function rollFeature(actor, activityID, plan, targets) {
    const feature = actorUtils.getItemByIdentifiers(actor, ['replicate-magic-item', 'infuse-item'], {type: 'feat'});
    if (!feature) {
        Logging.addMacroWarning('chris-premades', 'artificer-plan', `Artificer plan exited early without a Replicate Magic Item or Infuse Item feature. (actor) ${actor.uuid} (plan) ${plan.uuid}`);
        return true;
    }
    const activity = itemUtils.getActivityByIdentifier(feature, activityID);
    if (!activity) {
        Logging.addMacroWarning('chris-premades', 'artificer-plan', `Artificer plan exited early with a missing activity. (item) ${feature.uuid} (activity identifier) ${activityID}`);
        return true;
    }
    const options = {};
    workflowUtils.setWorkflowProperty(options, keys.preselectedMarker, plan.uuid);
    await workflowUtils.syntheticActivityRoll(activity, targets, {options});
    return true;
}
export const swapArtificerPlan = {
    version: '2.1.13',
    rules: 'all',
    notes: 'Target a willing creature to create an item or infusion in their inventory. The item is otherwise made on this character.\n\nUse the "actorArtificerPlanFilter" called event (async) to modify the compendium filters used to present plans to learn.\n\tData available: classIdentifier, createdLimit, itemTypes, known, packIds, tab.\nSet additional required filters under "lockedFilters.additional".\nReturn an item or array of items from the "actorInfusionItems" called event (async) to create the list of items available for an infusion.\n\tData available: infusionIdentifier, targetActor.',
    keys,
    getPlansAndInfusions,
    roll: [
        {
            pass: 'activityRollFinished',
            macro: swapPlan,
            priority: 50
        }
    ],
    item: [
        {
            pass: 'created',
            macro: added,
            priority: 50
        },
        {
            pass: 'medkit',
            macro: added,
            priority: 50
        },
        {
            pass: 'munched',
            macro: added,
            priority: 50
        }
    ],
    config: {
        known: {
            default: '',
            type: 'formula',
            label: 'CHRISPREMADES.Macros.All.ArtificerPlans.Known',
            category: 'behavior'
        },
        limit: {
            default: '',
            type: 'formula',
            label: 'CHRISPREMADES.Macros.All.ArtificerPlans.Limit',
            category: 'behavior'
        },
        classIdentifier: {
            default: 'artificer',
            type: 'text',
            label: 'CHRISPREMADES.Config.ClassIdentifier',
            category: 'behavior'
        },
        compendium: {
            default: [],
            type: 'packOrFolderMultiSelect',
            documentType: 'Item',
            mode: 'pack',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.All.ArtificerPlans.CustomCompendium',
            hint: 'CHRISPREMADES.Macros.Modern.TinkersMagic.CustomCompendium.Hint'
        },
        itemTypes: {
            default: ['consumable', 'container', 'equipment', 'loot', 'tool', 'weapon'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.ItemTypes',
            hint: 'CHRISPREMADES.Macros.Generic.Common.ItemType.Hint',
            get options() { return constants.physicalItemTypes; }
        },
        requireTools: {
            default: ['tinker'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Modern.TinkersMagic.RequireTools.Label',
            hint: 'CHRISPREMADES.Macros.Modern.TinkersMagic.RequireTools.Hint',
            get options() { return constants.toolOptions; }
        }
    }
};
export const useArtificerPlan = {
    version: swapArtificerPlan.version,
    rules: swapArtificerPlan.rules,
    roll: [
        {
            pass: 'activityRollFinished',
            macro: usePlan,
            priority: 50
        }
    ]
};
export const fromPlanSwapArtificerPlan = {
    version: swapArtificerPlan.version,
    rules: swapArtificerPlan.rules,
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: fromPlanSwapPlan,
            priority: 50
        }
    ]
};
export const fromPlanCreateArtificerPlan = {
    version: swapArtificerPlan.version,
    rules: swapArtificerPlan.rules,
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: fromPlanCreatePlan,
            priority: 50
        }
    ]
};
export const infusionPrechecks = {
    version: swapArtificerPlan.version,
    rules: swapArtificerPlan.rules,
    roll: [
        {
            pass: 'activityPreItemRoll',
            macro: preInfusion,
            priority: 50
        }
    ]
};
