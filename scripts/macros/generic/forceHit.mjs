import {automationUtils, combatUtils, constants, dialogUtils, documentUtils, itemUtils, queryUtils, tokenUtils, workflowUtils} from '../../proxy.mjs';
async function changeHit({document, workflow, hitData}) {
    if (hitData.isHit || !workflow.token || !itemUtils.getEquipmentState(document)) return;
    const config = automationUtils.getGenericConfigValues(document, 'chris-premades', 'forceHit', configKeys);
    if (config.attackType && !workflowUtils.isAttackType(workflow, config.attackType)) return;
    const token = workflow.token.document;
    if (config.ownTurn && !combatUtils.isOwnTurn(token)) return;
    const combatData = tokenUtils.getCombatData(token);
    const stamps = document.flags['chris-premades']?.forceHit ?? [];
    const limited = config.oncePerTurn && combatData.inCombat;
    if (limited && combatUtils.isStampedThisTurn(stamps, token.id, combatData)) return;
    const userId = queryUtils.firstOwner(workflow.actor, true);
    if (!await dialogUtils.confirm(document.name, _loc('CHRISPREMADES.Macros.Generic.ForceHit.Prompt', {target: hitData.target.name, name: document.name}), {userId})) return;
    workflowUtils.changeHit(workflow, hitData, true, {document});
    if (limited) await documentUtils.setFlag(document, 'chris-premades', 'forceHit', combatUtils.addTurnStamp(stamps, token.id, combatData));
}
/**
 * Offers to turn the owner's missed attack into a hit.
 */
export const forceHit = {
    rules: 'all',
    version: '2.2.1',
    category: 'rolls',
    generic: true,
    documents: ['activeeffect', 'item'],
    roll: [
        {
            pass: 'actorChangeHit',
            macro: changeHit,
            priority: 50
        }
    ],
    genericConfig: {
        attackType: {
            default: 'weaponAttack',
            type: 'select',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.AttackType.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Common.AttackType.Hint',
            get options() { return [{value: '', label: 'CHRISPREMADES.Config.None'}, ...constants.attackTypeOptions]; }
        },
        ownTurn: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ForceHit.OwnTurn.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ForceHit.OwnTurn.Hint'
        },
        oncePerTurn: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ForceHit.OncePerTurn.Label',
            hint: 'CHRISPREMADES.Macros.Generic.ForceHit.OncePerTurn.Hint'
        }
    }
};
const configKeys = Object.keys(forceHit.genericConfig);
