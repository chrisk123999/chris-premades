import {actorUtils, automationUtils, constants, documentUtils, effectUtils, genericUtils, rollUtils} from '../../proxy.mjs';
async function use({document, workflow}) {
    if (!workflow.hitTargets.count) return;
    let rollDamage = 0;
    const reduceByRoll = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'reduceByRoll');
    const halfDamage = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'halfDamage');
    if (reduceByRoll.length) {
        const roll = await rollUtils.rollDice(reduceByRoll, {document});
        await roll.toMessage({
            speaker: ChatMessage.implementation.getSpeaker({token: workflow.token}),
            flavor: document.name
        });
        rollDamage = roll.total;
        if (halfDamage) rollDamage = Math.floor(rollDamage / 2);
    }
    const checkSaves = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'checkSaves');
    const removeOnSave = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'removeOnSave');
    const damageTypes = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'damageTypes');
    await Promise.all(workflow.hitTargets.documents.map(async token => {
        let targetDamage = rollDamage;
        const effect = documentUtils.getEffectByIdentifier(token.actor, 'reduceMaxHP', {multiple: true}).find(effect => effect.origin?.endsWith('.Item.' + document.item.id + '.Activity.' + document.id));
        if (checkSaves && !workflow.failedSaves.has(token)) {
            if (effect && removeOnSave) await documentUtils.deleteDocument(effect);
            return;
        }
        if (!reduceByRoll.length) {
            if (!workflow.damageRolls) return;
            const ditem = workflow.damageList.find(i => i.actorId === token.actor.id);
            if (!ditem) return;
            if (!damageTypes.length) {
                targetDamage = ditem.calculatedDamages.reduce((acc, i) => acc + i.value, 0);
            } else {
                targetDamage = ditem.calculatedDamages.reduce((acc, i) => acc + (damageTypes.includes(i.type) ? i.value : 0), 0);
            }
            if (halfDamage) targetDamage = Math.floor(targetDamage / 2);
        }
        targetDamage = Math.floor(targetDamage);
        if (!targetDamage) return;
        const totalMax = token.actor.system.attributes.hp.max;
        if (effect) {
            const currentReduction = parseInt(effect.system.changes[0].value);
            await documentUtils.update(effect, {
                'system.changes': [
                    {
                        key: 'system.attributes.hp.tempmax',
                        type: 'add',
                        value: Math.max(-totalMax, currentReduction - targetDamage),
                        priority: 20
                    }
                ]
            });
        } else {
            const effectData = {
                name: document.item.name,
                img: document.item.img,
                origin: document.uuid,
                system: {
                    changes: [
                        {
                            key: 'system.attributes.hp.tempmax',
                            type: 'add',
                            value: -targetDamage,
                            priority: 20
                        }
                    ]
                },
                showIcon: 2,
                flags: {
                    cat: {
                        identifier: 'reduceMaxHP'
                    }
                }
            };
            const shortRestCures = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'shortRestCures');
            const longRestCures = automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'longRestCures');
            if (shortRestCures) {
                genericUtils.setProperty(effectData, 'flags.dae.specialDuration', ['shortRest']);
            } else if (longRestCures) {
                genericUtils.setProperty(effectData, 'flags.dae.specialDuration', ['longRest']);
            }
            const [created] = await effectUtils.createEffects(token.actor, [effectData]) ?? [];
            const parentSource = document.item.effects.get(automationUtils.getGenericConfigValue(document, 'chris-premades', 'reduceMaxHP', 'parentEffect'));
            const parent = parentSource && actorUtils.getEffects(token.actor).find(other => other.name === parentSource.name && other.origin?.includes('.Item.' + document.item.id + '.'));
            if (created && parent) await documentUtils.makeDependent(parent, [created]);
        }
        if (Math.abs(token.actor.system.attributes.hp.tempmax) >= totalMax) await actorUtils.applyConditions(token.actor, ['dead'], {overlay: true});
    }));
}
/**
 * Reduces the hit point maximum of the activity's targets by the damage dealt or by a rolled formula, once at least one
 * target is hit. Repeat uses add to the existing reduction from the same activity. A target whose reduction reaches
 * its hit point maximum is marked dead. With a Parent Effect chosen, the reduction ends when the target loses the effect
 * this item applied from it.
 */
export const reduceMaxHP = {
    rules: 'all',
    version: '2.1.13',
    category: 'mechanics',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 25
        },
        {
            pass: 'castEnchantmentRollFinished',
            macro: use,
            priority: 25
        }
    ],
    genericConfig: {
        reduceByRoll: {
            default: '',
            type: 'formula',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.ReduceByRoll.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.ReduceByRoll.Hint'
        },
        halfDamage: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.HalfDamage.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.HalfDamage.Hint'
        },
        checkSaves: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.CheckSaves.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.CheckSaves.Hint'
        },
        removeOnSave: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.RemoveOnSave.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.RemoveOnSave.Hint'
        },
        shortRestCures: {
            default: false,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.ShortRestCures.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.ShortRestCures.Hint'
        },
        longRestCures: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.LongRestCures.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.LongRestCures.Hint'
        },
        parentEffect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.ParentEffect.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.ParentEffect.Hint'
        },
        damageTypes: {
            default: [],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            hint: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.DamageTypes.Hint',
            get options() {return constants.damageTypeOptions;}
        }
    }
};
