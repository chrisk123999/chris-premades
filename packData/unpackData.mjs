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
    duplicates: new Map()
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
                context.versions.set(`${data.system?.source.rules}|${data._id}`, { // rules + id because a couple items match id
                    version: data.flags.cat?.automation?.version,
                    hash: getHash(data)
                });
            } catch { continue; }
        }
    }
}
function printWarn(lines) {
    console.log(chalk.yellow('WARNING'), lines.join('\n  '));
}
async function extract(packs, documentType) {
    for (const i of packs) {
        context.pack = i;
        await extractPack('packs/' + i, 'packData/' + i, {log: true, documentType, transformEntry: entry => cleanEntry(entry, context)});
    }
}

readOldVersions();
await extract(itemPacks, 'Item');
await extract(actorPacks, 'Actor');
for (const warning of context.warnings) printWarn(warning);
for (const duplicates of context.duplicates.values()) {
    if (duplicates.length > 1) printWarn([
        `Duplicate Identifier! These automations may need sourceType or monsterIdentifier.`,
        ...duplicates.map(d => `${d.name} (${d.rules}) > ${d.identifier} | Pack: ${d.pack} | ID: ${d._id}`)
    ]);
}
