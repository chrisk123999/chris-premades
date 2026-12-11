import {documentUtils, effectUtils} from '../../../../../proxy.mjs';
async function late({document: activity, workflow}) {
    const form = activity.identifier;
    const effect = documentUtils.getEffectByIdentifier(workflow.actor, 'shape-shift');
    if (!effect) return;
    const changes = effectUtils.pushImageChanges({system: {changes: [...effect.system.changes]}}, activity.item, {identifier: form}).system.changes;
    if (changes.length !== effect.system.changes.length) await documentUtils.update(effect, {'system.changes': changes});
}
export const vampireShapeShift = {
    name: 'Shape-Shift',
    version: '2.1.14',
    rules: '2024',
    monsterIdentifier: 'vampire',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: late,
            priority: 60
        }
    ],
    get config() {
        return {
            ...effectUtils.getImageConfig({identifier: 'bat', avatarLabel: 'CHRISPREMADES.Macros.ShapeShift.BatAvatarImg', tokenLabel: 'CHRISPREMADES.Macros.ShapeShift.BatTokenImg'}),
            ...effectUtils.getImageConfig({identifier: 'mist', avatarLabel: 'CHRISPREMADES.Macros.ShapeShift.MistAvatarImg', tokenLabel: 'CHRISPREMADES.Macros.ShapeShift.MistTokenImg'})
        };
    }
};
