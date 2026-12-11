import {actorUtils, dialogUtils, documentUtils, Logging, workflowUtils} from '../../../proxy.mjs';
function getSpells(actor) {
    return actorUtils.getCastableSpells(actor).filter(spell => spell.system.activation?.type === 'action');
}
function getRituals(actor) {
    return actor.items.filter(spell => spell.type === 'spell' && spell.system.properties.has('ritual') && (spell.system.prepared || spell.system.method !== 'spell'));
}
function getMagicItems(actor) {
    return actor.items.filter(item => item.type !== 'spell' && item.system.properties?.has('mgc') && item.system.activities?.size);
}
async function use({document: item, macroClass: {identifier, source}, workflow}) {
    const activityIdentifier = documentUtils.getIdentifier(workflow.activity);
    const isRitual = activityIdentifier === 'ritual';
    const isSpell = isRitual || activityIdentifier === 'spell';
    const documents = isRitual ? getRituals(workflow.actor) : isSpell ? getSpells(workflow.actor) : getMagicItems(workflow.actor);
    if (!documents.length) return Logging.addMacroWarning(source, identifier, `Magic exited early with nothing to use. (activity) ${activityIdentifier} (actor) ${workflow.actor.uuid}`, {notify: 'warn'});
    const selection = await dialogUtils.selectDocumentDialog(item.name, 'CHRISPREMADES.Macros.Modern.Magic.' + (isRitual ? 'SelectRitual' : isSpell ? 'SelectSpell' : 'SelectItem'), documents, {sort: 'alphabetical', showSpellLevel: isSpell});
    if (!selection) return;
    await workflowUtils.completeItemUse(selection, Array.from(game.user.targets, token => token.document), {userId: game.user.id, spellSlot: !isRitual});
}
export const magic = {
    name: 'Magic',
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
