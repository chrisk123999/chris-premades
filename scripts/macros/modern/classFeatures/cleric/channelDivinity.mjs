import {actorUtils, automationUtils, constants, dialogUtils, documentUtils, effectUtils, itemUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
import {applyDamageType, rememberCombat} from '../../../generic/selectDamageType.mjs';
import {'channel-divinity|class:cleric' as channelDivinityLegacy, turnUndead as turnUndeadLegacy} from '../../../legacy.mjs';
async function promptChannelDivinities({data: {workflow}}) {
    if (!workflow) return;
    const notFound = id => Logging.addMacroWarning('chris-premades', 'channel-divinity', 'Could not find an activity with identifier ' + id, {notify: 'warn'});
    const choices = [];
    const turn = itemUtils.getActivityByIdentifier(workflow.item, 'turn-undead');
    if (!turn) notFound('turn');
    else choices.push(turn);
    const target = workflow.targets.documents[0];
    if (target) {
        const disposition = workflow.token.document.disposition || 1;
        const id = target.disposition === disposition ? 'heal' : 'damage';
        const spark = itemUtils.getActivityByIdentifier(workflow.item, id);
        if (!spark) notFound(id);
        else choices.push(spark);
    }
    return choices;
}
async function applyTurnUndead({macroClass: {identifier, source}, workflow}) {
    if (!workflow.failedSaves.count) return;
    const turnedEffect = (await workflow.activity.effects[0]?.getEffect()) ?? workflow.item.effects.contents[0];
    if (!turnedEffect) return Logging.addMacroWarning(source, identifier, `Turn Undead exited early without locating its turned effect. (activity) ${workflow.activity.uuid}`);
    const casterEffect = workflow.item.effects.contents.find(e => e.id !== turnedEffect.id);
    if (!casterEffect) return Logging.addMacroWarning(source, identifier, `Turn Undead exited early without locating its caster effect. (item) ${workflow.item.uuid}`);
    const sourceData = documentUtils.getEffectData(workflow.activity, {id: casterEffect.id});
    const sourceEffect = (await effectUtils.createEffects(workflow.actor, [sourceData]))?.[0];
    if (!sourceEffect) return;
    const searUndead = actorUtils.getItemByIdentifier(workflow.actor, 'sear-undead');
    if (searUndead) await workflowUtils.syntheticItemRoll(searUndead, workflow.failedSaves.documents);
    const turnData = documentUtils.getEffectData(workflow.activity, {id: turnedEffect.id, parentEntity: sourceEffect});
    await Promise.all(workflow.failedSaves.documents.map(t => {
        if (t.actor?.system.attributes.hp.value === 0) return;
        return effectUtils.createEffects(t.actor, [turnData]);
    }));
}
async function damageType({workflow}) {
    const types = automationUtils.getConfigValue(workflow.item, 'damageTypes') ?? [];
    const selection = await dialogUtils.selectDamageType(types, workflow.item.name, 'CHRISPREMADES.Generic.SelectDamageType', rememberCombat(workflow.token?.document, workflow.item));
    await applyDamageType(workflow, selection || types[0] || 'radiant');
}
export const channelDivinity = {
    name: 'Channel Divinity',
    version: '2.1.9',
    rules: '2024',
    notes: channelDivinityLegacy.notes,
    roll: channelDivinityLegacy.roll,
    called: [
        {
            pass: 'actorChannelDivinityCleric',
            macro: promptChannelDivinities,
            priority: 200
        }
    ],
    config: {
        creatureTypes: {
            default: ['undead'],
            type: 'select-many',
            category: 'homebrew',
            label: 'CHRISPREMADES.Config.CreatureTypes',
            get options() { return constants.creatureTypeOptions; }
        },
        damageTypes: {
            default: ['necrotic', 'radiant'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            get options() { return constants.damageTypeOptions; }
        }
    },
    scales: [
        {
            itemKey: 'class:cleric',
            identifier: 'channel-divinity',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'channel-divinity',
                    type: 'number',
                    scale: {
                        2: {value: 2},
                        6: {value: 3},
                        18: {value: 4}
                    }
                },
                name: 'Channel Divinity'
            }
        },
        {
            itemKey: 'class:cleric',
            identifier: 'divine-spark',
            data: {
                type: 'ScaleValue',
                configuration: {
                    identifier: 'divine-spark',
                    type: 'dice',
                    scale: {
                        2: {number: 1, faces: 8},
                        7: {number: 2, faces: 8},
                        13: {number: 3, faces: 8},
                        18: {number: 4, faces: 8}
                    }
                },
                name: 'Divine Spark'
            }
        }
    ]
};
export const divineSparkDamage = {
    name: 'Divine Spark Damage',
    version: channelDivinity.version,
    rules: channelDivinity.rules,
    roll: [
        {
            pass: 'activityDamageRoll',
            macro: damageType,
            priority: 50
        }
    ]
};
export const turnUndead = {
    name: 'Turn Undead',
    ...divineSparkDamage,
    version: '2.1.13',
    roll: [
        turnUndeadLegacy.roll[0],
        {
            pass: 'activityRollFinished',
            macro: applyTurnUndead,
            priority: 50
        }
    ]
};
