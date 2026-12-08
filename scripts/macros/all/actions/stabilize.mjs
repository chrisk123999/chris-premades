import {automationUtils, documentUtils, effectUtils, Logging, rollUtils} from '../../../proxy.mjs';
function getStanchDC(actor) {
    const dcs = actor.effects.filter(effect => effect.active).flatMap(effect => {
        const raw = effect.flags['midi-qol']?.stanch ?? effect.system.changes?.find(change => change.key === 'flags.midi-qol.stanch')?.value;
        if (raw === undefined || raw === null || raw === '' || raw === false) return [];
        let fields = raw;
        if (typeof raw !== 'object') fields = /^\s*\d+\s*$/.test(String(raw)) ? {dc: raw} : Object.fromEntries(String(raw).split(',').map(part => part.split('=').map(text => text.trim())));
        if ((fields.skill || 'med') !== 'med') return [];
        return [Number(fields.dc) || 10];
    });
    return dcs.length ? Math.min(...dcs) : undefined;
}
async function use({document: item, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'stabilize') return;
    const token = workflow.targets.documents[0];
    const actor = token?.actor;
    if (!actor || actor.statuses.has('dead')) return Logging.addMacroWarning(source, identifier, `Stabilize skipped with no living target. (activity) ${workflow.activity.uuid} (target) ${token?.uuid}`);
    if (actor.system.attributes.hp.value > 0) {
        const dc = getStanchDC(actor);
        if (dc === undefined) return;
        if (!game.user.targets.has(token.object)) canvas.tokens.setTargets([token.id]);
        await workflow.actor.rollSkill({skill: 'med', target: dc});
        return;
    }
    if (actor.statuses.has('stable')) return;
    if (automationUtils.getConfigValue(item, 'check') !== false) {
        const [roll] = await workflow.actor.rollSkill({skill: 'med', target: 10}) ?? [];
        if (!roll || roll.total < 10) return;
    }
    await stabilizeActor(actor, item, workflow.actor);
}
export async function stabilizeActor(actor, item, roller) {
    await documentUtils.update(actor, {'system.attributes.death.success': 0, 'system.attributes.death.failure': 0});
    const {roll} = await rollUtils.rollDice('1d4', {document: roller, message: true, flavor: _loc('CHRISPREMADES.Macros.All.Stabilize.WakeUp'), mode: 'blind'});
    const status = CONFIG.statusEffects.find(entry => entry.id === 'stable');
    await effectUtils.createEffects(actor, [{
        _id: status?._id,
        name: _loc(status?.name ?? 'EFFECT.DND5E.StatusStable'),
        img: 'systems/dnd5e/icons/svg/statuses/stable.svg',
        origin: item.uuid,
        statuses: ['stable', ...(status?.statuses ?? [])],
        duration: {value: roll.total * 3600, units: 'seconds'},
        flags: {
            dae: {specialDuration: ['isHealed', 'isDamaged']},
            cat: {identifier: 'stabilized', macros: {effect: [{source: 'chris-premades', rules: 'all', identifier: 'stabilized'}], roll: [{source: 'chris-premades', rules: 'all', identifier: 'stabilized'}]}}
        }
    }], {effectOptions: {keepId: true}});
}
async function damaged({document: effect, ditem}) {
    if (ditem.totalDamage > 0) await documentUtils.deleteDocument(effect);
}
async function wake({document: effect}) {
    const actor = effectUtils.getActor(effect);
    if (!actor || actor.system.attributes.hp.value > 0 || actor.statuses.has('dead') || effect.duration.remaining > 0) return;
    await documentUtils.update(actor, {'system.attributes.hp.value': 1});
}
export const stabilize = {
    name: 'Stabilize',
    version: '2.1.13',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    config: {
        check: {
            default: true,
            type: 'checkbox',
            label: 'CHRISPREMADES.Macros.All.Stabilize.Check',
            category: 'mechanics'
        }
    }
};
export const stabilized = {
    name: 'Stabilize: Stable',
    version: stabilize.version,
    rules: stabilize.rules,
    roll: [
        {
            pass: 'targetDamageComplete',
            macro: damaged,
            priority: 50
        }
    ],
    effect: [
        {
            pass: 'deleted',
            macro: wake,
            priority: 50
        }
    ]
};
