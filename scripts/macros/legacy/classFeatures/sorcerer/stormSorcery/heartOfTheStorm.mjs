import {automationUtils, constants, dialogUtils, itemUtils, Logging, rollUtils, workflowUtils} from '../../../../../proxy.mjs';
import {rememberCombat} from '../../../../generic/selectDamageType.mjs';
async function early({document, workflow}) {
    if (!workflow.targets.count || workflow.item.type !== 'spell' || !workflow.item.system.level) return;
    const damageTypes = automationUtils.getConfigValue(document, 'damageTypes');
    if (!damageTypes.length || !itemUtils.getItemDamageTypes(workflow.item).intersects(new Set(damageTypes))) return;
    await workflowUtils.completeItemUse(document);
}
async function damage({document, macroClass: {identifier, source}, workflow}) {
    if (!workflow.targets.count || !workflow.damageRolls?.length) return;
    const damageTypes = automationUtils.getConfigValue(document, 'damageTypes');
    if (!damageTypes.length) return Logging.addMacroWarning(source, identifier, `Heart of the Storm skipped the damage type change because no damage types are configured. (item) ${document.uuid}`, {notify: 'warn'});
    const damageType = await dialogUtils.selectDamageType(damageTypes, workflow.item.name, 'CHRISPREMADES.Generic.SelectDamageType', rememberCombat(workflow.token?.document, document)) || damageTypes[0];
    const damageRolls = await Promise.all(workflow.damageRolls.map(async roll => await rollUtils.getChangedDamageRoll(roll, damageType)));
    await workflow.setDamageRolls(damageRolls);
}
export const heartOfTheStorm = {
    name: 'Heart of the Storm',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'actorPreambleComplete', macro: early, priority: 50},
        {pass: 'itemDamageRoll', macro: damage, priority: 50}
    ],
    config: {
        damageTypes: {
            default: ['lightning', 'thunder'],
            type: 'select-many',
            label: 'CHRISPREMADES.Config.DamageTypes',
            category: 'homebrew',
            get options() { return constants.damageTypeOptions; }
        }
    }
};
