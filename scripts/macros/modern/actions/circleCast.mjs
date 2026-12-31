import {actorUtils, animationUtils, crosshairUtils, dialogUtils, distanceUtils, documentUtils, effectUtils, genericUtils, Logging, regionUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
import {isValidCube} from '../../all/spells/fireStorm.mjs';
const timedUnits = ['minute', 'hour', 'day', 'week', 'month', 'year'];
const schools = {abj: 'abjuration', con: 'conjuration', div: 'divination', enc: 'enchantment', evo: 'evocation', ill: 'illusion', nec: 'necromancy', trs: 'transmutation'};
let pendingCircle;
const slotOptions = ['circle', 'expand', 'prolong', 'supplant'];
const mile = {units: 'mi', value: '1', override: true};
function setDuration(data, duration) {
    data.duration = {...data.duration, special: '', override: true, ...duration};
}
function setTemplate(data, activity, template) {
    data.target = genericUtils.mergeObject(activity.target.toObject?.() ?? genericUtils.deepClone(activity.target), {override: true, template});
}
const circleSpells = {
    dirge: {
        minCasters: 2,
        slotLevel: 4,
        activity: data => setDuration(data, {value: '10', units: 'minute', concentration: true})
    },
    doomtide: {
        minCasters: 5,
        slotLevel: 3,
        exclusive: true,
        activity: data => {
            data.range = {...data.range, ...mile};
            setDuration(data, {value: '', units: 'perm', concentration: false});
        }
    },
    'songals-elemental-suffusion': {
        slotLevel: 2,
        long: true,
        activity: data => setDuration(data, {value: '10', units: 'minute', concentration: true})
    },
    'spellfire-storm': {
        slotLevel: 3,
        exclusive: true,
        activity: (data, activity, count) => {
            const [size, hours] = count >= 7 ? ['100', '24'] : count >= 4 ? ['60', '8'] : ['40', '1'];
            data.range = {...data.range, ...mile};
            setTemplate(data, activity, {size, height: size});
            setDuration(data, {value: hours, units: 'hour', concentration: false});
        }
    }
};
function materialCost(spell) {
    return spell.system.materials.cost || Number(spell.system.materials.value?.match(/([\d,]+)\+?\s*gp/i)?.[1].replaceAll(',', '')) || 0;
}
function getCircle(actor) {
    return actorUtils.getEffects(actor).find(effect => effect.flags['chris-premades']?.circleCast);
}
function isEligible(activity) {
    const {type, value} = activity.activation;
    return activity.canUse && activity.requiresSpellSlot && !activity.flags.cat?.hidden && ((type === 'action' && (value ?? 1) === 1) || ['minute', 'hour'].includes(type));
}
function getOptions(activity) {
    const spell = activity.item;
    const options = [];
    if ((activity.range.units === 'ft' && Number(activity.range.value) >= 5) || activity.range.units === 'mi') options.push('augment');
    if (activity.duration.concentration) options.push('distribute');
    if (activity.target.template?.type) options.push('expand');
    if (timedUnits.includes(activity.duration.units)) options.push('prolong');
    if (activity.target.template?.type) options.push('safeguard');
    if (spell.system.materials.consumed && materialCost(spell)) options.push('supplant');
    if (circleSpells[spell.system.identifier]) options.push('circle');
    return options;
}
function isSpellcaster(actor) {
    return !!actor.system.attributes?.spellcasting || Object.values(actor.system.spells ?? {}).some(slot => slot.max);
}
function playCircle(token, effect, school) {
    const file = animationUtils.pickFile(`jb2a.magic_signs.circle.02.${schools[school]}.loop.blue`, 'jb2a.magic_signs.circle.02.abjuration.loop.blue');
    if (!file) return;
    new Sequence().effect().file(file).attachTo(token).size(token.width + 2, {gridUnits: true}).belowTokens().fadeIn(700).fadeOut(700).persist().tieToDocuments([effect]).play();
}
function playStrand(source, target, effect) {
    const file = animationUtils.pickFile('jb2a.energy_beam.normal.bluepink.02');
    if (!file) return;
    new Sequence().effect().file(file).attachTo(source).stretchTo(target, {attachTo: true}).belowTokens().fadeIn(500).fadeOut(500).persist().tieToDocuments([effect]).play();
}
async function initiate({document: activity, workflow}) {
    if (!workflow.token) return;
    const spells = actorUtils.getCastableSpells(workflow.actor).filter(spell => spell.system.level && spell.system.activities.some(isEligible));
    if (!spells.length) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NoSpells', {type: 'warn'});
        workflow.aborted = true;
        return true;
    }
    const spell = await dialogUtils.selectDocumentDialog(activity.item.name, 'CHRISPREMADES.Macros.Modern.CircleCast.SelectSpell', spells, {sort: 'level', showSpellLevel: true});
    if (!spell) {
        workflow.aborted = true;
        return true;
    }
    const activities = spell.system.activities.filter(isEligible);
    const spellActivity = activities.length === 1 ? activities[0] : await dialogUtils.selectDocumentDialog(activity.item.name, 'CHRISPREMADES.Macros.Generic.SpecialItemUse.SelectActivity', activities);
    const options = spellActivity ? getOptions(spellActivity) : [];
    if (!options.length) {
        if (spellActivity) genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NoOptions', {type: 'warn'});
        workflow.aborted = true;
        return true;
    }
    const option = await dialogUtils.buttonDialog(activity.item.name, 'CHRISPREMADES.Macros.Modern.CircleCast.SelectOption', options.map(key => ['CHRISPREMADES.Macros.Modern.CircleCast.Options.' + key.capitalize(), key]));
    if (!option) {
        workflow.aborted = true;
        return true;
    }
    let dimension;
    if (option === 'expand' && spellActivity.target.template.type === 'line') {
        dimension = await dialogUtils.buttonDialog(activity.item.name, 'CHRISPREMADES.Macros.Modern.CircleCast.Dimension', [['CHRISPREMADES.Macros.Modern.CircleCast.Length', 'size'], ['CHRISPREMADES.Macros.Modern.CircleCast.Width', 'width']]);
        if (!dimension) {
            workflow.aborted = true;
            return true;
        }
    }
    const long = spellActivity.activation.type !== 'action' || (option === 'circle' && !!circleSpells[spell.system.identifier].long);
    workflowUtils.setWorkflowProperty(workflow, 'circleCast', {activityUuid: spellActivity.uuid, option, dimension, long});
}
async function initiated({workflow}) {
    const data = workflowUtils.getWorkflowProperty(workflow, 'circleCast');
    const effect = actorUtils.getEffectByIdentifier(workflow.actor, 'circle-cast');
    if (!data || !effect) return;
    const spellActivity = await fromUuid(data.activityUuid);
    const updates = {name: effect.name + ': ' + spellActivity.item.name, 'flags.chris-premades.circleCast': {...data, token: workflow.token.document.uuid, participants: [], slots: []}};
    if (data.long) {
        updates['flags.cat.specialDuration'] = (effect.flags.cat?.specialDuration ?? []).filter(duration => duration !== 'turnStart');
        updates['duration.expiry'] = null;
    }
    await documentUtils.update(effect, updates);
    playCircle(workflow.token.document, effect, spellActivity.item.system.school);
}
async function join({workflow}) {
    const target = workflow.targets.documents[0];
    const effect = target?.actor && target.actor !== workflow.actor ? getCircle(target.actor) : undefined;
    if (!effect) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NoCircle', {type: 'warn'});
        return;
    }
    const circle = effect.flags['chris-premades'].circleCast;
    if (circle.participants.includes(workflow.token.document.uuid)) return;
    if (!isSpellcaster(workflow.actor)) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NotSpellcaster', {type: 'warn'});
        return;
    }
    const spellActivity = await fromUuid(circle.activityUuid);
    let slot;
    if (slotOptions.includes(circle.option)) {
        const minLevel = circle.option === 'supplant' ? spellActivity.item.system.level : circle.option === 'circle' ? circleSpells[spellActivity.item.system.identifier].slotLevel : 1;
        const slots = actorUtils.hasSpellSlots(workflow.actor, minLevel) && await dialogUtils.selectSpellSlots(workflow.actor, workflow.item.name, 'CHRISPREMADES.Macros.Modern.CircleCast.SelectSlot', {maxAmount: 1, maxAmountMode: 'count', minLevel});
        if (!slots?.length) {
            genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NoSlots', {type: 'warn'});
            return;
        }
        slot = slots[0].key;
        await actorUtils.spendSpellSlots(workflow.actor, slot);
    }
    if (circle.long) {
        const effectData = documentUtils.getEffectData(workflow.item, {identifier: 'circleCastParticipant', name: effect.name, origin: effect.uuid});
        genericUtils.setProperty(effectData, 'flags.chris-premades.circleCastParticipant', effect.uuid);
        const [concentration] = await effectUtils.createEffects(workflow.actor, [effectData]) ?? [];
        if (concentration) {
            await documentUtils.makeDependent(effect, [concentration]);
            await documentUtils.makeDependent(concentration, [effect]);
        }
    }
    await documentUtils.update(effect, {
        'flags.chris-premades.circleCast.participants': [...circle.participants, workflow.token.document.uuid],
        'flags.chris-premades.circleCast.slots': slot ? [...circle.slots, {actor: workflow.actor.uuid, slot}] : circle.slots
    });
    playStrand(workflow.token.document, target, effect);
}
function getActivityData(spellActivity, circle, count) {
    const data = spellActivity.toObject();
    switch (circle.option) {
        case 'augment': {
            const bonus = Math.min(1000 * count, 5280);
            const feet = spellActivity.range.units === 'mi' ? Number(spellActivity.range.value) * 5280 : Number(spellActivity.range.value);
            data.range = {...data.range, units: 'ft', value: String(feet + bonus), override: true};
            break;
        }
        case 'expand': {
            const dimension = circle.dimension ?? 'size';
            data.target = genericUtils.mergeObject(spellActivity.target.toObject?.() ?? genericUtils.deepClone(spellActivity.target), {override: true});
            data.target.template[dimension] = String((Number(spellActivity.target.template[dimension]) || (dimension === 'width' ? 5 : 0)) + 10 * count);
            break;
        }
        case 'prolong': {
            const hours = count >= 7 ? 24 : count >= 4 ? 8 : 1;
            const minutes = {minute: 1, hour: 60, day: 1440, week: 10080, month: 43200, year: 525600}[spellActivity.duration.units] * Number(spellActivity.duration.value) + hours * 60;
            const units = minutes % 60 ? 'minute' : 'hour';
            data.duration = {...data.duration, concentration: spellActivity.duration.concentration, special: spellActivity.duration.special, value: String(units === 'hour' ? minutes / 60 : minutes), units, override: true};
            break;
        }
        case 'circle':
            circleSpells[spellActivity.item.system.identifier].activity(data, spellActivity, count);
            break;
        case 'safeguard':
            genericUtils.setProperty(data, 'flags.cat.macros.roll', [...(data.flags?.cat?.macros?.roll ?? []), {source: 'chris-premades', rules: '2024', identifier: 'circleCastSafeguard'}]);
            genericUtils.setProperty(data, 'flags.chris-premades.circleCastSafeguard', count);
            break;
    }
    return data;
}
async function complete({macroClass: {identifier, source}, workflow}) {
    const effect = getCircle(workflow.actor);
    if (!effect) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NoCircle', {type: 'warn'});
        return;
    }
    const circle = effect.flags['chris-premades'].circleCast;
    if (!circle.participants.length) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.NoParticipants', {type: 'warn'});
        return;
    }
    const spellActivity = await fromUuid(circle.activityUuid);
    if (!spellActivity) return Logging.addMacroWarning(source, identifier, `Circle Cast exited early because the chosen spell activity no longer exists. (effect) ${effect.uuid}, (activity) ${circle.activityUuid}`);
    const spell = spellActivity.item;
    const count = circle.participants.length;
    const circleSpell = circle.option === 'circle' ? circleSpells[spell.system.identifier] : undefined;
    if (count < (circleSpell?.minCasters ?? 1)) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.MinCasters', {type: 'warn', format: {spell: spell.name, count: circleSpell.minCasters}});
        return;
    }
    const activityData = getActivityData(spellActivity, circle, count);
    const targets = Array.from(game.user.targets).map(token => token.document);
    const range = activityData.range.override ? activityData.range : spellActivity.range;
    const feet = {touch: 5, ft: Number(range.value), mi: Number(range.value) * 5280}[range.units];
    if (feet && workflow.token && targets.some(target => !distanceUtils.isWithinRange(target.parent, tokenUtils.getDistance(workflow.token.document, target), feet))) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.OutOfRange', {type: 'warn', format: {spell: spell.name}});
        return;
    }
    const slots = await dialogUtils.selectSpellSlots(workflow.actor, spell.name, 'CHRISPREMADES.Macros.Modern.CircleCast.SelectSlot', {maxAmount: 1, maxAmountMode: 'count', minLevel: spell.system.level});
    if (!slots?.length) return Logging.addMacroWarning(source, identifier, `Circle Cast exited early because no spell slot was chosen or available. (effect) ${effect.uuid}, (spell) ${spell.uuid} (level) ${spell.system.level}`);
    const atLevel = workflow.actor.system.spells[slots[0].key].level;
    await documentUtils.setFlag(effect, 'chris-premades', 'circleCast.complete', true);
    const concentration = effectUtils.getConcentrationEffect(workflow.actor, workflow.item);
    if (concentration) await documentUtils.deleteDocument(concentration);
    if (workflow.actor.effects.has(effect.id)) await documentUtils.deleteDocument(effect);
    if (circleSpell) {
        const actors = [workflow.actor.uuid, ...circle.participants.map(uuid => fromUuidSync(uuid, {strict: false})?.actor?.uuid).filter(Boolean)];
        if (circleSpell.exclusive) await endCircles(spell.system.identifier, actors);
        pendingCircle = {activityUuid: spellActivity.uuid, circleSpell: {identifier: spell.system.identifier, count, actors, targets: targets.map(token => token.uuid)}};
        genericUtils.setProperty(activityData, 'flags.chris-premades.circleSpell', pendingCircle.circleSpell);
    }
    if (circle.option === 'supplant') {
        await ChatMessage.implementation.create({
            speaker: ChatMessage.implementation.getSpeaker({actor: workflow.actor}),
            content: _loc('CHRISPREMADES.Macros.Modern.CircleCast.Supplanted', {spell: spell.name, cost: Math.max(0, materialCost(spell) - 50 * count)})
        });
    }
    const spellWorkflow = await workflowUtils.syntheticActivityDataRoll(activityData, spell, targets, {atLevel, userId: game.user.id, fast: false});
    pendingCircle = undefined;
    if (circle.option === 'prolong') {
        const duration = {value: Number(activityData.duration.value) * (activityData.duration.units === 'hour' ? 3600 : 60), units: 'seconds'};
        const origins = [spell.uuid, effectUtils.getConcentrationEffect(workflow.actor, spell)?.uuid].filter(Boolean);
        const updates = [workflow.actor, ...targets.map(token => token.actor)].filter(Boolean).flatMap(actor => actorUtils.getEffects(actor)).filter(effect => origins.some(origin => effect.origin?.startsWith(origin)) && effect.duration.value && !effect.statuses.has('concentrating'));
        for (const applied of updates) await documentUtils.update(applied, {duration});
    }
    if (circle.option !== 'distribute') return;
    const spellConcentration = effectUtils.getConcentrationEffect(workflow.actor, spell);
    if (!spellWorkflow || !spellConcentration) return;
    const participants = circle.participants.map(uuid => fromUuidSync(uuid, {strict: false})?.actor).filter(Boolean);
    const effectData = documentUtils.getEffectData(workflow.item, {identifier: 'circleCastDistributed', name: spellConcentration.name, img: spellConcentration.img, origin: spellConcentration.uuid});
    genericUtils.setProperty(effectData, 'flags.chris-premades.circleCastDistributed', spellConcentration.uuid);
    const shared = [];
    for (const actor of participants) {
        const [created] = await effectUtils.createEffects(actor, [effectData]) ?? [];
        if (created) shared.push(created.uuid);
    }
    await documentUtils.setFlag(spellConcentration, 'chris-premades', 'circleCastDistributed', {shared});
}
async function endCircles(identifier, actors) {
    const regions = game.scenes.contents.flatMap(scene => scene.regions.contents).filter(region => {
        const circleSpell = region.flags['chris-premades']?.circleSpell;
        return circleSpell?.identifier === identifier && circleSpell.actors.some(uuid => actors.includes(uuid));
    });
    for (const region of regions) await documentUtils.deleteDocument(region);
}
function preCreateRegion(region) {
    if (pendingCircle && region.flags.dnd5e?.activity === pendingCircle.activityUuid) region.updateSource({'flags.chris-premades.circleSpell': pendingCircle.circleSpell});
}
async function circleCreated({document: region, workflow}) {
    if (!region.flags['chris-premades']?.circleSpell || !workflow?.activity) return;
    const height = region.flags.dnd5e?.dimensions?.height;
    const {bottom, top} = region.elevation;
    if (height && Number.isFinite(bottom) && top !== bottom + height) await documentUtils.update(region, {'elevation.top': bottom + height});
    const {units, value, concentration} = workflow.activity.duration;
    const seconds = {minute: 60, hour: 3600, day: 86400}[units] * Number(value);
    if (!concentration && seconds) await regionUtils.addRegionTimer(workflow.activity, region, seconds / 6);
}
function getShared(holder) {
    return (holder.flags['chris-premades']?.circleCastDistributed?.shared ?? []).map(uuid => fromUuidSync(uuid, {strict: false})).filter(Boolean);
}
function preDeleteActiveEffect(effect, options, userId) {
    if (userId !== game.user.id || options.circleCastRelease) return;
    const distributed = effect.flags['chris-premades']?.circleCastDistributed;
    if (!distributed?.shared || !effect.statuses.has('concentrating')) return;
    if (!getShared(effect).length) return;
    documentUtils.update(effect, {name: _loc('CHRISPREMADES.Macros.Modern.CircleCast.Distributed', {name: effect.name}), statuses: [], 'system.type': 'base'});
    return false;
}
async function deleteActiveEffect(effect, _options, userId) {
    if (userId !== game.user.id) return;
    const holderUuid = effect.flags['chris-premades']?.circleCastDistributed;
    if (typeof holderUuid !== 'string') return;
    const holder = fromUuidSync(holderUuid, {strict: false});
    if (!holder || getShared(holder).length) return;
    if (holder.statuses.has('concentrating')) await documentUtils.setFlag(holder, 'chris-premades', 'circleCastDistributed', {shared: []});
    else await documentUtils.deleteDocument(holder, {options: {circleCastRelease: true}});
}
async function removed({document: effect}) {
    const circle = effect.flags['chris-premades']?.circleCast;
    if (!circle || circle.complete) return;
    for (const {actor: actorUuid, slot} of circle.slots ?? []) {
        const actor = fromUuidSync(actorUuid, {strict: false});
        if (actor) await actorUtils.recoverSpellSlots(actor, slot);
    }
}
async function safeguard({document: activity, workflow}) {
    const count = Math.max(1, (workflow.actor.system.abilities[workflow.item.system.ability || workflow.actor.system.attributes.spellcasting]?.mod ?? 0) + (activity.flags['chris-premades']?.circleCastSafeguard ?? 0));
    const token = workflow.token?.document;
    if (!token) return;
    const scene = token.parent;
    const size = distanceUtils.toPixels(scene, 5);
    const toCube = (x, y) => new PIXI.Rectangle(x - size / 2, y - size / 2, size, size);
    const cubes = [];
    genericUtils.notify('CHRISPREMADES.Macros.Modern.CircleCast.PlaceSafeguard');
    for (let i = 0; i < count; i++) {
        const result = await crosshairUtils.aimCrosshair({
            token,
            checkOverlap: false,
            ignoreWalls: true,
            crosshairsConfig: {size: 1, resolution: 1, anchorTopLeft: false, icon: workflow.item.img, label: `${i + 1}/${count}`},
            validityFunctions: [(_crosshairs, {x, y}) => isValidCube(cubes, toCube(x, y), 0)]
        });
        if (result.cancelled) break;
        cubes.push(toCube(result.x, result.y));
    }
    if (!cubes.length) return;
    const [region] = await documentUtils.createEmbeddedDocuments(scene, 'Region', [{
        name: _loc('CHRISPREMADES.Macros.Modern.CircleCast.SafeZone', {spell: workflow.item.name}),
        color: '#7fd4ff',
        shapes: cubes.map(({x, y, width, height}) => ({type: 'rectangle', x, y, width, height})),
        flags: {'chris-premades': {circleCastSafeguard: workflow.item.uuid}}
    }]) ?? [];
    const safe = workflow.targets.filter(target => {
        const bounds = target.bounds.clone().pad(-1);
        return cubes.some(cube => bounds.intersects(cube));
    });
    if (safe.size) await workflowUtils.removeTargets(workflow, Array.from(safe).map(target => target.document));
    if (!region) return;
    const concentration = effectUtils.getConcentrationEffect(workflow.actor, workflow.item);
    if (concentration) await documentUtils.makeDependent(concentration, [region]);
    else workflowUtils.setWorkflowProperty(workflow, 'circleCastSafeguard', region.uuid);
}
async function safeguardEnd({workflow}) {
    const uuid = workflowUtils.getWorkflowProperty(workflow, 'circleCastSafeguard');
    const region = uuid && fromUuidSync(uuid, {strict: false});
    if (region && workflow.activity.duration.units === 'inst') await documentUtils.deleteDocument(region);
}
export const circleCastHooks = {preCreateRegion, preDeleteActiveEffect, deleteActiveEffect};
export const circleCast = {
    name: 'Circle Cast',
    version: '2.2.2',
    rules: '2024',
    roll: [
        {pass: 'activityPreItemRoll', macro: initiate, priority: 50},
        {pass: 'activityRollFinished', macro: initiated, priority: 50}
    ]
};
export const circleCastJoin = {
    name: 'Circle Cast: Join',
    version: circleCast.version,
    rules: circleCast.rules,
    roll: [
        {pass: 'activityRollFinished', macro: join, priority: 50}
    ]
};
export const circleCastComplete = {
    name: 'Circle Cast: Complete',
    version: circleCast.version,
    rules: circleCast.rules,
    roll: [
        {pass: 'activityRollFinished', macro: complete, priority: 50}
    ]
};
export const circleCastEffect = {
    name: 'Circle Cast: Effect',
    version: circleCast.version,
    rules: circleCast.rules,
    effect: [
        {pass: 'deleted', macro: removed, priority: 50}
    ]
};
export const circleCastRegion = {
    name: 'Circle Cast: Region',
    version: circleCast.version,
    rules: circleCast.rules,
    region: [
        {pass: 'created', macro: circleCreated, priority: 50}
    ]
};
export const circleCastSafeguard = {
    name: 'Circle Cast: Safeguard',
    version: circleCast.version,
    rules: circleCast.rules,
    roll: [
        {pass: 'activityPreambleComplete', macro: safeguard, priority: 50},
        {pass: 'activityRollFinished', macro: safeguardEnd, priority: 50}
    ]
};
