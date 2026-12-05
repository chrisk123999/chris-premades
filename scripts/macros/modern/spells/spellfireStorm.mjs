import {actorUtils, automationUtils, genericUtils, regionUtils, rollUtils} from '../../../proxy.mjs';
import {notDesignated} from '../../generic/auraFilters.mjs';
async function created({document: region}) {
    const originItem = regionUtils.getActivity(region)?.item;
    const {radius} = regionUtils.getArea(region);
    const feet = radius / region.parent.dimensions.distancePixels;
    await regionUtils.createRegionLight(region, {bright: feet, dim: feet, color: automationUtils.getConfigValue(originItem, 'lightColor') || null});
}
async function disrupt({document: region, workflow, token}) {
    if (workflow.item.type !== 'spell' || !token?.actor) return;
    const activity = regionUtils.getActivity(region);
    const caster = activity?.actor;
    const casterToken = caster && actorUtils.getFirstToken(caster);
    if (!caster || !notDesignated({source: caster, target: token.actor, sourceToken: casterToken, targetToken: token, descriptor: {id: activity.item.system.identifier}})) return;
    const dc = regionUtils.getCastData(region)?.saveDC;
    if (!dc) return;
    const roll = await rollUtils.requestRoll(token.actor, 'save', 'con', {rollDC: dc});
    if (roll && roll.total >= dc) return;
    genericUtils.notify('CHRISPREMADES.Macros.Modern.SpellfireStorm.Dissipated', {type: 'warn', format: {spell: workflow.item.name}});
    workflow.aborted = true;
    return true;
}
export const spellfireStorm = {
    name: 'Spellfire Storm',
    version: '2.1.13',
    rules: '2024',
    region: [
        {pass: 'created', macro: created, priority: 50}
    ],
    roll: [
        {pass: 'regionPreItemRoll', macro: disrupt, priority: 50}
    ],
    config: {
        lightColor: {
            default: '#ffd27a',
            type: 'text',
            label: 'CHRISPREMADES.Macros.Modern.SpellfireStorm.LightColor.Label',
            hint: 'CHRISPREMADES.Macros.Modern.SpellfireStorm.LightColor.Hint',
            category: 'homebrew'
        }
    }
};
