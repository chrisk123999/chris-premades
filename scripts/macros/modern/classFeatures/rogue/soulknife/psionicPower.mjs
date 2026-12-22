import {documentUtils, effectUtils, Logging} from '../../../../../proxy.mjs';
async function whispersCost({activity, config}) {
    if (activity.identifier !== 'psychic-whispers') return;
    config.consume ??= {};
    config.consume.resources = activity.uses.value ? [0] : [1];
}
async function psychicWhispers({macroClass: {identifier, source}, workflow}) {
    const sourceEffect = workflow.item.effects.contents?.[0];
    if (!sourceEffect) return Logging.addMacroWarning(source, identifier, `Psionic Power: Psychic Whispers exited early without locating its effect. (item) ${workflow.item.uuid}`);
    const effectData = documentUtils.getEffectData(workflow.item, {id: sourceEffect.id, duration: {value: workflow.utilityRolls[0].total, units: 'hours'}});
    const targets = new MidiQOL.TokenDocumentSet(workflow.targets);
    targets.add(workflow.token);
    await Promise.all(targets.documents.filter(token => token.actor).map(token => effectUtils.createEffects(token.actor, [effectData])));
}
export const psionicPower = {
    name: 'Psionic Power',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'activityPreTargeting',
            macro: whispersCost,
            priority: 50
        },
        {
            pass: 'activityRollFinished',
            macro: psychicWhispers,
            priority: 50
        }
    ],
    scales: [
        {
            identifier: 'energy-die',
            itemKey: 'subclass:soulknife',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'energy-die',
                    type: 'dice',
                    scale: {
                        3: {
                            number: 4,
                            faces: 6,
                            modifiers: []
                        },
                        5: {
                            number: 6,
                            faces: 8,
                            modifiers: []
                        },
                        9: {
                            number: 8,
                            faces: 8,
                            modifiers: []
                        },
                        11: {
                            number: 8,
                            faces: 10,
                            modifiers: []
                        },
                        13: {
                            number: 10,
                            faces: 10,
                            modifiers: []
                        },
                        17: {
                            number: 12,
                            faces: 12,
                            modifiers: []
                        }
                    }
                },
                name: 'Energy Die'
            }
        }
    ]
};
