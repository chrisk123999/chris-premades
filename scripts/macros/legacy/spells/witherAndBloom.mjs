import {activityUtils, actorUtils, automationUtils, dialogUtils, itemUtils, Logging, queryUtils, rollUtils, workflowUtils} from '../../../proxy.mjs';
import {playAreaAnimation} from '../../generic/spellAnimation.mjs';
function damage({workflow, targetToken, ditem}) {
    if (!workflow.token || workflow.activity.identifier === 'bloom') return;
    if (targetToken.disposition !== workflow.token.document.disposition) return;
    workflowUtils.negateDamageItemDamage(ditem);
}
async function late({document, workflow}) {
    if (!workflow.token || workflow.activity.identifier === 'bloom') return;
    const {animation, options} = automationUtils.getResolvedAnimation(document, 'animation');
    playAreaAnimation(workflow, {animation, options});
    const inArea = workflow.template ? Array.from(workflow.template.tokens) : workflow.targets.documents;
    const allies = inArea.filter(token => token.disposition === workflow.token.document.disposition && token.actor?.type === 'character');
    if (!allies.length) return Logging.addMacroWarning('chris-premades', 'wither-and-bloom', 'No allied character in the area to heal.');
    let target = allies[0];
    if (allies.length > 1) {
        const selection = await dialogUtils.selectTargetDialog(document.name, _loc('CHRISPREMADES.Macros.Legacy.WitherAndBloom.SelectTarget'), allies, {skipDeadAndUnconscious: false});
        if (!selection?.result) return Logging.addMacroWarning('chris-premades', 'wither-and-bloom', 'No creature chosen to heal.');
        target = selection.result;
    }
    const activity = itemUtils.getActivityByIdentifier(document, 'bloom');
    if (!activity) return Logging.addMacroWarning('chris-premades', 'wither-and-bloom', 'Bloom activity missing from item.', {notify: 'warn'});
    const userId = queryUtils.firstOwner(target, true);
    const selections = await dialogUtils.selectHitDie(target.actor, document.name, _loc('CHRISPREMADES.Macros.Legacy.WitherAndBloom.SelectHitDie'), {max: workflowUtils.getCastLevel(workflow) + automationUtils.getConfigValue(document, 'hitDiceOffset'), userId});
    const {count, formula} = await actorUtils.spendHitDice(target.actor, selections, {roll: false});
    if (!count) return Logging.addMacroWarning('chris-premades', 'wither-and-bloom', 'No Hit Dice spent.');
    if (animation?.macros?.heal) animation.macros.heal(target);
    const {roll} = await rollUtils.rollDice(formula, {document: target.actor, message: true, flavor: document.name, speaker: ChatMessage.getSpeaker({token: target})});
    const activityData = activityUtils.getDamageModifiedActivityData(activity, roll.total + ' + @mod');
    await workflowUtils.syntheticActivityDataRoll(activityData, document, [target], {spellSlot: false, consumeResources: false});
}
export const witherAndBloom = {
    name: 'Wither and Bloom',
    version: '2.2.0',
    rules: '2014',
    roll: [
        {
            pass: 'itemDamageComplete',
            macro: damage,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: late,
            priority: 50
        }
    ],
    config: {
        hitDiceOffset: {
            default: -1,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Legacy.WitherAndBloom.HitDiceOffset.Label',
            hint: 'CHRISPREMADES.Macros.Legacy.WitherAndBloom.HitDiceOffset.Hint',
            category: 'homebrew'
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'witherAndBloom'
            },
            type: 'selectAnimation',
            inputs: ['sourceToken', 'region', 'options'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'animations'
        }
    }
};
