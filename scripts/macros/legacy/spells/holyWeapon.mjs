import {effectUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../proxy.mjs';
function getHolder(item) {
    return canvas.scene?.tokens.find(token => token.actor?.items.some(weapon => weapon.effects.some(effect => effect.origin?.startsWith(item.uuid))));
}
async function use({macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'holy-weapon-dismiss') return;
    const holder = getHolder(workflow.item) ?? workflow.token?.document;
    const burst = itemUtils.getActivityByIdentifier(workflow.item, 'holy-weapon-burst');
    await effectUtils.endConcentration(workflow.actor, workflow.item);
    if (!holder) return;
    if (!burst) return Logging.addMacroWarning(source, identifier, `Holy Weapon skipped the burst because the holy-weapon-burst activity is missing. (item) ${workflow.item.uuid}`);
    const targets = tokenUtils.findNearby(holder, 30, {disposition: 'enemy'});
    if (targets.length) await workflowUtils.completeActivityUse(burst, targets, {consumeResources: false, spellSlot: false});
}
export const holyWeapon = {
    name: 'Holy Weapon',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'itemRollFinished', macro: use, priority: 50}
    ]
};
