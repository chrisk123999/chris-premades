import {cpr} from '../../module.mjs';
import {actorUtils, automationUtils, compendiumUtils, documentUtils, Logging} from '../../proxy.mjs';
import {startHoldingBreath} from '../all/actions/holdBreath.mjs';
import {getBreathing} from './breathing.mjs';
async function getHoldBreathItem(actor) {
    const item = actorUtils.getItemByIdentifier(actor, 'hold-breath');
    if (item) return item;
    const rules = game.settings.get('dnd5e', 'rulesVersion') === 'legacy' ? 'legacy' : 'modern';
    return await compendiumUtils.getDocumentByIdentifier(cpr.packs[rules].misc, 'hold-breath');
}
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    const effectId = automationUtils.getGenericConfigValue(activity, 'chris-premades', 'suffocate', 'effect');
    const sourceEffect = activity.item.effects.get(effectId);
    if (!sourceEffect) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'Configured suffocation effect not found.');
        return;
    }
    for (const token of workflow.targets.documents) {
        if (!token.actor || getBreathing(token.actor) === 'none') continue;
        const parentEntity = actorUtils.getEffects(token.actor).find(effect => effect.origin === sourceEffect.uuid || (effect.origin === activity.uuid && effect.name === sourceEffect.name));
        if (!parentEntity) continue;
        const item = await getHoldBreathItem(token.actor);
        if (item) await startHoldingBreath(token.actor, item, {parentEntity});
        else Logging.addMacroWarning(source, identifier, `Suffocate skipped: Hold Breath action not found. (activity) ${activity.uuid} (target) ${token.uuid}`, {notify: 'warn'});
    }
}
/**
 * Starts Holding Breath on each target that has the chosen effect from this item after the activity rolls. Suffocation
 * ends with the chosen effect.
 */
export const suffocate = {
    rules: 'all',
    version: '2.1.13',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 60
        }
    ],
    genericConfig: {
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CAT.Config.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.Suffocate.Effect.Hint'
        }
    }
};
