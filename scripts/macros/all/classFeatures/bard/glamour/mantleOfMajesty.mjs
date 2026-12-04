import {actorUtils, compendiumUtils, effectUtils, genericUtils, itemUtils, Logging, workflowUtils} from '../../../../../proxy.mjs';
async function use({document: effect, macroClass: {identifier, source}}) {
    const origin = await effectUtils.getOriginActivity(effect);
    const spell = await compendiumUtils.getSpell('command', {description: origin?.item.system.description.value, object: true});
    if (!spell) return Logging.addMacroWarning(source, identifier, `Mantle of Majesty could not find the Command spell in compendiums. (effect) ${effect.uuid}`);
    genericUtils.mergeObject(spell, {
        'flags.dnd5e.dependentOn': effect.uuid,
        name: `${origin?.item.name ?? ''}: ${spell.name}`,
        system: {'activation.type': 'special', method: 'innate'}
    });
    const macro = {source, rules: mantleOfMajesty.rules, identifier: 'mantleOfMajestyCommand'};
    if (spell.flags.cat?.macros?.roll)
        spell.flags.cat.macros.roll.push(macro);
    else
        genericUtils.setProperty(spell, 'flags.cat.macros.roll', [macro]);
    await workflowUtils.syntheticItemDataRoll(spell, effect.actor);
    spell.system.activation.type = 'bonus';
    await itemUtils.createItems(effect.actor, [spell], {favorite: true, parentEntity: effect});
}
async function command({workflow}) {
    for (const target of workflow.targets.documents) {
        if (!target.actor) continue;
        if (!actorUtils.hasStatusFromActor(target.actor, ['charmed'], workflow.actor)) continue;
        workflowUtils.grantRollModifier(workflow, 'fail', target.id, workflow.item.name);
    }
}
export const mantleOfMajesty = {
    name: 'Mantle of Majesty',
    version: '2.1.12',
    rules: 'all',
    effect: [
        {
            pass: 'created',
            macro: use,
            priority: 50
        }
    ]
};
export const mantleOfMajestyCommand = {
    version: mantleOfMajesty.version,
    rules: mantleOfMajesty.rules,
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: command,
            priority: 50
        }
    ]
};
