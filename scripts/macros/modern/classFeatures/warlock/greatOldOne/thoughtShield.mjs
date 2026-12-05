import {activityUtils, automationUtils, constants, itemUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function damaged({document, macroClass: {identifier, source}, workflow, ditem}) {
    if (!ditem.isHit) return;
    const damageType = automationUtils.getConfigValue(document, 'damageType');
    const damage = ditem.calculatedDamages.reduce((total, entry) => total + (entry.type === damageType ? entry.value : 0), 0);
    if (!damage) return;
    const activity = itemUtils.getActivityByIdentifier(document, 'damage');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Thought Shield exited early without locating its damage activity. (item) ${document.uuid} (identifier) damage`);
    const activityData = activityUtils.getDamageModifiedActivityData(activity, damage);
    await workflowUtils.syntheticActivityDataRoll(activityData, document, [workflow.token.document]);
}
export const thoughtShield = {
    name: 'Thought Shield',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {pass: 'targetDamageComplete', macro: damaged, priority: 200}
    ],
    config: {
        damageType: {
            default: 'psychic',
            type: 'select',
            label: 'CHRISPREMADES.Config.DamageType',
            category: 'homebrew',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
