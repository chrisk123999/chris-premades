import {actorUtils, automationUtils, dialogUtils, documentUtils, effectUtils, genericUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
async function avert(activity, token, config) {
    const macros = [{source: 'chris-premades', rules: 'all', identifier: 'attackDisadvantage'}];
    if (config.avertGrantsAdvantage) macros.push({source: 'chris-premades', rules: 'all', identifier: 'gazeEffect'});
    const effectData = documentUtils.getBaseEffectData(activity, {
        name: _loc('CHRISPREMADES.Macros.Generic.Gaze.Averted'),
        img: 'icons/creatures/eyes/humanoid-single-blue.webp',
        origin: activity.uuid,
        identifier: 'gazeAverted',
        duration: {value: 12, units: 'seconds'},
        activityUuid: activity.uuid,
        macros: [{type: 'roll', macros}]
    });
    genericUtils.setProperty(effectData, 'flags.cat.specialDuration', ['turnStart']);
    genericUtils.setProperty(effectData, 'flags.cat.genericConfig.chris-premades.attackDisadvantage.against', 'source');
    await effectUtils.createEffects(token.actor, [effectData]);
}
async function turnStart({document: item, macroClass: {identifier, source}, token}) {
    const owner = actorUtils.getFirstToken(item.actor);
    const target = token?.actor;
    if (!owner || !target || owner === token || owner.parent !== token.parent) return;
    if (['incapacitated', 'blinded'].some(status => item.actor.statuses.has(status)) || ['blinded', 'petrified', 'unconscious'].some(status => target.statuses.has(status))) return;
    if (!tokenUtils.canSee(owner, token) || !tokenUtils.canSee(token, owner)) return Logging.addMacroWarning(source, identifier, `Gaze skipped a creature that cannot see or be seen by the source. (item) ${item.uuid} (source) ${owner.uuid} (target) ${token.uuid}`);
    const activity = item.system.activities.find(activity => activity.type === 'save');
    if (!activity) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(item), 'Gaze needs a save activity.');
        return;
    }
    const fromGaze = effect => effectUtils.getOriginActivitySync(effect)?.uuid === activity.uuid;
    const averted = documentUtils.getEffectByIdentifier(target, 'gazeAverted', {multiple: true}).filter(fromGaze);
    for (const effect of averted) await documentUtils.deleteDocument(effect);
    if (actorUtils.getEffects(target).some(effect => !averted.includes(effect) && fromGaze(effect))) return;
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'gaze', configKeys);
    if (config.allowAvert && !target.statuses.has('surprised')) {
        const selection = await dialogUtils.confirm(item.name, _loc('CHRISPREMADES.Macros.Generic.Gaze.Avert', {name: owner.name}), {userId: queryUtils.firstOwner(target, true)});
        if (selection) {
            await avert(activity, token, config);
            return;
        }
    }
    await workflowUtils.syntheticActivityRoll(activity, [token]);
}
function averted({document: effect, workflow}) {
    if (!workflowUtils.isAttackType(workflow, 'attack')) return;
    const source = effectUtils.getOriginActivitySync(effect)?.actor;
    if (!source || workflow.actor?.uuid !== source.uuid) return;
    workflow.tracker.advantage.add('gaze-averted', effect.name);
}
/**
 * Rolls the item's save activity against an enemy that starts its turn within range while it and the owner can see each
 * other. With Allow Avert on, the creature can avert its eyes to skip the save until its next turn, taking disadvantage
 * on attacks against the owner.
 */
export const gaze = {
    rules: 'all',
    version: '2.2.1',
    category: 'mechanics',
    generic: true,
    documents: ['item'],
    combat: [
        {
            pass: 'nearbyTurnStart',
            macro: turnStart,
            priority: 50,
            configDistance: 'distance',
            dispositions: ['enemy'],
            canOverlap: true
        }
    ],
    genericConfig: {
        distance: {
            default: 30,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Distance',
            hint: 'CHRISPREMADES.Macros.Generic.Gaze.Distance.Hint'
        },
        allowAvert: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Gaze.AllowAvert.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Gaze.AllowAvert.Hint'
        },
        avertGrantsAdvantage: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Gaze.AvertGrantsAdvantage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Gaze.AvertGrantsAdvantage.Hint'
        }
    }
};
export const gazeEffect = {
    rules: 'all',
    version: gaze.version,
    roll: [
        {
            pass: 'targetAttackRollConfig',
            macro: averted,
            priority: 50
        }
    ]
};
const configKeys = Object.keys(gaze.genericConfig);
