import {automationUtils, Logging, queryUtils, tokenUtils} from '../../proxy.mjs';
export async function moveWithin(token, fraction = 0.5, distance = 0) {
    const range = distance || Math.floor((token.actor?.system.attributes.movement.walk ?? 0) * fraction);
    if (!range) return Logging.addMacroWarning('chris-premades', 'moveTargets', `Move Targets skipped a target with no walking speed. (token) ${token.uuid}`);
    const destination = await tokenUtils.aimDestinationAs(queryUtils.firstOwner(token.actor, true), token, {range});
    if (!destination || destination.cancelled) return;
    await tokenUtils.displaceToken(token, {sourceToken: token, destination, range});
    return true;
}
async function use({document: activity, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'moveTargets', configKeys);
    const tokens = config.self ? [workflow.token.document] : workflow.targets.documents;
    for (const token of tokens) await moveWithin(token, Number(config.fraction) || 0.5, Number(config.distance) || 0);
}
/**
 * Lets each target of the activity, or its user, move once the roll finishes, without provoking opportunity attacks. The
 * mover's owner picks the destination with a crosshair. Without a fixed distance, creatures with no walking speed do not move.
 */
export const moveTargets = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        fraction: {
            default: 0.5,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MoveTargets.Fraction.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MoveTargets.Fraction.Hint'
        },
        distance: {
            default: 0,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.Generic.MoveTargets.Distance.Hint'
        },
        self: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.MoveTargets.Self.Label',
            hint: 'CHRISPREMADES.Macros.Generic.MoveTargets.Self.Hint'
        }
    }
};
const configKeys = Object.keys(moveTargets.genericConfig);
