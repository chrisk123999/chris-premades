import {actorUtils, documentUtils, effectUtils, Logging} from '../../../../../proxy.mjs';
async function late({document: activity, macroClass: {identifier, source}, workflow}) {
    const paralyzed = documentUtils.getEffectByIdentifier(activity.item, 'fingerOfDoomParalyzed');
    if (!paralyzed) return Logging.addMacroWarning(source, identifier, `Finger of Doom skipped: paralyzed effect not found. (activity) ${activity.uuid}`);
    const targets = workflow.failedSaves.documents.filter(target => !actorUtils.checkTrait(target.actor, 'ci', 'frightened'));
    const effectData = documentUtils.getEffectData(activity.item, {id: paralyzed.id});
    await Promise.all(targets.map(target => effectUtils.createEffects(target.actor, [effectData])));
}
export const nightwalkerFingerOfDoom = {
    name: 'Finger of Doom',
    version: '2.2.2',
    rules: '2014',
    monsterIdentifier: 'nightwalker',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 50
        }
    ]
};
