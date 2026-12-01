import {automationUtils, documentUtils, effectUtils, Logging} from '../../../../../proxy.mjs';
async function blessing({document: activity, macroClass: {identifier, source}, workflow}) {
    const targets = workflow.targets.tokens.map(t => t.document);
    if (!targets.length) return;
    const effectData = documentUtils.getEffectByIdentifier(activity.item, 'vigilantBlessing')?.toObject();
    if (!effectData) return Logging.addMacroWarning(source, identifier, `Vigilant Blessing could not locate its active effect. (activity) ${activity.uuid} (effect identifier) vigilantBlessing`);
    const existing = activity.flags[source]?.vigilantBlessing;
    if (existing?.length) await Promise.all(existing.map(async uuid => {
        const effect = await fromUuid(uuid);
        if (effect) await documentUtils.deleteDocument(effect);
    }));
    const {animation, _} = automationUtils.getResolvedAnimation(activity.item, 'animation');
    const effects = (await Promise.all(targets.map(async t => {
        if (animation?.macros?.play) animation.macros.play(t);
        return (await effectUtils.createEffects(t.actor, [effectData]))?.[0];
    }))).filter(Boolean).map(e => e.uuid);
    if (effects.length) await documentUtils.setFlag(activity, source, 'vigilantBlessing', effects);
}
export const vigilantBlessing = {
    name: 'Vigilant Blessing',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: blessing,
            priority: 50
        }
    ],
    config: {
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'vigilantBlessing'
            },
            type: 'selectAnimation',
            category: 'animations',
            inputs: ['targetToken'],
            label: 'CHRISPREMADES.Config.Animation'
        }
    }
};
