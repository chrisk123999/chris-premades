import {actorUtils, dialogUtils, documentUtils, effectUtils, Logging, queryUtils} from '../../../../proxy.mjs';
async function use({document: activity, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity?.uuid !== activity.uuid) return;
    const target = workflow.targets.documents[0]?.actor ?? workflow.actor;
    const origins = actorUtils.getEffects(target, {includeItemEffects: true}).map(effect => ({effect, spell: effectUtils.getOriginActivitySync(effect)?.item})).filter(({spell}) => spell?.type === 'spell');
    const bySpell = Map.groupBy(origins, ({spell}) => spell);
    if (!bySpell.size) return Logging.addMacroWarning(source, identifier, `Cleansing Touch found no spell on the target. (activity) ${activity.uuid} (target) ${target.uuid}`, {notify: 'info'});
    const spells = [...bySpell.keys()];
    const spell = spells.length === 1 ? spells[0] : await dialogUtils.selectDocumentDialog(activity.item.name, 'CHRISPREMADES.Macros.Legacy.CleansingTouch.Select', spells, {userId: queryUtils.firstOwner(workflow.actor, true), sort: 'alphabetical'});
    if (!spell) return;
    await Promise.all(bySpell.get(spell).map(({effect}) => documentUtils.deleteDocument(effect)));
    const concentration = spell.actor && effectUtils.getConcentrationEffect(spell.actor, spell);
    if (concentration && !concentration.getDependents().length) await spell.actor.endConcentration(concentration);
}
export const cleansingTouch = {
    name: 'Cleansing Touch',
    version: '2.2.1',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
