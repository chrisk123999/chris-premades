import fs from 'node:fs';
import chalk from 'chalk';
import path from 'node:path';
import {extractPack} from '@foundryvtt/foundryvtt-cli';
import {cleanEntry, getHash} from './cleanEntry.mjs';
let itemPacks = [
    'cpr-features-2014',
    'cpr-monster-features-2014',
    'cpr-spells-2014',
    'cpr-equipment-2014',
    'cpr-misc-2014',
    'cpr-features-2024',
    'cpr-monster-features-2024',
    'cpr-spells-2024',
    'cpr-equipment-2024',
    'cpr-misc-2024',
    'cpr-embedded-macro-sample-items',
    'cpr-automation-items'
];
let actorPacks = [
    'cpr-summons-2014',
    'cpr-summons-2024'
];
let context = {
    warnings: [],
    versions: new Map(),
    duplicates: new Map(),
    counter: {actor: 0, item: 0, folder: 0}
};
function readOldVersions() {
    for (const pack of [...itemPacks, ...actorPacks]) {
        if (['cpr-embedded-macro-sample-items', 'cpr-automation-items'].includes(pack)) continue;
        const dir = path.resolve('packData', pack);
        if (!fs.existsSync(dir)) continue;
        for (const file of fs.readdirSync(dir)) {
            if (!file.endsWith('.json')) continue;
            try {
                const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
                if (!data?._key || data._key.startsWith('!folders!')) continue;
                context.versions.set(`${pack}|${data._key}`, {
                    version: data.flags.cat?.automation?.version,
                    hash: getHash(data)
                });
            } catch { continue; }
        }
    }
}
function printLog(...lines) {
    console.log(chalk.cyan('LOG'), ...lines);
}
function printWarn(...lines) {
    console.log(chalk.yellow('WARNING'), lines.join('\n  '));
}
function isOlder(version, other) {
    const a = String(version ?? '0').split('.').map(Number);
    const b = String(other).split('.').map(Number);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) < (b[i] ?? 0);
    }
    return false;
}
async function findStale(packs, documentType) {
    const stale = [];
    for (const pack of packs) {
        await extractPack('packs/' + pack, 'packData/' + pack, {documentType, transformEntry: entry => {
            const packVersion = entry.flags?.cat?.automation?.version;
            const {version} = context.versions.get(`${pack}|${entry._key}`) ?? {};
            if (version && isOlder(packVersion, version)) stale.push(`${entry.name} (pack ${packVersion ?? 'none'}, packData ${version}) | Pack: ${pack} | ID: ${entry._id}`);
            return false;
        }});
    }
    return stale;
}
async function extract(packs, documentType) {
    for (const i of packs) {
        context.pack = i;
        await extractPack('packs/' + i, 'packData/' + i, {log: true, documentType, transformEntry: entry => cleanEntry(entry, context)});
    }
}

printLog('Collecting pack data versions\n');

readOldVersions();
const stale = [...await findStale(itemPacks, 'Item'), ...await findStale(actorPacks, 'Actor')];
if (stale.length) {
    console.log(chalk.red('ERROR'), ['Packs are older than packData. Run npm run buildCompendiums, then extract again. Nothing was extracted.', ...stale].join('\n  '));
    process.exit(1);
}
await extract(itemPacks, 'Item');
await extract(actorPacks, 'Actor');
for (const warning of context.warnings) printWarn(...warning);

console.log();
printLog(`Verifying pack data: ${context.counter.actor} actors, ${context.counter.item} items, ${context.counter.folder} folders\n`);

const ids = new Map();
for (const pack of [...itemPacks, ...actorPacks]) {
    for (const file of fs.readdirSync(path.resolve('packData', pack))) {
        if (!file.endsWith('.json')) continue;
        const {_id} = JSON.parse(fs.readFileSync(path.resolve('packData', pack, file), 'utf8'));
        if (_id) ids.set(_id, [...(ids.get(_id) ?? []), `${pack}/${file}`]);
    }
}
for (const [id, files] of ids) if (files.length > 1) printWarn(`Duplicate ID! Pack documents must not share an ID: ${id}`, ...files);
for (const duplicates of context.duplicates.values()) {
    if (duplicates.length > 1) printWarn(
        `Duplicate Identifier! These automations may need sourceType or monsterIdentifier.`,
        ...duplicates.map(d => `${d.name} (${d.rules}) > ${d.identifier} | Pack: ${d.pack} | ID: ${d._id}`)
    );
}
