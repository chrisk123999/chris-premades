import {actorUtils, automationUtils, dialogUtils, documentUtils, genericUtils, itemUtils, workflowUtils} from '../../../proxy.mjs';
const formulaPath = 'flags.cat.genericConfig.chris-premades.multiSingleTarget.formula';
async function extraBeam({document: item, workflow}) {
    if (documentUtils.getIdentifier(workflow.item) !== 'eldritch-blast' || workflow.activity.identifier !== 'eldritch-blast' || !itemUtils.getEquipmentState(item)) return;
    if (!await dialogUtils.confirm(item.name, 'CHRISPREMADES.Macros.All.GauntletsOfEldritchFerocity.ExtraBeam')) return;
    const formula = automationUtils.getGenericConfigValue(workflow.item, 'chris-premades', 'multiSingleTarget', 'formula');
    genericUtils.setProperty(workflow.item, formulaPath, '(' + formula + ') + 1');
    workflowUtils.setWorkflowProperty(workflow, 'gauntletsOfEldritchFerocity', formula);
}
async function finished({document: item, workflow, token}) {
    if (documentUtils.getIdentifier(workflow.item) !== 'eldritch-blast') return;
    const formula = workflowUtils.getWorkflowProperty(workflow, 'gauntletsOfEldritchFerocity');
    if (formula) return void genericUtils.setProperty(workflow.item, formulaPath, formula);
    const beam = workflow.workflowOptions?.['chris-premades']?.multiSingleTarget;
    if (beam?.remainingAttacks !== 1 || (workflow.attackRoll?.d20?.total ?? 3) > 2) return;
    const parent = workflowUtils.getWorkflow(beam.rollID.split('|')[1]);
    if (!parent || !workflowUtils.getWorkflowProperty(parent, 'gauntletsOfEldritchFerocity')) return;
    const backlash = itemUtils.getActivityByIdentifier(item, 'gauntlets-of-eldritch-ferocity-backlash');
    if (!backlash) return;
    await workflowUtils.syntheticActivityRoll(backlash, [token]);
    if (token.actor.system.attributes.hp.value <= 0) await actorUtils.applyConditions(token.actor, ['dead'], {overlay: true});
}
export const gauntletsOfEldritchFerocity = {
    name: 'Gauntlets of Eldritch Ferocity',
    version: '2.1.14',
    rules: 'all',
    roll: [
        {
            pass: 'actorPreambleComplete',
            macro: extraBeam,
            priority: 50
        },
        {
            pass: 'actorRollFinished',
            macro: finished,
            priority: 250
        }
    ]
};
