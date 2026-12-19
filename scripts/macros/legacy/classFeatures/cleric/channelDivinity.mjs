import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, effectUtils, itemUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
async function collectChannelDivinities({macroClass: {identifier, source}, workflow}) {
    const activity = workflow.activity;
    const activities = await automationUtils.calledEvent('channelDivinityCleric', workflow.actor, {canOverlap: true, multiResult: true, data: {workflow}});
    const choices = activities.flat().filter(a => a instanceof dnd5e.dataModels.activity.BaseActivityData);
    if (!choices?.length) return Logging.addMacroWarning(source, identifier, `Channel Divinity exited early without finding any channel divinity options. (activity) ${activity.uuid}`);
    const options = {addNoneDocument: true, checkbox: true, max: 1};
    const choice = await dialogUtils.selectDocumentDialog(activity.item.name, 'CHRISPREMADES.Macros.All.ChannelDivinity', choices, options);
    if (!choice) {
        await workflow.refundConsumption();
        return;
    }
    await workflowUtils.syntheticActivityRoll(choice, workflow.targets.documents);
}
async function promptTurnUndead({data, document: activity}) {
    return itemUtils.getActivityByIdentifier(activity.item, 'turn-undead');
}
async function preTurnUndead({workflow}) {
    if (!workflow.targets.count) return;
    const validCreatures = automationUtils.getConfigValue(workflow.item, 'creatureTypes') ?? [];
    const targets = workflow.targets.documents.filter(t =>
        t.actor?.system.attributes.hp.value > 0 &&
        validCreatures.includes(actorUtils.typeOrRace(t.actor))
    );
    if (targets.length !== workflow.targets.count) await workflowUtils.updateTargets(workflow, targets);
}
async function postTurnUndead({macroClass: {identifier, source}, workflow}) {
    if (!workflow.failedSaves.count) return;
    const turnedEffect = (await workflow.activity.effects[0]?.getEffect()) ?? workflow.item.effects.contents[0];
    if (!turnedEffect) return Logging.addMacroWarning(source, identifier, `Turn Undead exited early without locating its active effect. (activity) ${workflow.activity.uuid}`);
    const destroyUndead = actorUtils.getItemByIdentifier(workflow.actor, 'sear-undead');
    if (destroyUndead) await workflowUtils.syntheticItemRoll(destroyUndead, workflow.failedSaves.documents);
    const turnData = documentUtils.getEffectData(workflow.activity, {id: turnedEffect.id});
    await Promise.all(workflow.failedSaves.documents.map(t => {
        if (t.actor?.system.attributes.hp.value === 0) return;
        return effectUtils.createEffects(t.actor, [turnData]);
    }));
}
export const channelDivinity = {
    name: 'Channel Divinity',
    version: '2.2.1',
    rules: '2014',
    notes: 'Use the "actorChannelDivinityCleric" called event (async) to add to the array of activities used as choices.\n\tData available: workflow.',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: collectChannelDivinities,
            priority: 50
        }
    ],
    called: [
        {
            pass: 'actorChannelDivinityCleric',
            macro: promptTurnUndead,
            priority: 200
        }
    ],
    config: {
        creatureTypes: {
            default: ['undead'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            get options() { return constants.creatureTypeOptions; }
        }
    },
    scales: [
        {
            itemKey: 'class:cleric',
            identifier: 'channel-divinity',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'channel-divinity',
                    type: 'number',
                    scale: {
                        2: {value: 1},
                        6: {value: 2},
                        18: {value: 3}
                    }
                },
                name: 'Channel Divinity'
            }
        }
    ]
};
export const turnUndead = {
    name: 'Turn Undead',
    version: channelDivinity.version,
    rules: channelDivinity.rules,
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: preTurnUndead,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: postTurnUndead,
            priority: 50
        }
    ]
};
export const channelDivinityClericActivity = {
    rules: 'all',
    version: '2.1.9',
    called: [
        {
            pass: 'actorChannelDivinityCleric',
            // activities with this macro will show up in the prompt
            macro: ({document: activity}) => activity,
            priority: 200
        }
    ]
};
