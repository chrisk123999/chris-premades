import {actorUtils, Logging} from '../../../../../proxy.mjs';
import {arcaneWardHelper} from './arcaneWard.mjs';
async function sceneDamage({document, ditem, macroClass: {identifier, source}, targetToken}) {
    const wardHolder = document.actor;
    if (targetToken.actor === wardHolder || !ditem.isHit) return;
    const token = actorUtils.getFirstToken(wardHolder);
    if (!token || targetToken.disposition !== token.disposition) return;
    if (actorUtils.hasUsedReaction(wardHolder)) return Logging.addMacroWarning(source, identifier, `Projected Ward skipped because the reaction is spent. (item) ${document.uuid}, (target) ${targetToken.uuid}`);
    const item = actorUtils.getItemByIdentifier(wardHolder, 'arcane-ward');
    if (!item) return Logging.addMacroWarning(source, identifier, `Projected Ward skipped because no Arcane Ward feature was found. (item) ${document.uuid}, (actor) ${wardHolder.uuid}`);
    await arcaneWardHelper({document: item, ditem, projectedWard: document, token, targetToken});
}
export const projectedWard = {
    name: 'Projected Ward',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'sceneDamageComplete',
            macro: sceneDamage,
            thirdParty: true,
            priority: 50
        }
    ],
    config: {
        range: {
            default: 30,
            type: 'number',
            label: 'CHRISPREMADES.Config.Range',
            category: 'homebrew'
        }
    }
};
