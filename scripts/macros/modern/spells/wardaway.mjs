import {actorUtils, combatUtils, constants} from '../../../proxy.mjs';
import {creatureTypeModifier} from './shatter.mjs';
async function limit({actor, token, workflow}) {
    if (!token?.combatant || !combatUtils.isOwnTurn(token)) return;
    const activation = workflow.activity?.activation?.type;
    if (activation === 'action' && !actorUtils.hasUsedBonusAction(actor)) await actorUtils.setBonusActionUsed(actor);
    if (activation === 'bonus' && !MidiQOL.hasUsedAction(actor)) await MidiQOL.setActionUsed(actor);
}
export const wardaway = {
    name: 'Wardaway',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreambleComplete',
            macro: creatureTypeModifier('succeed', 'wardaway'),
            priority: 60
        }
    ],
    config: {
        creatureTypes: {
            default: ['construct', 'undead'],
            type: 'select-many',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            hint: 'CHRISPREMADES.Macros.Modern.Wardaway.CreatureTypes.Hint',
            category: 'homebrew',
            get options() { return constants.creatureTypeOptions; }
        }
    }
};
export const wardawayEffect = {
    name: 'Wardaway: Effect',
    version: wardaway.version,
    rules: wardaway.rules,
    roll: [
        {
            pass: 'actorRollFinished',
            macro: limit,
            priority: 50
        }
    ]
};
