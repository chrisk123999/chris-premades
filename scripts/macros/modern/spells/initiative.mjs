import {actorUtils, dataUtils, documentUtils, Logging} from '../../../proxy.mjs';
async function updateInitiatives({macroClass: {identifier, source}, workflow}) {
    const chats = [];
    const notes = [];
    const updates = [];
    const changeInitiative = [];
    const effect = documentUtils.getEffectByIdentifier(workflow.item, 'initiative')?.toObject();
    if (!effect) return Logging.addMacroWarning(source, identifier, `Initiative could not find its active effect. (activity) ${workflow.activity.uuid} (effect identifier) initiative`);
    dataUtils.setOrigin(effect, workflow.activity);
    for (const t of workflow.targets.documents) {
        if (!t.actor) return;
        // remove surprise
        const surprised = actorUtils.getStatusSources(t.actor, ['surprised']);
        if (surprised?.length) {
            notes.push(`<li>${_loc('CHRISPREMADES.Macros.Modern.Initiative.Condition', {
                condition: surprised.map(s => s.name).join(', '),
                name: t.name
            })}</li>`);
            updates.push({action: 'delete', documentName: 'ActiveEffect', parent: t.actor, ids: surprised.map(s => s.id)});
            continue;
        }
        // retroactive advantage on initiative
        if (Number.isFinite(t.combatant?.initiative)) {
            const roll = t.combatant.getInitiativeRoll();
            if (roll.options.advantageMode === 1) continue;
            const result = await roll.evaluate();
            const chatData = await result.toMessage({
                speaker: ChatMessage.implementation.getSpeaker({actor: t.combatant.actor, token: t.combatant.token, alias: t.combatant.name}),
                flavor: `[${workflow.item.name} ${_loc('DND5E.spell')}]: ${_loc('COMBAT.RollsInitiative', {name: t.combatant.name})} (${_loc('DND5E.Current')}: ${t.combatant.initiative})`,
                flags: {'core.initiativeRoll': true}
            }, {create: false});
            if (chats.length > 0) chatData.sound = '';
            chats.push(chatData);
            if (result.total <= t.combatant.initiative) continue;
            notes.push(`<li>${_loc('CHRISPREMADES.Macros.Modern.Initiative.RetroactiveAdvantage', {
                old: t.combatant.initiative,
                new: result.total,
                name: t.name
            })}</li>`);
            changeInitiative.push({_id: t.combatant.id, initiative: result.total});
            continue;
        }
        // target hasn't rolled
        updates.push({action: 'create', documentName: 'ActiveEffect', parent: t.actor, data: [effect]});
        notes.push(`<li>${_loc('CHRISPREMADES.Macros.Modern.Initiative.Advantage', {name: t.name})}</li>`);
    }
    if (changeInitiative.length) updates.push({action: 'update', documentName: 'Combatant', parent: game.combat, updates: changeInitiative, turnEvents: false});
    if (updates.length) await documentUtils.modifyBatch(updates);
    if (chats.length) await ChatMessage.implementation.create(chats);
    if (notes.length) await MidiQOL.addCardNote(workflow, `<ul>${notes.join('')}</ul>`);
}
export const initiative = {
    name: 'Initiative',
    version: '2.2.0',
    rules: '2024',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: updateInitiatives,
            priority: 50
        }
    ]
};
