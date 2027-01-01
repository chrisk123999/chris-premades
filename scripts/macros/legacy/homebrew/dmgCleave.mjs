import {cpr} from '../../../module.mjs';
import {compendiumUtils, dialogUtils, rollUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
const multiplier = entry => entry.active?.multiplier ?? 1;
function leftoverDamage(details, hp) {
    let pool = hp;
    const total = {};
    for (const entry of [...details].sort((a, b) => multiplier(b) - multiplier(a))) {
        if (multiplier(entry) === 0) continue;
        total[entry.type] ??= 0;
        if (entry.value <= pool) {
            pool -= entry.value;
            continue;
        }
        if (pool <= 0) {
            total[entry.type] += entry.damage;
            continue;
        }
        total[entry.type] += Math.floor(entry.damage - (pool / multiplier(entry)));
        pool = 0;
    }
    return total;
}
async function rollFinished(workflow) {
    const mode = game.settings.get('chris-premades', 'dmgCleave');
    if (mode === 'off' || workflowUtils.getWorkflowProperty(workflow, 'dmgCleave') || !workflow.token || workflow.hitTargets.count !== 1 || !workflowUtils.isAttackType(workflow, 'meleeWeaponAttack')) return;
    const [entry] = workflow.damageList ?? [];
    const target = workflow.hitTargets.documents[0];
    if (!entry || entry.newHP !== 0 || !(entry.oldHP > 0) || !target.actor || !target.object) return;
    if (mode === 'full' && entry.oldHP !== target.actor.system.attributes.hp.max) return;
    const damage = leftoverDamage(entry.calculatedDamages ?? [], entry.oldHP);
    if (!Object.values(damage).some(value => value > 0)) return;
    const range = workflowUtils.getRange(workflow) || 5;
    const nearby = tokenUtils.findNearby(target, 5, {disposition: 'ally'}).filter(token => token.actor && tokenUtils.isWithinDistance(workflow.token.document, token, range));
    if (!nearby.length) return;
    const selection = await dialogUtils.selectTargetDialog(_loc('CHRISPREMADES.Settings.DmgCleave.Name'), _loc('CHRISPREMADES.Macros.Legacy.DmgCleave.Use'), nearby, {skipDeadAndUnconscious: false, buttons: 'yesNo'});
    const next = selection?.result;
    if (!next) return;
    const itemData = await compendiumUtils.getDocumentByIdentifier(cpr.packs.legacy.misc, 'dmg-cleave', {object: true});
    Object.values(itemData.system.activities)[0].range.value = String(range);
    if (workflow.item.system.properties.has('mgc')) itemData.system.properties.push('mgc');
    const options = {};
    workflowUtils.setWorkflowProperty(options, 'dmgCleave', {attack: workflow.attackRoll.toJSON(), damage});
    await workflowUtils.syntheticItemDataRoll(itemData, workflow.actor, [next], {options});
}
async function attack({workflow}) {
    const data = workflowUtils.getWorkflowProperty(workflow, 'dmgCleave');
    if (data) await workflowUtils.setAttackRoll(workflow, CONFIG.Dice.D20Roll.fromData(data.attack));
}
async function damage({workflow}) {
    const data = workflowUtils.getWorkflowProperty(workflow, 'dmgCleave');
    if (!data) return;
    const rolls = await Promise.all(Object.entries(data.damage).filter(([, value]) => value > 0).map(([type, value]) => rollUtils.damageRoll(String(value), workflow.activity, {type})));
    await workflow.setDamageRolls(rolls);
}
export const dmgCleave = {
    name: 'DMG Cleave',
    version: '2.2.2',
    rules: '2014',
    roll: [
        {
            pass: 'itemAttackRoll',
            macro: attack,
            priority: 50
        },
        {
            pass: 'itemDamageRoll',
            macro: damage,
            priority: 50
        }
    ]
};
export const dmgCleaveHooks = {rollFinished};
