import {actorUtils, documentUtils, effectUtils} from '../../proxy.mjs';
async function incapacitated({document: activity, effect}) {
    if (!new Set(effect.statuses ?? []).has('incapacitated')) return;
    const applied = new Map(canvas.scene?.tokens.contents.flatMap(token => token.actor ? actorUtils.getEffects(token.actor) : []).filter(applied => effectUtils.getOriginActivitySync(applied)?.uuid === activity.uuid).map(applied => [applied.uuid, applied]));
    await Promise.all([...applied.values()].map(applied => documentUtils.deleteDocument(applied)));
}
/**
 * Ends the effects this activity applied when its user becomes incapacitated.
 */
export const endOnIncapacitated = {
    rules: 'all',
    version: '2.2.0',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    effect: [
        {
            pass: 'actorDoCreated',
            macro: incapacitated,
            priority: 50
        }
    ]
};
