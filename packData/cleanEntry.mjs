const foreignFlags = [
    'autoanimations',
    'ddbimporter',
    'exportSource',
    'importSource',
    'infusions',
    'scene-packer',
    'spell-class-filter-for-5e',
    'tidy5e-sheet',
    'species'
];
const worldReference = /^(Scene|Actor|Compendium\.world)\./;
const volatileDuration = ['startTime', 'startRound', 'startTurn'];
const keptStats = ['coreVersion', 'systemId', 'systemVersion'];
const badID = new Set([
    'consumable', 'new-consumable',
    'equipment', 'new-equipment',
    'feature', 'new-feature',
    'spell', 'new-spell',
    'weapon', 'new-weapon'
]);
function cleanStats(document) {
    if (!document._stats) return;
    document._stats = Object.fromEntries(keptStats.map(key => [key, document._stats[key]]));
}
function cleanString(string) {
    return string.replace(/⁠/gu, '').replace(/[‘’]/gu, '\'').replace(/[“”]/gu, '"');
}
function cleanFlags(document) {
    if (!document.flags) return;
    foreignFlags.forEach(scope => delete document.flags[scope]);
    delete document.flags.core?.sourceId;
    delete document.flags.dnd5e?.last;
    delete document.flags.dnd5e?.sourceId;
    delete document.flags.dnd5e?.persistSourceMigration;
    delete document.flags.dnd5e?.advancementRoot;
    delete document.flags.dnd5e?.advancementOrigin;
    delete document.flags.dnd5e?.['-=riders'];
    if (document.flags.dnd5e?.dependents) document.flags.dnd5e.dependents = [];
    Object.entries(document.flags).forEach(([scope, contents]) => {
        if (contents && typeof contents === 'object' && !Object.keys(contents).length) delete document.flags[scope];
    });
}
function verifyConsumption(activity, item, pack) {
    const warnings = [];
    if (!activity.consumption.targets.length) return warnings;
    for (const consumption of activity.consumption.targets) {
        if (!consumption.target || consumption.type !== 'itemUses') continue;
        if (['consumable', 'equipment', 'feat'].some(t => consumption.target.startsWith(t))) continue;
        warnings.push([
            'Broken item consumption!',
            `${item.name} > ${activity.name || activity.type}`,
            `Pack: ${pack} | Item: ${item._id} | Activity: ${activity._id}`
        ]);
    }
    return warnings;
}
function verifyAutomationInfo(entry, pack) {
    const missing = [];
    entry.flags.cat ??= {};
    entry.flags.cat.automation ??= {};
    if (!entry.flags.cat.automation.source) {
        entry.flags.cat.automation.source = 'chris-premades';
        missing.push('Source (Auto Fix)');
    }
    if (!entry.flags.cat.automation.version || entry.flags.cat.automation.version === '0')
        missing.push('Version');
    if (!missing.length) return;
    return [
        'Missing automation info!',
        `${entry.name} > ${missing.join(', ')}`,
        `Pack: ${pack} | ID: ${entry._id}`
    ];
}
function getType(entry) {
    if (entry._key?.startsWith('!items!')) return 'item';
    if (entry._key?.startsWith('!actors!')) return 'actor';
    if (entry._key?.startsWith('!folders!')) return 'folder';
}
function makeKey(data, pack) {
    const identifier = data.system?.identifier || data.flags.cat?.identifier;
    const monsterIdentifier = data.flags.cat?.automation?.monsterIdentifier;
    const sourceType = data.flags.cat?.automation?.sourceType;
    const rules = data.system?.source.rules;
    const type = data.type;
    const key = `${rules}|${type}|${identifier}|${sourceType}|${monsterIdentifier}`;
    return {key, identifier, rules, pack, name: data.name, _id: data._id};
}
function getHash(entry) {
    const copy = structuredClone(entry);
    delete copy._stats;
    (copy.effects ?? []).forEach(e => {
        delete e._stats;
        e.system.changes.forEach(c => {
            if (typeof c.value !== 'string') return;
            const num = Number(c.value);
            if (Number.isFinite(num)) c.value = num;
        });
    });

    const sortKeys = value => {
        if (Array.isArray(value)) return value.map(sortKeys);
        if (!value || typeof value !== 'object') return value;
        return Object.fromEntries(Object.keys(value).sort().map(key => [key, sortKeys(value[key])]));
    };
    let hash = 0;
    const str = JSON.stringify(sortKeys(copy));
    for (let i = 0, len = str.length; i < len; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0;
    }
    return hash;
}
/**
 * Strip world state and foreign module data that should not ship in a compendium.
 * @param {object} entry A document's source data, mutated in place.
 * @returns {void}
 */
function cleanEntry(entry, {pack, warnings, duplicates, versions, counter} = {}) {
    const type = getType(entry, counter);
    if (counter && type) counter[type]++;
    cleanStats(entry);
    delete entry.sort;
    delete entry.ownership;
    cleanFlags(entry);
    if (entry.name) entry.name = cleanString(entry.name);
    if (entry.system?.description) {
        entry.system.description.value = '';
        entry.system.description.chat = '';
    }
    if (entry.system?.source?.sourceClass) delete entry.system.source.sourceClass;
    if (entry.system?.sourceClass === '') delete entry.system.sourceClass;
    if (entry.system?.sourceItem) delete entry.system.sourceItem;
    if (entry.system?.preparation && entry.system.method !== undefined) delete entry.system.preparation;
    if (entry.system?.materials?.value) entry.system.materials.value = '';
    Object.values(entry.system?.activities ?? {}).forEach(activity => {
        warnings?.push(...verifyConsumption(activity, entry, pack));
        cleanFlags(activity);
    });
    (entry.effects ?? []).forEach(effect => {
        cleanStats(effect);
        cleanFlags(effect);
        if (effect.description) effect.description = '';
        if (effect.flags?.dae?.showIcon === false) delete effect.flags.dae.showIcon;
        if (worldReference.test(effect.origin ?? '')) effect.origin = null;
        Object.entries(effect.system?.origin ?? {}).forEach(([key, uuid]) => {
            if (worldReference.test(uuid ?? '')) delete effect.system.origin[key];
        });
        delete effect.start;
        volatileDuration.forEach(key => delete effect.duration?.[key]);
    });
    (entry.items ?? []).forEach(item => cleanEntry(item));
    if (warnings && type === 'item') {
        if (badID.has(entry.system.identifier)) warnings.push([
            `Item has a default identifier!`,
            `${entry.name} > ${entry.system.identifier}`,
            `Pack: ${pack} | ID: ${entry._id}`
        ]);
    }
    if (!pack || pack === 'cpr-automation-items') return;
    if (!['item', 'actor'].includes(type)) return;
    const keyData = makeKey(entry, pack);
    const list = duplicates.get(keyData.key) ?? [];
    list.push(keyData);
    duplicates.set(keyData.key, list);
    if (['cpr-summons-2014', 'cpr-summons-2024'].includes(pack)) return;
    const missingInfo = verifyAutomationInfo(entry, pack);
    if (missingInfo) warnings.push(missingInfo);
    const newHash = getHash(entry);
    const {version, hash} = versions.get(`${pack}|${entry._key}`) ?? {};
    const newVersion = entry.flags.cat?.automation?.version;
    if (version && version === newVersion && hash !== undefined && hash !== newHash) warnings.push([
        `An automation may have been changed without a version bump.`,
        `${entry.name} > ${keyData.identifier} (Version ${version})`,
        `Pack: ${pack} | ID: ${entry._id}`
    ]);
}
export {
    getHash,
    cleanEntry
};
