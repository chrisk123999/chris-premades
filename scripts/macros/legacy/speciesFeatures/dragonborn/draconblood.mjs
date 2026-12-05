import {documentUtils, itemUtils} from '../../../../proxy.mjs';
async function changeRaceIdentifier({document: item}) {
    const race = itemUtils.getAdvancementSourceItem(item);
    // Uses Legacy PHB scales, needs this to match
    if (race?.system.identifier !== 'dragonborn')
        await documentUtils.update(race, {'system.identifier': 'dragonborn'});
}
export const draconblood = {
    name: 'Draconblood',
    version: '2.1.12',
    rules: '2014',
    item: ['created', 'medkit', 'munched'].map(pass => ({
        pass, macro: changeRaceIdentifier, priority: 25 // before chooseAutomationVariant
    }))
};
