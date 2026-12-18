import {actorUtils, automationUtils, documentUtils, effectUtils, genericUtils, Logging, queryUtils, summonUtils, workflowUtils} from '../../../proxy.mjs';
const swapPaths = ['abilities', 'attributes.ac', 'attributes.senses', 'traits.size', 'traits.ci', 'traits.di', 'traits.dr', 'traits.dv', 'traits.languages', 'skills'];
function getFamiliar(actor) {
    return summonUtils.getSummons(actor).find(summon => documentUtils.getIdentifier(summon.sourceItem) === 'find-familiar');
}
function getEmpowerEffect(actor) {
    return actorUtils.getEffectByIdentifier(actor, 'battleFamiliarEmpowered');
}
function systemData(actor, speeds) {
    const source = actor._source.system;
    const data = Object.fromEntries(swapPaths.map(path => [path, genericUtils.deepClone(genericUtils.getProperty(source, path))]));
    data['attributes.movement.hover'] = source.attributes.movement.hover;
    const keys = new Set([...Object.keys(source.attributes.movement.speeds ?? {}), ...Object.keys(speeds ?? {})]);
    keys.forEach(key => data['attributes.movement.speeds.' + key] = source.attributes.movement.speeds?.[key] ?? '');
    return data;
}
function toUpdate(data) {
    return Object.fromEntries(Object.entries(data).map(([path, value]) => ['system.' + path, value]));
}
function tokenSizes(familiar) {
    const {width, height} = familiar.prototypeToken;
    return {prototype: {width, height}, tokens: actorUtils.getTokens(familiar).map(token => ({uuid: token.uuid, width: token.width, height: token.height}))};
}
async function resize(familiar, prototype, getSize = () => prototype) {
    if (dnd5e.settings.tokenSizeSync) return;
    await documentUtils.update(familiar, {'prototypeToken.width': prototype.width, 'prototypeToken.height': prototype.height});
    await Promise.all(actorUtils.getTokens(familiar).map(token => {
        const {width, height} = getSize(token);
        return documentUtils.update(token, {width, height});
    }));
}
async function claim({workflow}) {
    if (getFamiliar(workflow.actor)) workflowUtils.setWorkflowProperty(workflow, 'summon.claimed', true);
}
async function empower({macroClass: {identifier, source}, workflow}) {
    if (!workflowUtils.getWorkflowProperty(workflow, 'summon.claimed')) return;
    const familiar = getFamiliar(workflow.actor)?.actor;
    if (!familiar) return Logging.addMacroWarning(source, identifier, `Battle Familiar skipped: the Find Familiar familiar is gone. (actor) ${workflow.actor.uuid}`);
    const castLevel = workflowUtils.getCastLevel(workflow) ?? workflow.item.system.level;
    const activity = workflow.activity;
    const request = workflowUtils.getWorkflowProperty(workflow, 'summon.request');
    const profile = activity.profiles.find(profile => profile._id === request?.profileId) ?? activity.profiles[0];
    const sourceActor = await fromUuid(profile.uuid);
    if (!sourceActor) return Logging.addMacroWarning(source, identifier, `Battle Familiar skipped: the form actor is missing. (uuid) ${profile.uuid}`);
    const existing = getEmpowerEffect(familiar);
    const previous = existing?.flags['chris-premades'].battleFamiliar;
    if (existing) {
        await documentUtils.update(existing, {'flags.chris-premades.-=battleFamiliar': null});
        await documentUtils.deleteDocument(existing);
    }
    await Promise.all(summonUtils.getSummonsBySource(workflow.item).map(summon => summonUtils.deleteSummon(summon)));
    const form = new Actor.implementation(sourceActor.toObject());
    const {actorUpdates} = await activity.getChanges(form, profile, {});
    const effects = actorUpdates.effects.map(effect => ({...effect, _id: undefined}));
    const items = form.items.map(item => {
        const itemData = item.toObject();
        const changes = actorUpdates.items.find(change => change._id === item.id);
        if (changes?.effects) itemData.effects = changes.effects;
        delete itemData._id;
        return itemData;
    });
    const entry = automationUtils.getGenericConfigValues(workflow.item, 'cat', 'summon', ['summons']).summons.find(entry => entry.profile === profile._id);
    for (const itemInfo of entry?.items ?? []) {
        const itemData = (await fromUuid(itemInfo.uuid))?.toObject();
        if (!itemData) continue;
        delete itemData._id;
        const attacks = itemInfo.scaling?.attacks ? new Roll(itemInfo.scaling.attacks, {castLevel}).evaluateSync({strict: false}).total : undefined;
        if (itemInfo.name) itemData.name = _loc(itemInfo.name, {attacks});
        items.push(itemData);
    }
    const formSpeeds = form._source.system.attributes.movement.speeds;
    const stash = previous ?? {
        system: systemData(familiar, formSpeeds),
        items: familiar.items.map(item => item.toObject()),
        size: tokenSizes(familiar)
    };
    if (previous) Object.keys(formSpeeds ?? {}).forEach(key => genericUtils.getProperty(stash.system, 'attributes.movement.speeds.' + key) ?? genericUtils.setProperty(stash.system, 'attributes.movement.speeds.' + key, ''));
    const updates = toUpdate(systemData(form, familiar._source.system.attributes.movement.speeds));
    updates['system.attributes.hp.temp'] = actorUpdates['system.attributes.hp.max'] ?? form.system.attributes.hp.max;
    await documentUtils.update(familiar, updates);
    const tokenSize = CONFIG.DND5E.actorSizes[form.system.traits.size]?.token ?? 1;
    await resize(familiar, {width: tokenSize, height: tokenSize});
    await documentUtils.deleteEmbeddedDocuments(familiar, 'Item', familiar.items.map(item => item.id));
    items.forEach(itemData => genericUtils.setProperty(itemData, 'flags.cat.summonItem', true));
    await documentUtils.createEmbeddedDocuments(familiar, 'Item', items);
    const [effect] = await effectUtils.createEffects(familiar, [{
        name: workflow.item.name,
        img: workflow.item.img,
        origin: workflow.item.uuid,
        duration: {value: 3600, units: 'seconds'},
        flags: {
            'chris-premades': {battleFamiliar: stash},
            cat: {identifier: 'battleFamiliarEmpowered', macros: {effect: [{source: 'chris-premades', rules: '2024', identifier: 'battle-familiar-empowered'}]}}
        }
    }]) ?? [];
    if (!effect) return;
    const created = await effectUtils.createEffects(familiar, effects.map(effectData => ({...effectData, origin: effect.uuid}))) ?? [];
    if (created.length) await documentUtils.makeDependent(effect, created);
}
async function revert({document: effect}) {
    const familiar = effect.parent;
    const stash = effect.flags['chris-premades']?.battleFamiliar;
    if (!stash || !game.actors.has(familiar?.id)) return;
    await restore(familiar, stash);
}
async function restore(familiar, stash) {
    const updates = toUpdate(stash.system);
    updates['system.attributes.hp.temp'] = 0;
    await documentUtils.update(familiar, updates);
    await documentUtils.deleteEmbeddedDocuments(familiar, 'Item', familiar.items.map(item => item.id));
    await documentUtils.createEmbeddedDocuments(familiar, 'Item', stash.items, {keepId: true});
    await resize(familiar, stash.size.prototype, token => stash.size.tokens.find(saved => saved.uuid === token.uuid) ?? stash.size.prototype);
}
function updateActor(actor, changes) {
    if (!queryUtils.isTheGM() || genericUtils.getProperty(changes, 'system.attributes.hp.temp') === undefined) return;
    if (actor.system.attributes.hp.temp > 0) return;
    const effect = getEmpowerEffect(actor);
    if (effect) documentUtils.deleteDocument(effect);
}
export const battleFamiliarHooks = {updateActor};
export const battleFamiliar = {
    name: 'Battle Familiar',
    version: '2.2.1',
    rules: '2024',
    roll: [
        {pass: 'activityPreambleComplete', macro: claim, priority: 50},
        {pass: 'activityRollFinished', macro: empower, priority: 50}
    ]
};
export const battleFamiliarEmpowered = {
    name: 'Battle Familiar: Empowered',
    version: battleFamiliar.version,
    rules: battleFamiliar.rules,
    effect: [
        {pass: 'deleted', macro: revert, priority: 50}
    ]
};
