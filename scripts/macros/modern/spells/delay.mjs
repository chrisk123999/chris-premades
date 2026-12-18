import {dataUtils, dialogUtils, documentUtils, effectUtils, Logging, workflowUtils} from '../../../proxy.mjs';
async function checkCombatants({macroClass: {identifier, source}, workflow}) {
    const targets = workflow.targets.documents.filter(t => t.combatant);
    await  workflowUtils.updateTargets(workflow, targets);
    if (targets.length) return;
    Logging.addMacroWarning(source, identifier, _loc('CHRISPREMADES.Macros.Modern.Delay.Warn'), {notify: true});
    return true;
}
async function applyEffect({macroClass: {identifier, source}, workflow}) {
    if (!workflow.failedSaves.count) return;
    const effect = documentUtils.getEffectByIdentifier(workflow.item, 'delay');
    if (!effect) return Logging.addMacroWarning(source, identifier, `Delay could not locate its active effect. (activity) ${workflow.activity.uuid} (effect identifier) delay`);
    const data = documentUtils.getEffectData(workflow.activity, effect.id);
    dataUtils.setOrigin(data, workflow.activity);
    const hide = game.settings.get('cat', 'hideNames');
    await Promise.all(workflow.failedSaves.documents.map(async (t, value) => {
        if (!t.actor || !t.combatant) return;
        const last = t.combatant.combat.turns.at(-1).initiative - 1;
        if (t.combatant.turnNumber > t.combatant.combat.turn) {// hasn't had a turn this round
            const name = dialogUtils.getTokenName(t, {counter: {value}, hide});
            await MidiQOL.addCardNote(workflow, _loc('CHRISPREMADES.Macros.Modern.Delay.Note', {name, old: t.combatant.initiative, new: last}));
            return documentUtils.update(t.combatant, {initiative: last});
        }
        // otherwise move initiative at the top of the round to avoid granting another turn
        return effectUtils.createEffects(t.actor, [data]);
    }));
}
async function updateInitiativeFromEffect({combat, document: effect, macroClass: {identifier, source}, turn}) {
    if (turn !== combat.turns.length - 1) return;
    const self = combat.turns.find(c => c.actor?.uuid === effect.actor.uuid);
    if (!self) return Logging.addMacroWarning(source, identifier, `Delay could not find a combatant for an affected target. (effect) ${effect.uuid}`);
    await documentUtils.updateEmbeddedDocuments(
        combat,
        'Combatant',
        [{_id: self.id, initiative: combat.turns.at(-1).initiative - 1}],
        {combatTurn: 0, turnEvents: false}
    );
    await documentUtils.deleteDocument(effect);
}
export const delay = {
    name: 'Delay',
    version: '2.2.1',
    rules: '2024',
    roll: [
        {
            pass: 'activityTargeting',
            macro: checkCombatants,
            priority: 500
        },
        {
            pass: 'activityRollFinished',
            macro: applyEffect,
            priority: 50
        }
    ]
};
export const delayEffect = {
    rules: delay.rules,
    version: delay.version,
    combat: [
        {
            pass: 'sceneTurnEnd',
            macro: updateInitiativeFromEffect,
            priority: 200,
            canOverlap: true
        }
    ]
};
