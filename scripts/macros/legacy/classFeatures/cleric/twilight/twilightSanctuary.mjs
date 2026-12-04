import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, workflowUtils} from '../../../../../proxy.mjs';
async function startSanctuary({document: region, workflow}) {
    await workflowUtils.updateTargets(workflow, workflow.preSelectedTargets.documents); // revert template targeting
    const {animation, options} = automationUtils.getResolvedAnimation(workflow.item, 'animation');
    if (animation?.macros?.play && workflow.token?.document) animation.macros.play(workflow.token.document, region, options);
    await automationUtils.calledEvent('preCreateTwilightSanctuary', workflow.actor, {canOverlap: true, data: {region, workflow}});
}
async function chooseConditionOrHP({document: activity, workflow}) {
    const config = automationUtils.getConfigValues(activity.item, ['auto', 'conditions']);
    if (!config.conditions.length && config.auto) return;
    const target = workflow.targets.documents[0].actor;
    const conditions = actorUtils.getStatusSources(target, config.conditions) ?? [];
    if (!conditions.length && config.auto) return;
    activity.name += ` (${activity.labels.damage.map(d => d.formula).join(' + ')})`;
    conditions.push(activity);
    const choice = await dialogUtils.selectDocumentDialog(
        activity.item.name,
        _loc('CHRISPREMADES.Macros.Legacy.TwilightSanctuary.Prompt', {target: target.name}),
        conditions,
        {displayTooltips: true, addNoneDocument: true}
    );
    if (!choice) return workflow.aborted = true;
    if (choice.documentName !== 'ActiveEffect') return;
    await MidiQOL.addCardNote(workflow, _loc('CHRISPREMADES.Macros.Legacy.TwilightSanctuary.Conditions', {condition: choice.name, target: target.name}));
    await documentUtils.deleteDocument(choice);
    return true;
}
export const twilightSanctuary = {
    name: 'Channel Divinity: Twilight Sanctuary',
    version: '2.1.12',
    rules: '2014',
    notes: 'Use the "actorPreCreateTwilightSanctuary" called event (async) to edit the placed region.\n\tData available: region, workflow.',
    region: [
        {
            pass: 'created',
            macro: startSanctuary,
            priority: 50
        }
    ],
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: chooseConditionOrHP,
            priority: 50
        }
    ],
    config: {
        auto: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AutoApply',
            hint: 'CHRISPREMADES.Macros.Legacy.TwilightSanctuary.AutoHP'
        },
        conditions: {
            default: ['charmed', 'frightened'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Conditions',
            hint: 'CHRISPREMADES.Macros.Generic.ChoiceRemoveCondition.Conditions.Hint',
            get options() { return constants.statusOptions; }
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'twilightSanctuary'
            },
            type: 'selectAnimation',
            category: 'animations',
            inputs: ['sourceToken', 'region', 'options'],
            label: 'CHRISPREMADES.Config.Animation'
        }
    }
};
