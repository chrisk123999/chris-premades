import {actorUtils, animationUtils, automationUtils, documentUtils, genericUtils, itemUtils, Logging, summonUtils, tokenUtils} from '../../../proxy.mjs';
import {getDamageType, getTargetResult} from '../../generic/spellAnimation.mjs';
const attackIdentifier = 'dancing-attack';
function getSword(item) {
    return summonUtils.getSummonsBySource(item).find(summon => summon.token)?.token;
}
async function preCreate({document, updates}) {
    if (genericUtils.getProperty(updates, 'prototypeToken.texture.src') || !animationUtils.jb2aCheck()) return;
    const base = 'jb2a.spiritual_weapon.' + (document.system.type?.baseItem || 'greatsword') + '.01.spectral.02.green';
    const path = animationUtils.pickFile(base, 'jb2a.spiritual_weapon.greatsword.01.spectral.02.green');
    const file = path && Sequencer.Database.getEntry(path)?.file;
    if (file) genericUtils.setProperty(updates, 'prototypeToken.texture.src', file);
}
async function created({document}) {
    const activity = itemUtils.getActivityByIdentifier(document, attackIdentifier);
    if (activity?.uses.spent) await documentUtils.update(activity, {'uses.spent': 0});
}
async function fly({document, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== attackIdentifier) return;
    const sword = getSword(document);
    const target = workflow.targets.tokens[0]?.document;
    if (!sword || !target) return Logging.addMacroWarning(source, identifier, `Dancing Sword skipped with no placed sword or no target. (item) ${document.uuid}`);
    if (actorUtils.hasAntimagic(sword.actor)) {
        Logging.addMacroWarning('chris-premades', 'dancing-sword', 'CHRISPREMADES.Macros.Legacy.DancingSword.Antimagic', {notify: 'info'});
        workflow.aborted = true;
        return true;
    }
    if (!tokenUtils.isWithinDistance(sword, target, 35)) {
        Logging.addMacroWarning('chris-premades', 'dancing-sword', 'CHRISPREMADES.Macros.Legacy.DancingSword.TooFar', {notify: 'info'});
        workflow.aborted = true;
        return true;
    }
    if (tokenUtils.isWithinDistance(sword, target, 5)) return;
    const grid = sword.parent.grid.size;
    const side = (from, to, size) => from > to ? to + size * grid : from < to ? to - grid : to;
    await tokenUtils.displaceToken(sword, {destination: {x: side(sword.x, target.x, target.width), y: side(sword.y, target.y, target.height)}, action: 'fly'});
}
async function animate(document, workflow) {
    const sword = getSword(document);
    const targetToken = workflow.targets.tokens[0];
    if (!sword || !targetToken) return;
    const {animation, options} = automationUtils.getResolvedAnimation(document, 'animation');
    if (!animation?.macros?.play) return;
    await animation.macros.play(sword, targetToken.document, {...options, damageType: getDamageType(workflow), ...getTargetResult(workflow, targetToken)});
}
async function returned({document, workflow}) {
    if (workflow.activity.identifier !== attackIdentifier) return;
    await animate(document, workflow);
    if (itemUtils.getActivityByIdentifier(document.actor.items.get(document.id) ?? document, attackIdentifier)?.uses.value) return;
    await Promise.all(summonUtils.getSummonsBySource(document).map(summon => summonUtils.deleteSummon(summon)));
}
export const dancingSword = {
    name: 'Dancing Sword',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {pass: 'itemPreambleComplete', macro: fly, priority: 50},
        {pass: 'itemRollFinished', macro: returned, priority: 50}
    ],
    summon: [
        {pass: 'preCreate', macro: preCreate, priority: 50},
        {pass: 'create', macro: created, priority: 50}
    ],
    config: {
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'spiritualWeapon'
            },
            type: 'selectAnimation',
            inputs: ['sourceToken', 'targetToken', 'options'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        }
    }
};
