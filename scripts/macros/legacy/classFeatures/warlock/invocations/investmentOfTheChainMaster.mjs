import {cpr} from '../../../../../module.mjs';
import {actorUtils, automationUtils, compendiumUtils, dialogUtils, genericUtils, itemUtils, Logging, queryUtils, summonUtils, workflowUtils} from '../../../../../proxy.mjs';
async function familiar({document, summon, updates}) {
    const sourceIdentifier = summon.sourceDocument?.identifier;
    if (!['find-familiar', 'flock-of-familiars'].includes(sourceIdentifier)) return;
    const movement = await dialogUtils.buttonDialog(document.name, _loc('CHRISPREMADES.Macros.Legacy.InvestmentOfTheChainMaster.Movement'), [
        [CONFIG.DND5E.movementTypes.fly.label, 'fly'],
        [CONFIG.DND5E.movementTypes.swim.label, 'swim']
    ]);
    if (movement) genericUtils.setProperty(updates, 'system.attributes.movement.speeds.' + movement, automationUtils.getConfigValue(document, 'speed'));
    const saveDC = itemUtils.getSaveDC(summon.sourceDocument);
    const sourceActor = await summon.getSourceActor();
    updates.items ??= sourceActor.items.map(item => item.toObject());
    updates.items.forEach(itemData => {
        if (itemData.type === 'weapon' && !itemData.system.properties.includes('mgc')) itemData.system.properties.push('mgc');
        Object.values(itemData.system.activities ?? {}).forEach(activityData => {
            if (activityData.type === 'save') genericUtils.setProperty(activityData, 'save.dc', {calculation: '', formula: String(saveDC), value: saveDC});
        });
    });
    const resistance = await compendiumUtils.getDocumentByIdentifier(cpr.packs.misc.automationItems, 'investment-of-the-chain-master-resistance', {object: true});
    delete resistance._id;
    updates.items.push(resistance);
    if (sourceIdentifier === 'flock-of-familiars' && summonUtils.getSummonsByIdentifier('find-familiar', {actor: summon.owner}).length) return;
    await itemUtils.unhideActivities(document, [sourceIdentifier + '-command']);
}
async function hit({document, macroClass: {identifier, source}, workflow, sourceToken}) {
    if (!sourceToken || !workflow.hitTargets.has(sourceToken)) return;
    const sourceActor = summonUtils.getSummonData(sourceToken.actor)?.owner;
    if (!sourceActor) return;
    if (actorUtils.hasUsedReaction(sourceActor)) return Logging.addMacroWarning(source, identifier, `Investment of the Chain Master skipped because the owner's reaction is spent. (item) ${document.uuid}, (familiar) ${sourceToken.uuid}, (owner) ${sourceActor.uuid}`);
    const selection = await dialogUtils.confirmUseItem(document, {userId: queryUtils.firstOwner(sourceActor, true)});
    if (!selection) return;
    await actorUtils.setReactionUsed(sourceActor);
    await workflowUtils.completeItemUse(document, [sourceToken]);
}
export const investmentOfTheChainMaster = {
    name: 'Eldritch Invocations: Investment of the Chain Master',
    version: '2.0.0',
    rules: '2014',
    summon: [
        {pass: 'actorPreCreate', macro: familiar, priority: 50}
    ],
    config: {
        speed: {
            default: 40,
            type: 'number',
            label: 'CHRISPREMADES.Macros.Legacy.InvestmentOfTheChainMaster.Speed',
            category: 'homebrew'
        }
    }
};
export const investmentOfTheChainMasterResistance = {
    name: 'Investment of the Chain Master: Familiar Resistance',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {pass: 'targetDamageRollComplete', macro: hit, priority: 50}
    ]
};
