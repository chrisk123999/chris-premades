import {actorUtils, combatUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
import {getMap} from './adventurersAtlas.mjs';
async function portalJump({workflow}) {
    const identifier = workflow.activity.identifier;
    if (!['portal-jump', 'portal-jump-map-holder'].includes(identifier)) return;
    const token = workflow.token?.document;
    if (!token) return Logging.addMacroWarning('chris-premades', 'mapping-magic', `Mapping Magic exited early, the actor has no placed token. (activity) ${workflow.activity.uuid}`);
    const speed = actorUtils.getSpeed(workflow.actor, 'max');
    const warn = message => {
        Logging.addMacroWarning('chris-premades', 'mapping-magic', message, {notify: 'warn'});
        return true;
    };
    if (!speed) return warn('CHRISPREMADES.Macros.Modern.MappingMagic.NoSpeed');
    if (!combatUtils.isOwnTurn(token)) return warn('CHRISPREMADES.Macros.Modern.MappingMagic.NotTurn');
    if (token.inCombat && tokenUtils.movementSpent(token, true) < Math.floor(speed / 2)) return warn('CHRISPREMADES.Macros.Modern.MappingMagic.NoMovement');
    if (identifier !== 'portal-jump-map-holder') return;
    const atlas = actorUtils.getItemByIdentifier(workflow.actor, 'adventurers-atlas');
    const invalid = workflow.targets.documents.filter(target => target.id === workflow.token.id || !getMap(target.actor, atlas));
    if (invalid.length) await workflowUtils.removeTargets(workflow, invalid);
    if (!workflow.targets.count) return warn('CHRISPREMADES.Macros.Modern.MappingMagic.NoHolder');
}
export const mappingMagic = {
    name: 'Mapping Magic',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemPreItemRoll',
            macro: portalJump,
            priority: 50
        }
    ]
};
