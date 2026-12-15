import {activityUtils, automationUtils, documentUtils, Logging, workflowUtils} from '../../../proxy.mjs';
async function upgradeDice({document: activity, macroClass: {identifier, source}, workflow}) {
    const terrain = automationUtils.getConfigValue(activity.item, 'types');
    const regions = workflow.targets.documents.map(t =>
        Array.from(t.regions.filter(r => r.behaviors.some(b =>
            b.type === 'dnd5e.difficultTerrain' && (!terrain.length || terrain.some(type => b.system.types.has(type)))
        )))
    ).flat();
    if (!regions.length) return;
    let diceUpgrade = {number: 1, denomination: 12};
    const enchant = documentUtils.getEffectByIdentifier(activity.item, 'aegirUpgrade');
    if (!enchant) Logging.addMacroWarning(source, identifier, `Aegir's Breath could not find its dice upgrade enchantment. (activity) ${activity.uuid} (effect identifier) aegirUpgrade`);
    const formula = enchant?.system.changes.find(c => c.key === 'activities[attack].damage.parts')?.value;
    if (formula?.denomination && formula?.number) diceUpgrade = formula;
    workflowUtils.setActivity(workflow, activityUtils.getDamageModifiedActivityData(workflow.activity, diceUpgrade));
}
export const aegirsBreath = {
    name: 'Aegir\'s Breath',
    version: '2.2.0',
    rules: '2024',
    roll: [
        {
            pass: 'activityPreambleComplete',
            macro: upgradeDice,
            priority: 50
        }
    ],
    notes: 'This automation provides the dice upgrade automatically when a target stands in a difficult terrain region of the specified type(s). Toggle the enchantment on the item to quickly change dice manually.',
    config: {
        types: {
            default: ['liquid'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Modern.AegirsBreath.Terrain',
            hint: 'CHRISPREMADES.Macros.Modern.AegirsBreath.TerrainHint',
            get options() { return Object.entries(CONFIG.DND5E.difficultTerrainTypes).map(([value, {label}]) => ({value, label})); }
        }
    }
};
