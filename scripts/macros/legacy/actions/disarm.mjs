import {actorUtils, dialogUtils, documentUtils, genericUtils, rollUtils} from '../../../proxy.mjs';
import {attackBonus} from '../../weaponMasteries/disarming.mjs';
function heldItems(actor) {
    return actor.items.filter(item => item.system.equipped && ((item.type === 'weapon' && item.system.type?.value !== 'natural' && item.system.identifier !== 'unarmed-strike') || item.system.type?.value === 'shield'));
}
async function use({workflow}) {
    const target = workflow.targets.documents[0];
    if (!target?.actor) return;
    const held = heldItems(target.actor);
    if (!held.length) {
        genericUtils.notify('CHRISPREMADES.Macros.Legacy.Disarm.NothingHeld', {type: 'info', format: {target: target.name}});
        return;
    }
    const item = held.length > 1 ? await dialogUtils.selectDocumentDialog(workflow.item.name, 'CHRISPREMADES.Macros.Legacy.Disarm.Which', held) : held[0];
    if (!item) return;
    const weapons = actorUtils.getEquippedWeapons(workflow.actor).filter(weapon => weapon.system.activities.getByType('attack').length);
    const weapon = weapons.length > 1 ? await dialogUtils.selectDocumentDialog(workflow.item.name, 'CHRISPREMADES.Macros.Legacy.Disarm.Weapon', weapons) : weapons[0];
    const toHit = weapon ? Math.max(...weapon.system.activities.getByType('attack').map(activity => Number(activity.labels.toHit) || 0)) : attackBonus(workflow.actor);
    const twoHanded = item.system.properties?.has('two');
    const label = workflow.item.name;
    const {roll: attackRoll} = await rollUtils.rollDice('1d20 + ' + toHit, {document: workflow.actor, message: true, flavor: label + (weapon ? ': ' + weapon.name : ''), speaker: ChatMessage.implementation.getSpeaker({actor: workflow.actor}), manual: true});
    const sizeDifference = actorUtils.getSize(target.actor) - actorUtils.getSize(workflow.actor);
    const skill = actorUtils.getBestSkill(target.actor, ['ath', 'acr']);
    const checkRoll = await rollUtils.requestRoll(target.actor, 'skill', skill, {advantage: twoHanded || sizeDifference > 0, disadvantage: sizeDifference < 0});
    if (!checkRoll || attackRoll.total <= checkRoll.total) {
        genericUtils.notify('CHRISPREMADES.Macros.Legacy.Disarm.Failed', {type: 'info', format: {target: target.name}});
        return;
    }
    await documentUtils.update(item, {'system.equipped': false});
    genericUtils.notify('CHRISPREMADES.Macros.Legacy.Disarm.Dropped', {type: 'info', format: {target: target.name, item: item.name}});
}
export const disarm = {
    name: 'Disarm',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
