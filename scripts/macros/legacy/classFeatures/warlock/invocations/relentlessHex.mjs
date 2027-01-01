import {actorUtils, automationUtils, crosshairUtils, dialogUtils, distanceUtils, Logging, tokenUtils} from '../../../../../proxy.mjs';
async function use({document, workflow}) {
    const token = workflow.token.document;
    const range = automationUtils.getConfigValue(document, 'range');
    const identifiers = automationUtils.getConfigValue(document, 'identifiers');
    const cursed = tokenUtils.findNearby(token, automationUtils.getConfigValue(document, 'teleportRange') + range, {disposition: 'enemy'})
        .filter(nearbyToken => identifiers.some(identifier => actorUtils.getEffectByIdentifier(nearbyToken.actor, identifier)));
    if (!cursed.length) {
        Logging.addMacroWarning('chris-premades', 'relentless-hex', 'CHRISPREMADES.Macros.Legacy.RelentlessHex.NoTargets', {notify: 'info'});
        return;
    }
    const targetToken = cursed.length === 1 ? cursed[0] : (await dialogUtils.selectTargetDialog(document.name, _loc('CHRISPREMADES.Macros.Legacy.RelentlessHex.Select'), cursed, {type: 'one'}))?.result;
    if (!targetToken) return;
    const destination = await crosshairUtils.aimCrosshair({
        token,
        maxRange: range,
        centerpoint: targetToken.object.center,
        fudgeDistance: distanceUtils.fromGridSpaces(canvas.scene, targetToken.width / 2)
    });
    if (!destination || destination.cancelled) return;
    const {animation, options} = automationUtils.getResolvedAnimation(document, 'animation');
    await tokenUtils.teleportToken(token, {destination, animation, options, range});
}
export const relentlessHex = {
    name: 'Eldritch Invocations: Relentless Hex',
    version: '2.2.2',
    rules: '2014',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ],
    config: {
        teleportRange: {
            default: 30,
            type: 'number',
            label: 'CHRISPREMADES.Config.Distance',
            category: 'homebrew'
        },
        identifiers: {
            default: ['hexed', 'hexbladesCurseTarget', 'signOfIllOmen'],
            type: 'selectIdentifiers',
            label: 'CHRISPREMADES.Macros.Legacy.RelentlessHex.Identifiers',
            category: 'homebrew'
        },
        range: {
            default: 5,
            type: 'number',
            label: 'CHRISPREMADES.Config.Range',
            category: 'homebrew'
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'mistyStep'
            },
            type: 'selectAnimation',
            inputs: ['token', 'options', 'teleport'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'visuals'
        }
    }
};
