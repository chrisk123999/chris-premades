import {actorUtils, automationUtils, documentUtils, effectUtils, Logging, workflowUtils} from '../../proxy.mjs';
async function turnStart({document: item, token}) {
    const actor = item.actor;
    const hp = actor?.system.attributes.hp;
    if (!hp) return;
    const config = automationUtils.getGenericConfigValues(item, 'chris-premades', 'berserk', configKeys);
    const effect = documentUtils.getEffectByIdentifier(actor, 'berserk');
    if (effect) {
        const calmed = config.bloodied ? !actorUtils.isBloodied(actor) : hp.value >= hp.effectiveMax;
        if (!hp.value || calmed) await documentUtils.deleteDocument(effect);
        return;
    }
    if (!hp.value || (config.bloodied ? !actorUtils.isBloodied(actor) : hp.value > config.hpThreshold)) return;
    const activity = item.system.activities.find(activity => activity.roll?.formula);
    const sourceEffect = item.effects.find(effect => !effect.transfer);
    if (!activity || !sourceEffect) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(item), 'Berserk needs an activity with a roll formula and a non-transfer effect.');
        return;
    }
    const workflow = await workflowUtils.completeActivityUse(activity, token ? [token] : []);
    if (!(workflow?.utilityRolls?.[0]?.total >= config.diceThreshold)) return;
    await effectUtils.createEffects(actor, [documentUtils.getEffectData(item, {id: sourceEffect.id})]);
}
async function calm({document: item, workflow}) {
    const calmActivity = automationUtils.getGenericConfigValue(item, 'chris-premades', 'berserk', 'calmActivity');
    if (!calmActivity || workflow.activity?.id !== calmActivity) return;
    if (!workflow.targets.documents.some(token => !workflow.failedSaves.has(token))) return;
    const effect = documentUtils.getEffectByIdentifier(item.actor, 'berserk');
    if (effect) await documentUtils.deleteDocument(effect);
}
/**
 * At the start of its owner's turn, rolls the item's activity while the owner is at or below the hit point threshold or
 * Bloodied. A total at or above the dice threshold applies the item's effect until the owner calms down or a Calm
 * Activity check passes.
 */
export const berserk = {
    rules: 'all',
    version: '2.1.12',
    category: 'mechanics',
    generic: true,
    documents: ['item'],
    combat: [
        {
            pass: 'actorTurnStart',
            macro: turnStart,
            priority: 50
        }
    ],
    roll: [
        {
            pass: 'itemRollFinished',
            macro: calm,
            priority: 50
        }
    ],
    genericConfig: {
        hpThreshold: {
            default: 40,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Berserk.HpThreshold.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Berserk.HpThreshold.Hint'
        },
        bloodied: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Berserk.Bloodied.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Berserk.Bloodied.Hint'
        },
        diceThreshold: {
            default: 6,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Berserk.DiceThreshold.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Berserk.DiceThreshold.Hint'
        },
        calmActivity: {
            default: '',
            type: 'selectActivity',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Berserk.CalmActivity.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Berserk.CalmActivity.Hint'
        }
    }
};
const configKeys = Object.keys(berserk.genericConfig);
