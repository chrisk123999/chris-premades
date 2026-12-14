import {actorUtils, documentUtils, effectUtils} from '../../../../../proxy.mjs';
async function untilLongRest({workflow}) {
    const effects = actorUtils.getEffects(workflow.actor).filter(effect => effectUtils.getOriginActivitySync(effect)?.item?.uuid === workflow.item.uuid);
    await documentUtils.updateEmbeddedDocuments(workflow.actor, 'ActiveEffect', effects.map(effect => ({_id: effect.id, duration: {value: null, units: 'seconds', expiry: 'longRest'}})));
}
export const tranquility = {
    name: 'Tranquility',
    version: '2.2.0',
    rules: '2014',
    roll: [
        {
            pass: 'castEnchantmentRollFinished',
            macro: untilLongRest,
            priority: 50
        }
    ]
};
