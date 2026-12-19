import {actorUtils, automationUtils, constants, documentUtils, effectUtils, genericUtils, rollUtils} from '../../proxy.mjs';
function getReduction(document, token) {
    const suffix = document.documentName === 'Activity' ? '.Item.' + document.item.id + '.Activity.' + document.id : document.uuid;
    return documentUtils.getEffectByIdentifier(token.actor, 'reduceMaxHP', {multiple: true}).find(effect => effect.origin?.endsWith(suffix));
}
export async function applyReduction(document, token, amount, {cure, parentEffect} = {}) {
    const totalMax = token.actor.system.attributes.hp.max;
    const effect = getReduction(document, token);
    const change = value => [{key: 'system.attributes.hp.tempmax', type: 'add', value, priority: 20}];
    if (effect) {
        await documentUtils.update(effect, {'system.changes': change(Math.max(-totalMax, parseInt(effect.system.changes[0].value) - amount))});
    } else {
        const item = document.item ?? document;
        const effectData = {
            name: item.name,
            img: item.img,
            origin: document.uuid,
            system: {changes: change(-amount)},
            showIcon: 2,
            flags: {
                cat: {
                    identifier: 'reduceMaxHP'
                }
            }
        };
        if (cure) genericUtils.setProperty(effectData, 'flags.dae.specialDuration', [cure]);
        const [created] = await effectUtils.createEffects(token.actor, [effectData]) ?? [];
        const parentSource = parentEffect && item.effects.get(parentEffect);
        const parent = parentSource && actorUtils.getEffects(token.actor).find(other => other.name === parentSource.name && other.origin?.includes('.Item.' + item.id + '.'));
        if (created && parent) await documentUtils.makeDependent(parent, [created]);
    }
    if (Math.abs(token.actor.system.attributes.hp.tempmax) >= totalMax) await actorUtils.applyConditions(token.actor, ['dead'], {overlay: true});
}
async function use({document, workflow}) {
    if (!workflow.hitTargets.count) return;
    let rollDamage = 0;
    const {reduceByRoll, halfDamage, checkSaves, removeOnSave, damageTypes, shortRestCures, longRestCures, parentEffect} = automationUtils.getGenericConfigValues(document, 'chris-premades', 'reduceMaxHP', configKeys);
    const cure = (shortRestCures && 'shortRest') || (longRestCures && 'longRest');
    if (reduceByRoll.length) {
        const roll = await rollUtils.rollDice(reduceByRoll, {document});
        await roll.toMessage({
            speaker: ChatMessage.implementation.getSpeaker({token: workflow.token}),
            flavor: document.name
        });
        rollDamage = roll.total;
        if (halfDamage) rollDamage = Math.floor(rollDamage / 2);
    }
    await Promise.all(workflow.hitTargets.documents.map(async token => {
        let targetDamage = rollDamage;
        if (checkSaves && !workflow.failedSaves.has(token)) {
            const effect = removeOnSave && getReduction(document, token);
            if (effect) await documentUtils.deleteDocument(effect);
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
        await applyReduction(document, token, targetDamage, {cure, parentEffect});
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
    version: '2.2.1',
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
const configKeys = Object.keys(reduceMaxHP.genericConfig);
