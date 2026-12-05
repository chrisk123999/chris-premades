import {dialogUtils, documentUtils, itemUtils, Logging, workflowUtils} from '../../../proxy.mjs';
async function moved({document: effect, token, action, macroClass: {identifier, source}, teleport}) {
    if (teleport || action === 'catForce') return;
    const origin = await fromUuid(effect.origin);
    const item = origin?.documentName === 'ActiveEffect' ? origin.parent : origin;
    const activity = item ? itemUtils.getActivityByIdentifier(item, 'moved') : undefined;
    if (!activity) return Logging.addMacroWarning(source, identifier, `Booming Blade skipped movement damage because the moved activity or origin item is missing. (effect) ${effect.uuid}, (target) ${token.uuid}`);
    if (!await dialogUtils.confirm(effect.name, _loc('CHRISPREMADES.Macros.Legacy.BoomingBlade.WillingMove', {actorName: token.name}))) return;
    await workflowUtils.completeActivityUse(activity, [token], {spellSlot: false});
    await documentUtils.deleteDocument(effect);
}
export const boomingBladeMoved = {
    name: 'Booming Blade: Moved',
    version: '2.1.13',
    rules: '2014',
    move: [
        {
            pass: 'actorMoved',
            macro: moved,
            priority: 250
        }
    ]
};
