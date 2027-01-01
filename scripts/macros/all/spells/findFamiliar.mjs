import {activityUtils, automationUtils, compendiumUtils, constants, dialogUtils, documentUtils, folderUtils, itemUtils, Logging, summonUtils} from '../../../proxy.mjs';
export const srdFamiliars = {
    2014: ['bat', 'cat', 'crab', 'frog', 'hawk', 'lizard', 'octopus', 'owl', 'piranha', 'rat', 'raven', 'sea-horse', 'spider', 'venomous-snake', 'weasel'],
    2024: ['bat', 'cat', 'frog', 'hawk', 'lizard', 'octopus', 'owl', 'rat', 'raven', 'spider', 'weasel']
};
export async function getMonsters(identifiers, rules) {
    const entries = await compendiumUtils.getFilteredActors({identifiers, rules});
    return await Promise.all(entries.map(entry => fromUuid(entry.uuid)));
}
async function preventRecast({document: activity}) {
    if (!summonUtils.getSummonsBySource(activity.item).length) return;
    Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'CHRISPREMADES.Macros.All.FindFamiliar.AlreadySummoned', {notify: 'info'});
    return true;
}
function creatureTypeConfig(defaultValue) {
    return {
        default: defaultValue,
        type: 'select',
        label: 'CHRISPREMADES.Macros.All.FindFamiliar.CreatureType.Label',
        hint: 'CHRISPREMADES.Macros.All.FindFamiliar.CreatureType.Hint',
        category: 'summons',
        get options() { return [{value: '', label: 'CHRISPREMADES.Macros.All.FindFamiliar.Ask'}, ...constants.spiritTypeOptions]; }
    };
}
async function summon({workflow}) {
    const identifier = documentUtils.getIdentifier(workflow.item);
    const linkedItem = workflow.item.system.linkedActivity?.item;
    const getConfig = key => (linkedItem && automationUtils.getConfigValue(linkedItem, key)) ?? automationUtils.getConfigValue(workflow.item, key);
    const folder = getConfig('folder');
    const rules = workflow.item.system.source?.rules || '2014';
    const actors = folder ? await folderUtils.getActorsInFolder(folder) : await getMonsters(srdFamiliars[rules], rules);
    if (!actors.length) {
        Logging.addMacroWarning('chris-premades', identifier, 'CHRISPREMADES.Macros.All.FindFamiliar.NoActors', {notify: 'warn', format: {folder}});
        return;
    }
    const sourceActor = actors.length === 1 ? actors[0] : await dialogUtils.selectDocumentDialog(workflow.item.name, 'CHRISPREMADES.Macros.All.FindFamiliar.Choose', actors, {sort: 'alphabetical'});
    if (!sourceActor) return;
    const creatureType = getConfig('creatureType') || await dialogUtils.buttonDialog(workflow.item.name, 'CHRISPREMADES.Macros.All.FindFamiliar.Type', constants.spiritTypeOptions.map(option => [option.label, option.value, {image: option.image}]));
    if (!creatureType) return;
    const name = getConfig('name') || sourceActor.name;
    const updates = {system: {details: {type: {value: creatureType}}}};
    const summon = await summonUtils.createSummon(workflow.actor, sourceActor, {
        name,
        updates,
        animation: getConfig(creatureType + 'Animation'),
        disposition: workflow.token.document.disposition,
        sourceDocument: workflow.item,
        identifier,
        dismissAtZero: true
    });
    if (!summon) return;
    const effect = await itemUtils.unhideActivities(workflow.item, ['find-familiar-pocket-dimension', 'find-familiar-touch', 'find-familiar-place'], {favorite: true});
    await documentUtils.makeDependent(summon.actor, [effect]);
    await summon.place(activityUtils.getRange(workflow.activity), {token: workflow.token.document});
}
async function pocket({workflow}) {
    const summons = summonUtils.getSummonsBySource(workflow.item);
    if (!summons.length) return Logging.addMacroWarning('chris-premades', 'find-familiar-pocket', 'No familiar summoned.');
    if (summons.find(i => i.token)) {
        await summonUtils.recallAllSourceSummons(workflow.item);
    } else {
        await summonUtils.placeAllSourceSummons(workflow.item, activityUtils.getRange(workflow.activity), {token: workflow.token.document});
    }
}
export const findFamiliar = {
    name: 'Find Familiar',
    version: '2.2.2',
    rules: 'all',
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: preventRecast,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: summon,
            priority: 50
        }
    ],
    config: {
        name: {
            default: '',
            type: 'text',
            label: 'CHRISPREMADES.Config.CustomName',
            category: 'summons'
        },
        folder: {
            default: '',
            type: 'text',
            label: 'CHRISPREMADES.Macros.All.FindFamiliar.Folder',
            category: 'summons'
        },
        creatureType: creatureTypeConfig(''),
        celestialAnimation: {
            default: {source: 'chris-premades', identifier: 'celestialSummon'},
            type: 'selectAnimation',
            inputs: ['summon', 'location', 'token'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        },
        feyAnimation: {
            default: {source: 'chris-premades', identifier: 'natureSummon'},
            type: 'selectAnimation',
            inputs: ['summon', 'location', 'token'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        },
        fiendAnimation: {
            default: {source: 'chris-premades', identifier: 'fiendSummon'},
            type: 'selectAnimation',
            inputs: ['summon', 'location', 'token'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        }
    }
};
export const findFamiliarPocket = {
    name: 'Find Familiar: Pocket',
    version: findFamiliar.version,
    rules: 'all',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: pocket,
            priority: 50
        }
    ]
};
async function longRest({document: item}) {
    const summons = item.actor.items.filter(spell => spell.system.linkedActivity?.item?.id === item.id).flatMap(spell => summonUtils.getSummonsBySource(spell));
    await Promise.all(summons.map(summon => summonUtils.deleteSummon(summon)));
}
export const wildCompanion = {
    name: 'Wild Companion',
    version: findFamiliar.version,
    rules: 'all',
    rest: [
        {
            pass: 'actorLong',
            macro: longRest,
            priority: 50
        }
    ],
    config: {
        ...findFamiliar.config,
        creatureType: creatureTypeConfig('fey')
    }
};
