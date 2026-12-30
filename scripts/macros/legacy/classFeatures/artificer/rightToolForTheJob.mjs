import {applications, automationUtils, constants, documentUtils, effectUtils, genericUtils, itemUtils, Logging} from '../../../../proxy.mjs';
async function make({macroClass: {identifier, source}, workflow}) {
    const tools = new Set(automationUtils.getConfigValue(workflow.item, 'tools'));
    if (!tools.size) return Logging.addMacroWarning(source, identifier, 'The Right Tool For The Job exited early without any tool choices.');
    const choices = await applications.DialogApp.dialog(
        workflow.item.name,
        'CHRISPREMADES.Macros.Legacy.RightToolForTheJob',
        [['button', constants.toolOptions.filter(o => tools.has(o.value)).map(o => ({
            name: CONFIG.DND5E.tools[o.value].id,
            options: {image: o.image},
            label: o.label
        })), {displayAsRows: true}]],
        'cancel'
    );
    const item = await fromUuid(choices?.buttons);
    if (!item) return Logging.addMacroWarning(source, identifier, 'The Right Tool For The Job exited early due to a declined prompt.');
    const effectData = documentUtils.getEffectData(workflow.item, {identifier});
    genericUtils.setProperty(effectData, 'flags.dae.activity', workflow.activity.uuid);
    const parentEntity = (await effectUtils.createEffects(workflow.actor, [effectData]))?.[0];
    if (!parentEntity) return Logging.addMacroWarning(source, identifier, `The Right Tool For The Job failed to create the parent active effect!. (parent actor) ${workflow.actor.uuid}}`);
    const target = workflow.targets.documents[0]?.actor ?? workflow.actor;
    await itemUtils.createItems(target, [item.toObject()], {parentEntity});
}
export const rightToolForTheJob = {
    name: 'The Right Tool For The Job',
    version: '2.2.2',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: make,
            priority: 50
        }
    ],
    config: {
        tools: {
            default: ['alchemist', 'brewer', 'calligrapher','carpenter', 'cartographer', 'cobbler', 'cook', 'glassblower', 'jeweler', 'leatherworker', 'mason', 'painter', 'potter', 'smith', 'tinker', 'weaver', 'woodcarver'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Tools',
            get options() { return constants.toolOptions; }
        }
    }
};
