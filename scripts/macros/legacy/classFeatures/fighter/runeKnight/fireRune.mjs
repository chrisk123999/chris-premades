import {documentUtils} from '../../../../../proxy.mjs';
async function sync({document: item}) {
    const actor = item.actor;
    if (!actor) return;
    const changes = Object.entries(actor._source.system.tools ?? {}).filter(([, tool]) => tool.value >= 1).map(([key]) => ({key: 'system.tools.' + key + '.value', type: 'upgrade', value: '2', priority: 20}));
    const existing = documentUtils.getEffectByIdentifier(item, 'fireRuneTools', {excludeHidden: true});
    if (!existing && !changes.length) return;
    const effectData = documentUtils.getEffectData(item, {identifier: 'fireRuneTools', changes});
    if (existing) {
        const keys = list => list.map(({key}) => key);
        if (!foundry.utils.equals(keys(existing.system.changes), keys(effectData.system.changes))) await documentUtils.update(existing, {'system.changes': effectData.system.changes});
        return;
    }
    effectData.transfer = true;
    await documentUtils.createEmbeddedDocuments(item, 'ActiveEffect', [effectData]);
}
const passes = ['created', 'medkit', 'munched'].map(pass => ({pass, macro: sync, priority: 50}));
export const fireRune = {
    name: 'Fire Rune',
    version: '2.2.2',
    rules: '2014',
    item: passes,
    called: [
        {
            pass: 'actorToolsUpdated',
            macro: sync,
            priority: 50
        }
    ]
};
