import {documentUtils, itemUtils, Logging, queryUtils, workflowUtils} from '../../../proxy.mjs';
async function acted({document: effect, workflow, macroClass: {identifier, source}}) {
    if (!workflow.token) return;
    const casts = workflow.item?.type === 'spell' && workflow.activity.activation.type !== 'special';
    if (!casts && !workflowUtils.isAttackType(workflow)) return;
    const origin = await fromUuid(effect.origin);
    const item = origin?.documentName === 'ActiveEffect' ? origin.parent : origin;
    const activity = item ? itemUtils.getActivityByIdentifier(item, 'retaliation') : undefined;
    if (!activity) return Logging.addMacroWarning(source, identifier, `Vengeful Blade skipped damage because the retaliation activity or origin item is missing. (effect) ${effect.uuid}`);
    await documentUtils.deleteDocument(effect);
    await workflowUtils.completeActivityUse(activity, [workflow.token.document], {spellSlot: false, userId: queryUtils.firstOwner(activity.actor, true)});
}
export const vengefulBladeAura = {
    name: 'Vengeful Blade: Aura',
    version: '2.2.1',
    rules: '2014',
    roll: [
        {
            pass: 'actorRollFinished',
            macro: acted,
            priority: 250
        }
    ]
};
