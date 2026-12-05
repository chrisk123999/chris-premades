import {automationUtils, dialogUtils, documentUtils, DamageBonus, Logging} from '../../../../../proxy.mjs';
async function use({document, macroClass: {identifier, source}, workflow}) {
    const names = new Set();
    const spells = workflow.actor.itemTypes.spell.filter(spell => {
        if (spell.system.level !== 0 || names.has(spell.name)) return false;
        names.add(spell.name);
        return true;
    });
    if (!spells.length) return Logging.addMacroWarning(source, identifier, `Agonizing Blast skipped, the actor has no cantrips. (item) ${document.uuid}`);
    const max = automationUtils.getConfigValue(document, 'max');
    const selection = await dialogUtils.selectDocumentDialog(document.name, _loc('CHRISPREMADES.Macros.Modern.AgonizingBlast.Select'), spells, {max, sort: 'alphabetical', checkbox: true});
    if (!selection) return;
    const chosen = Array.isArray(selection) ? selection.map(entry => entry.document) : [selection];
    await documentUtils.setFlag(document, 'chris-premades', 'agonizingBlast.spells', chosen.map(spell => spell.name));
}
function damage({document, workflow}) {
    if (!workflow.hitTargets.count) return;
    const name = workflow.item.type === 'spell' ? workflow.item.name : workflow.item.flags['chris-premades']?.bladeCantrip?.name;
    if (!name) return;
    const spellNames = document.flags['chris-premades']?.agonizingBlast?.spells;
    if (!spellNames?.includes(name)) return;
    return new DamageBonus(document, {formula: automationUtils.getConfigValue(document, 'formula'), optional: false, allowCritical: false, type: workflow.defaultDamageType});
}
export const agonizingBlast = {
    name: 'Eldritch Invocations: Agonizing Blast',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50},
        {pass: 'actorOptionalBonusDamage', phase: 'postResult', macro: damage, priority: 100}
    ],
    config: {
        max: {
            default: 1,
            type: 'number',
            label: 'CHRISPREMADES.Config.Max',
            category: 'mechanics'
        },
        formula: {
            default: '@abilities.cha.mod',
            type: 'formula',
            label: 'CHRISPREMADES.Config.Formula',
            category: 'homebrew'
        }
    }
};
