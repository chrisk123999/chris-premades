import {automationUtils, documentUtils, genericUtils, itemUtils, regionUtils, workflowUtils} from '../../../proxy.mjs';
import {playTargetAnimations} from '../../generic/spellAnimation.mjs';
async function preTargeting({document: item, activity}) {
    if (['ignite', 'burn'].includes(activity.identifier) || item.system.quantity > 0) return;
    genericUtils.notify('CHRISPREMADES.Macros.Modern.Oil.Empty', {type: 'warn', format: {item: item.name}});
    return true;
}
async function ignite(item, workflow) {
    const scene = workflow.token?.document.parent ?? canvas.scene;
    const regions = scene ? regionUtils.getPlacedRegions(scene, item).filter(region => !region.flags['chris-premades']?.oil?.lit) : [];
    const burn = itemUtils.getActivityByIdentifier(item, 'burn');
    const douse = itemUtils.getActivityByIdentifier(item, 'douse-space');
    if (!regions.length || !burn || !douse) {
        genericUtils.notify('CHRISPREMADES.Macros.Modern.Oil.NoPool', {type: 'info'});
        return;
    }
    const rounds = automationUtils.getConfigValue(item, 'burnRounds');
    const {animation, options} = automationUtils.getResolvedAnimation(item, 'animation');
    await documentUtils.updateEmbeddedDocuments(scene, 'Region', regions.map(region => ({
        _id: region.id,
        'flags.chris-premades.oil.lit': true,
        'flags.cat.activities': [{uuid: burn.uuid, triggers: ['enter', 'turnEnd'], disposition: 'all', oncePerTurn: true}]
    })));
    for (const region of regions) animation?.macros?.play?.(workflow.token?.document, region, options);
    await Promise.all(regions.map(region => regionUtils.addRegionTimer(douse, region, rounds)));
}
async function use({document: item, workflow}) {
    if (workflow.activity.identifier === 'throw') playTargetAnimations(workflow, automationUtils.getResolvedAnimation(item, 'throwAnimation'));
    else if (workflow.activity.identifier === 'ignite') await ignite(item, workflow);
    else if (workflow.activity.identifier === 'douse-space') await documentUtils.update(item, {'system.quantity': Math.max(0, item.system.quantity - 1)});
}
async function cleanup({document: region}) {
    const item = regionUtils.getActivity(region)?.item;
    if (!item?.actor || item.system.quantity > 0) return;
    if (regionUtils.getPlacedRegions(region.parent, item).some(other => other.id !== region.id)) return;
    await documentUtils.deleteDocument(item);
}
async function ignited({document: effect, ditem, workflow, targetToken}) {
    if (!workflow.hitTargets.documents.includes(targetToken)) return;
    if (!ditem.calculatedDamages?.some(damage => damage.type === 'fire' && damage.value > 0)) return;
    const bonus = automationUtils.getOriginConfigValue(effect, 'bonus');
    await documentUtils.deleteDocument(effect);
    if (bonus) workflowUtils.modifyDamageAppliedFlat(ditem, bonus, {type: 'fire', multiplier: 'auto'});
}
export const oil = {
    name: 'Oil',
    version: '2.2.2',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreTargeting',
            macro: preTargeting,
            priority: 50
        },
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    region: [
        {
            pass: 'deleted',
            macro: cleanup,
            priority: 50
        }
    ],
    config: {
        bonus: {
            default: 5,
            type: 'number',
            label: 'CHRISPREMADES.Config.DamageBonus',
            hint: 'CHRISPREMADES.Macros.Modern.Oil.Bonus.Hint',
            category: 'homebrew'
        },
        burnRounds: {
            default: 2,
            type: 'number',
            label: 'CHRISPREMADES.Config.DurationRounds',
            hint: 'CHRISPREMADES.Macros.Modern.Oil.BurnRounds.Hint',
            category: 'homebrew'
        },
        throwAnimation: {
            default: {
                source: 'chris-premades',
                identifier: 'castBurst'
            },
            type: 'selectAnimation',
            inputs: ['sourceToken', 'targetToken', 'options'],
            label: 'CHRISPREMADES.Macros.Modern.Oil.ThrowAnimation',
            category: 'animations'
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'burningOil'
            },
            type: 'selectAnimation',
            inputs: ['sourceToken', 'region', 'options'],
            label: 'CHRISPREMADES.Macros.Modern.Oil.BurnAnimation',
            category: 'animations'
        }
    }
};
export const oilCovered = {
    name: 'Oil: Covered',
    version: oil.version,
    rules: oil.rules,
    roll: [
        {
            pass: 'targetDamageComplete',
            macro: ignited,
            priority: 50
        }
    ]
};
