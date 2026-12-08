import {actorUtils, automationUtils, dataUtils, dialogUtils, documentUtils, effectUtils, Logging, queryUtils, workflowUtils} from '../../../../proxy.mjs';
async function targeted({document: activity, workflow}) {
    if (workflow.item.type !== 'spell') return;
    const id = documentUtils.getIdentifier(workflow.item);
    const config = automationUtils.getConfigValues(activity.item, ['auto', 'spells']);
    if (id === 'mending' && actorUtils.isWounded(activity.actor)) {
        const userId = queryUtils.firstOwner(activity.actor, true);
        if (workflow.actor.uuid === activity.actor.uuid || config.auto || await dialogUtils.confirmUseItem(activity.item, {userId}))
            return await workflowUtils.syntheticActivityRoll(activity, [], {userId});
        else return;
    }
    if (config.spells.length && !config.spells.includes(id)) return;
    const data = {
        img: activity.item.img,
        name: activity.item.name,
        flags: {
            cat: {noAnimation: true},
            dae: {expiryMode: 'delete'}
        },
        duration: {value: 1, units: 'seconds'},
        system: {changes: [{key: 'system.details.type.value', type: 'override', value: 'humanoid'}]}
    };
    dataUtils.setOrigin(data, activity);
    await effectUtils.createEffects(activity.actor, [data], {specialDuration: ['endOfWorkflow']});
}
async function doMending({document: activity, macroClass: {identifier, source}, workflow}) {
    const hd = activity.actor.system.attributes.hd;
    if (!hd.value) {
        Logging.addMacroWarning(source, identifier, 'DND5E.HitDiceNPCWarn', {format: {name: activity.actor.name}, notify: 'warn'});
        return workflow.aborted = true;
    }
    let denomination = hd.largestAvailable || ('d' + hd.denomination);
    if (hd.sizes?.filter(s => hd.bySize['d' + s]).size > 1) {
        const choice = (await dialogUtils.selectHitDie(activity.actor, activity.item.name, 'CHRISPREMADES.Macros.Modern.Healer.SelectHitDie'))?.[0];
        if (!choice?.amount) return workflow.aborted = true;
        denomination = choice.document.system.hd.denomination;
    }
    const roll = (await actorUtils.rollHitDie(activity.actor, {denomination, message: false}))?.[0];
    if (roll) await MidiQOL.addCardNote(workflow, await MidiQOL.midiRenderRoll(roll));
}
export const healingMachine = {
    name: 'Healing Machine',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'targetTargeting',
            macro: targeted,
            priority: 10 // before anything else filters out targets
        },
        {
            pass: 'activityPreambleComplete',
            macro: doMending,
            priority: 50
        }
    ],
    config: {
        auto: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.All.SneakAttack.Auto',
            hint: 'CHRISPREMADES.Macros.Legacy.HealingMachine'
        },
        spells: {
            default: ['cure-wounds', 'healing-word', 'mass-cure-wounds', 'mass-healing-word', 'spare-the-dying'],
            type: 'selectIdentifiers',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Identifiers',
            hint: 'CHRISPREMADES.Macros.Generic.Common.Identifier.Hint'
        }
    }
};
