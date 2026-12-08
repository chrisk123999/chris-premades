import {cpr} from '../../../../../module.mjs';
import {actorUtils, automationUtils, compendiumUtils, genericUtils, itemUtils, Logging, summonUtils} from '../../../../../proxy.mjs';
const creatureTypes = {
    'primal-companion-land': 'land',
    'primal-companion-sea': 'sea',
    'primal-companion-sky': 'sky'
};
export const creatureNames = {
    land: 'CHRISPREMADES.Summons.CreatureNames.BeastOfTheLand',
    sea: 'CHRISPREMADES.Summons.CreatureNames.BeastOfTheSea',
    sky: 'CHRISPREMADES.Summons.CreatureNames.BeastOfTheSky'
};
const beastFeatures = {
    land: ['primal-companion-charge', 'primal-companion-maul'],
    sea: ['amphibious', 'primal-companion-binding-strike'],
    sky: ['primal-companion-flyby', 'primal-companion-shred']
};
const movement = {
    land: {walk: 40, climb: 40},
    sea: {walk: 5, swim: 60},
    sky: {walk: 10, fly: 60}
};
const actions = ['dash', 'disengage', 'dodge', 'help'];
const commandActivity = 'primal-companion-command';
async function getFeatures(packId, identifiers, options) {
    return await Promise.all(identifiers.map(identifier => compendiumUtils.getDocumentByIdentifier(packId, identifier, {object: true, ...options})));
}
async function use({document, macroClass: {identifier, source}, workflow}) {
    const creatureType = creatureTypes[workflow.activity.identifier];
    if (!creatureType) return;
    const levels = workflow.actor.classes?.[automationUtils.getConfigValue(document, 'classIdentifier')]?.system.levels;
    if (!levels) return Logging.addMacroWarning(source, identifier, `Primal Companion exited early without levels in the configured class. (activity) ${workflow.activity.uuid} (class) ${automationUtils.getConfigValue(document, 'classIdentifier')}`, {notify: 'warn'});
    const prof = workflow.actor.system.attributes.prof;
    const flatAttack = prof + workflow.actor.system.abilities.wis.mod;
    const [sourceActor, features, actionItems] = await Promise.all([
        compendiumUtils.getDocumentByIdentifier(cpr.packs.legacy.summons, 'primalCompanion'),
        getFeatures(cpr.packs.misc.automationItems, ['primal-companion-primal-bond', ...beastFeatures[creatureType]], {flatAttack, flatDC: 8 + flatAttack}),
        getFeatures(cpr.packs.legacy.misc, actions)
    ]);
    if (!sourceActor) return Logging.addMacroWarning('chris-premades', 'primal-companion', 'CHRISPREMADES.Error.ActorNotFound', {notify: 'warn'});
    const items = [...features, ...actionItems];
    if (items.some(itemData => !itemData)) return Logging.addMacroWarning('chris-premades', 'primal-companion', 'CHRISPREMADES.Error.MissingPackItem', {notify: 'warn'});
    items.forEach(itemData => {
        if (!Object.values(itemData.system.activities ?? {}).some(activityData => activityData.type === 'attack')) return;
        const macros = genericUtils.getProperty(itemData, 'flags.cat.macros.roll') ?? [];
        macros.push({source: 'chris-premades', rules: 'all', identifier: 'selectDamageType'});
        genericUtils.setProperty(itemData, 'flags.cat.macros.roll', macros);
    });
    const hitPoints = creatureType === 'sky' ? 4 + (4 * levels) : 5 + (5 * levels);
    const updates = {
        system: {
            details: {cr: actorUtils.getCR(workflow.actor)},
            attributes: {
                ac: {flat: 13 + prof},
                hp: {formula: String(hitPoints), max: hitPoints, value: hitPoints},
                movement: {speeds: movement[creatureType]}
            }
        }
    };
    if (creatureType === 'sky') updates.system.abilities = {str: {value: 6}, dex: {value: 16}, con: {value: 13}};
    for (const existing of summonUtils.getSummonsBySource(document)) await summonUtils.deleteSummon(existing);
    const summon = await summonUtils.createSummon(workflow.actor, sourceActor, {
        items,
        updates,
        size: creatureType === 'sky' ? 'sm' : undefined,
        name: automationUtils.getConfigValue(document, creatureType + 'Name') || _loc(creatureNames[creatureType]),
        tokenImg: automationUtils.getConfigValue(document, creatureType + 'Token') || undefined,
        avatarImg: automationUtils.getConfigValue(document, creatureType + 'Avatar') || undefined,
        animation: automationUtils.getConfigValue(document, creatureType + 'Animation'),
        disposition: workflow.token.document.disposition,
        initiative: 'follows',
        sourceDocument: document
    });
    if (!summon) return;
    await itemUtils.unhideActivities(document, [commandActivity], {favorite: true});
    await summonUtils.placeSummons([summon], automationUtils.getConfigValue(document, 'range'), {token: workflow.token.document});
}
async function deleted({document, summon}) {
    if (summonUtils.getSummonsBySource(document).some(existing => existing !== summon)) return;
    await itemUtils.rehideActivities(document, [commandActivity], {favorite: true});
}
export const summonConfig = (creatureType, animation, image = '') => ({
    [creatureType + 'Name']: {default: '', type: 'text', label: 'CHRISPREMADES.Config.CustomName', i18nOption: creatureNames[creatureType], category: 'summons'},
    [creatureType + 'Token']: {default: image, type: 'file', label: 'CHRISPREMADES.Config.CustomToken', i18nOption: creatureNames[creatureType], category: 'summons'},
    [creatureType + 'Avatar']: {default: image, type: 'file', label: 'CHRISPREMADES.Config.CustomAvatar', i18nOption: creatureNames[creatureType], category: 'summons'},
    [creatureType + 'Animation']: {default: {source: 'chris-premades', identifier: animation}, type: 'selectAnimation', inputs: ['summon', 'location', 'token'], label: 'CHRISPREMADES.Config.Animation', i18nOption: creatureNames[creatureType], category: 'animations'}
});
export const primalCompanion = {
    name: 'Primal Companion',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ],
    summon: [
        {pass: 'delete', macro: deleted, priority: 50}
    ],
    config: {
        classIdentifier: {
            default: 'ranger',
            type: 'text',
            label: 'CHRISPREMADES.Config.ClassIdentifier',
            category: 'homebrew'
        },
        range: {
            default: 10,
            type: 'number',
            label: 'CHRISPREMADES.Config.Range',
            category: 'summons'
        },
        ...summonConfig('land', 'earthSummon'),
        ...summonConfig('sea', 'waterSummon', 'systems/dnd5e/tokens/beast/Octopus.webp'),
        ...summonConfig('sky', 'airSummon', 'systems/dnd5e/tokens/beast/GiantEagle.webp')
    }
};
