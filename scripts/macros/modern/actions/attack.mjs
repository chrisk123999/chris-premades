import {dialogUtils, Logging, workflowUtils} from '../../../proxy.mjs';
async function use({document: item, macroClass: {identifier, source}, workflow}) {
    const targets = workflow.targets.documents;
    if (!targets.length) return;
    const weapons = workflow.actor.items.filter(weapon => weapon.type === 'weapon' && weapon.system.equipped);
    if (!weapons.length) return Logging.addMacroWarning(source, identifier, `Attack exited early because no weapon is equipped. (actor) ${workflow.actor.uuid}`, {notify: 'warn'});
    const weapon = weapons.length === 1 ? weapons[0] : await dialogUtils.selectDocumentDialog(item.name, 'CHRISPREMADES.Macros.Modern.Attack.SelectWeapon', weapons, {sort: 'alphabetical'});
    if (!weapon) return;
    await workflowUtils.completeItemUse(weapon, targets, {userId: game.user.id});
}
export const attack = {
    name: 'Attack',
    version: '2.1.14',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
