import {automationUtils, constants, documentUtils, genericUtils, itemUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
async function coverBonus({document, identifier, workflow}) {
    if (workflow.targets.count !== 1) return;
    if (!itemUtils.getEquipmentState(document)) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'ignoreCover', Object.keys(ignoreCover.genericConfig));
    if (!config.cover) return;
    if (config.attack && !workflowUtils.isAttackType(workflow, config.attack)) return;
    const target = workflow.targets.tokens[0];
    if (!target) return;
    const cover = tokenUtils.checkCover(workflow.token.document, target.document, {activity: workflow.activity});
    if (!cover) return;
    if (cover === 999 && config.cover == 999) {
        workflow.tracker.attribution.NOCOVER = {...workflow.tracker.attribution.NOCOVER, [identifier]: document.name};
        genericUtils.setProperty(workflow.activity, 'midiProperties.ignoreFullCover', true);
        return;
    }
    if (cover <= config.cover) {
        const ignored = !!workflow.tracker.attribution.NOCOVER;
        workflow.tracker.attribution.NOCOVER = {...workflow.tracker.attribution.NOCOVER, [identifier]: document.name};
        if (!ignored) await workflowUtils.bonusAttack(workflow, cover);
    }
}
// Midi refuses a total cover target before the attack bonus pass, so the item is enchanted for the use.
async function fullCover({document, activity}) {
    if (!itemUtils.getEquipmentState(document)) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'ignoreCover', Object.keys(ignoreCover.genericConfig));
    if (config.cover != 999) return;
    if (config.attack && !workflowUtils.isAttackType({activity}, config.attack)) return;
    const effectData = documentUtils.getEffectData(document, {
        identifier: 'ignoreCoverFull',
        name: document.name,
        img: constants.tempConditionIcon,
        changes: [{key: 'system.activities.' + activity.id + '.midiProperties.ignoreFullCover', type: 'override', value: true, priority: 20}],
        specialDuration: ['endOfWorkflow']
    });
    await itemUtils.enchantItem(activity.actor.items.get(activity.item.id), effectData);
}
/**
 * Lets the actor's single-target attacks ignore cover up to the chosen level by adding an attack bonus equal to the
 * target's cover bonus. Ignoring total cover sets the activity's `midiProperties.ignoreFullCover` for that use. An
 * unequipped item does not apply.
 */
export const ignoreCover = {
    rules: 'all',
    version: '2.2.2',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect', 'item'],
    roll: [
        {
            pass: 'actorPreTargeting',
            macro: fullCover,
            priority: 50
        },
        {
            pass: 'actorAttackRollBonuses',
            macro: coverBonus,
            priority: 250
        }
    ],
    genericConfig: {
        attack: {
            default: '',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
            get options() { return constants.attackTypeOptions; }
        },
        cover: {
            default: 2,
            type: 'select',
            category: 'behavior',
            label: 'DND5E.Cover',
            hint: 'CHRISPREMADES.Macros.Generic.IgnoreCover.Cover.Hint',
            get options() { return constants.coverOptions; }
        }
    }
};
