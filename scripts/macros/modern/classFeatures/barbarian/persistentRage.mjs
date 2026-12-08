import {actorUtils, dialogUtils, Logging, queryUtils, workflowUtils} from '../../../../proxy.mjs';
async function combatStart({document: activity, macroClass: {identifier, source}}) {
    if (!activity.item.system.uses.value) return Logging.addMacroWarning(source, identifier, `Persistent Rage skipped without item uses. (activity) ${activity.uuid}`);
    const rage = actorUtils.getItemByIdentifier(activity.actor, 'rage');
    if (!rage?.system.uses.spent) return;
    if (!await dialogUtils.confirmRecoverUses(activity.item, rage, {userId: queryUtils.firstOwner(activity.actor, true)})) return;
    await workflowUtils.completeActivityUse(activity);
}
export const persistentRage = {
    name: 'Persistent Rage',
    version: '2.1.13',
    rules: '2024',
    combat: [
        {
            pass: 'actorCombatStart',
            macro: combatStart,
            priority: 50
        }
    ]
};
