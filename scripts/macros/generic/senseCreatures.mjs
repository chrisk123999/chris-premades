import {actorUtils, animationUtils, automationUtils, constants, dialogUtils, effectUtils, tokenUtils} from '../../proxy.mjs';
const marked = new Map();
function markerName(effect) {
    return 'senseCreatures ' + effect.uuid;
}
function getSenseEffect(activity) {
    return actorUtils.getEffects(activity.actor).find(effect => effectUtils.getOriginActivitySync(effect)?.uuid === activity.uuid);
}
function sense(activity, token) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'senseCreatures', configKeys);
    return tokenUtils.findNearby(token, config.range, {includeIncapacitated: true, includeHidden: true}).filter(other => config.creatureTypes.includes(actorUtils.typeOrRace(other.actor)));
}
async function mark(effect, sensed) {
    if (!animationUtils.sequencerCheck() || !animationUtils.jb2aCheck()) return;
    const key = sensed.map(token => token.id).sort().join();
    if (marked.get(effect.uuid) === key && Sequencer.EffectManager.getEffects({name: markerName(effect)}).length === sensed.length) return;
    marked.set(effect.uuid, key);
    await Sequencer.EffectManager.endEffects({name: markerName(effect)});
    if (!sensed.length) return;
    const users = game.users.filter(user => effect.parent.testUserPermission(user, 'OWNER')).map(user => user.id);
    const sequence = new Sequence();
    /* eslint-disable indent */
    for (const token of sensed) {
        sequence
            .effect()
                .name(markerName(effect))
                .file(animationUtils.pickFile('jb2a.markers.light_orb.loop.yellow', 'jb2a.markers.light_orb.loop.blue'))
                .attachTo(token, {bindVisibility: false})
                .scaleToObject(1.4)
                .opacity(0.7)
                .forUsers(users)
                .fadeIn(300)
                .fadeOut(300)
                .persist()
                .tieToDocuments(effect);
    }
    /* eslint-enable indent */
    await sequence.play();
}
async function report(activity, sensed, token) {
    const typeLabel = type => CONFIG.DND5E.creatureTypes[type]?.label ? _loc(CONFIG.DND5E.creatureTypes[type].label) : type;
    const counts = Object.entries(Object.groupBy(sensed, other => actorUtils.typeOrRace(other.actor))).map(([type, tokens]) => typeLabel(type) + ': ' + tokens.length);
    let content = counts.length ? _loc('CHRISPREMADES.Macros.Generic.SenseCreatures.Sensed', {list: counts.join(', ')}) : _loc('CHRISPREMADES.Macros.Generic.SenseCreatures.None');
    if (sensed.length && !(animationUtils.sequencerCheck() && animationUtils.jb2aCheck())) {
        const counter = {value: 1};
        content += '<ul>' + sensed.map(other => '<li>' + typeLabel(actorUtils.typeOrRace(other.actor)) + ': ' + dialogUtils.getTokenName(other, {counter}) + ' (' + Math.round(tokenUtils.getDistance(token, other)) + ' ' + token.parent.grid.units + ')</li>').join('') + '</ul>';
    }
    await ChatMessage.create({speaker: ChatMessage.getSpeaker({actor: activity.actor}), whisper: game.users.filter(user => activity.actor.testUserPermission(user, 'OWNER')).map(user => user.id), content: '<p><strong>' + activity.item.name + '</strong></p><p>' + content + '</p>'});
}
async function use({document: activity, workflow}) {
    if (workflow.activity?.uuid !== activity.uuid || !workflow.token) return;
    const sensed = sense(activity, workflow.token.document);
    await report(activity, sensed, workflow.token.document);
    const effect = getSenseEffect(activity);
    if (effect) await mark(effect, sensed);
}
async function refresh({document: effect}) {
    if (effect.documentName !== 'ActiveEffect') return;
    const activity = effectUtils.getOriginActivitySync(effect);
    const token = actorUtils.getFirstToken(effect.parent);
    if (!activity || !token) return;
    await mark(effect, sense(activity, token));
}
/**
 * Reports and marks creatures of the chosen types within range. Set it on the applied effect too.
 */
export const senseCreatures = {
    rules: 'all',
    version: '2.2.2',
    category: 'utility',
    generic: true,
    documents: ['activity', 'activeeffect'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    move: [
        {
            pass: 'actorMoved',
            macro: refresh,
            priority: 50
        },
        {
            pass: 'nearbyMoved',
            macro: refresh,
            priority: 50,
            canOverlap: true
        }
    ],
    genericConfig: {
        creatureTypes: {
            default: ['celestial', 'fiend', 'undead'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Generic.SenseCreatures.CreatureTypes.Hint',
            get options() { return constants.creatureTypeOptions; }
        },
        range: {
            default: 60,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Range',
            hint: 'CHRISPREMADES.Macros.Generic.SenseCreatures.Range.Hint'
        }
    }
};
const configKeys = Object.keys(senseCreatures.genericConfig);
