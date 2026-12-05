import {actorUtils, documentUtils, effectUtils, genericUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
function getLink(actor, item) {
    return actorUtils.getEffects(actor).find(effect => documentUtils.getIdentifier(effect) === 'psychicLink' && effect.origin?.startsWith(item.uuid));
}
function abort(workflow, message) {
    genericUtils.notify(message, {type: 'warn'});
    workflow.aborted = true;
    return true;
}
function linkedTarget(item, workflow) {
    const target = workflow.targets.documents[0];
    if (!target?.actor || !getLink(target.actor, item)) return abort(workflow, 'CHRISPREMADES.Macros.Legacy.PsychicLink.NotLinked');
}
async function link({document: item, workflow}) {
    const target = workflow.targets.documents[0];
    if (!target?.actor) return;
    if (!target.actor.statuses.has('incapacitated')) return abort(workflow, 'CHRISPREMADES.Macros.Legacy.PsychicLink.NotIncapacitated');
    if (getLink(target.actor, item)) return abort(workflow, 'CHRISPREMADES.Macros.Legacy.PsychicLink.AlreadyLinked');
    if (effectUtils.getSceneEffects(workflow.token.document.parent, 'psychicLink', {origin: item}).length >= 10) return abort(workflow, 'CHRISPREMADES.Macros.Legacy.PsychicLink.Cap');
}
async function gate({workflow}) {
    const linkItem = workflow.actor.items.find(other => documentUtils.getIdentifier(other) === 'psychic-link');
    if (!linkItem) return abort(workflow, 'CHRISPREMADES.Macros.Legacy.PsychicLink.NotLinked');
    return linkedTarget(linkItem, workflow);
}
async function pulse({workflow}) {
    const target = workflow.targets.documents[0];
    if (!target || workflow.aborted) return;
    const source = workflow.token.document;
    const enemies = tokenUtils.findNearby(target, 30).filter(nearby => nearby !== source && tokenUtils.isEnemy(source, nearby));
    await workflowUtils.updateTargets(workflow, [...new Set([target, ...enemies])]);
}
async function breakConcentration({document: item, macroClass: {identifier, source}, workflow}) {
    const target = workflow.targets.documents[0];
    const concentration = [...(target?.actor?.concentration?.effects ?? [])];
    if (!concentration.length) return;
    const level = Math.max(...concentration.map(effect => effect.flags.dnd5e?.spellLevel ?? 0));
    await Promise.all(concentration.map(effect => documentUtils.deleteDocument(effect)));
    if (!level) return;
    const damage = item.system.activities.find(activity => activity.identifier === 'break-concentration-damage');
    if (!damage) return Logging.addMacroWarning(source, identifier, `Psychic Link skipped damage because the break-concentration-damage activity is missing. (item) ${item.uuid}, (target) ${target.uuid}`);
    const activityData = damage.toObject();
    activityData.damage.parts[0].custom.formula = level + 'd4';
    await workflowUtils.syntheticActivityDataRoll(activityData, item, [target], {consumeResources: false, spellSlot: false});
}
async function sever({workflow}) {
    const target = workflow.targets.documents[0];
    const linkItem = workflow.actor.items.find(other => documentUtils.getIdentifier(other) === 'psychic-link');
    const effect = target?.actor && linkItem ? getLink(target.actor, linkItem) : undefined;
    if (effect) await documentUtils.deleteDocument(effect);
}
const gatePass = {pass: 'itemPreambleComplete', macro: gate, priority: 50};
export const psychicLink = {
    name: 'Psychic Link',
    version: '2.1.13',
    rules: '2014',
    monsterIdentifier: 'elder-brain',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: link,
            priority: 50
        }
    ]
};
export const breakConcentrationPsychicLink = {
    name: 'Break Concentration',
    version: psychicLink.version,
    rules: psychicLink.rules,
    monsterIdentifier: psychicLink.monsterIdentifier,
    roll: [
        gatePass,
        {
            pass: 'itemRollFinished',
            macro: breakConcentration,
            priority: 50
        }
    ]
};
export const psychicPulse = {
    name: 'Psychic Pulse',
    version: psychicLink.version,
    rules: psychicLink.rules,
    monsterIdentifier: psychicLink.monsterIdentifier,
    roll: [
        gatePass,
        {
            pass: 'itemPreambleComplete',
            macro: pulse,
            priority: 60
        }
    ]
};
export const severPsychicLink = {
    name: 'Sever Psychic Link',
    version: psychicLink.version,
    rules: psychicLink.rules,
    monsterIdentifier: psychicLink.monsterIdentifier,
    roll: [
        gatePass,
        {
            pass: 'itemRollFinished',
            macro: sever,
            priority: 50
        }
    ]
};
