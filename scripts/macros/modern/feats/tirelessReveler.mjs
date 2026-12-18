import {activityUtils, actorUtils, dialogUtils, itemUtils, Logging, queryUtils, tokenUtils, workflowUtils} from '../../../proxy.mjs';
async function spent({document: item, actor, macroClass: {identifier, source}, token}) {
    if (item.actor === actor || item.actor.system.attributes.inspiration) return;
    const targetToken = actorUtils.getFirstToken(item.actor);
    if (!targetToken) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'tireless-reveler');
    if (!activity) return Logging.addMacroWarning('chris-premades', 'tireless-reveler', 'Missing the tireless-reveler activity.', {notify: 'warn'});
    if (!activityUtils.checkCosts(activity)) return Logging.addMacroWarning(source, identifier, `Tireless Reveler skipped an ally's spent inspiration with no uses left. (activity) ${activity.uuid}, (target) ${token.uuid}`);
    if (!tokenUtils.canSee(targetToken, token)) return Logging.addMacroWarning(source, identifier, `Tireless Reveler skipped a creature it could not see. (activity) ${activity.uuid}, (self) ${targetToken.uuid}, (target) ${token.uuid}`);
    if (!await dialogUtils.confirmUseItem(item, {userId: queryUtils.firstOwner(item.actor, true)})) return;
    await workflowUtils.completeActivityUse(activity, [targetToken]);
}
export const tirelessReveler = {
    name: 'Tireless Reveler',
    version: '2.2.1',
    rules: '2024',
    called: [
        {
            pass: 'nearbyHeroicInspirationSpent',
            macro: spent,
            thirdParty: true,
            priority: 50,
            configDistance: 'distance',
            dispositions: ['ally'],
            canOverlap: true
        }
    ],
    config: {
        distance: {
            default: 60,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Distance'
        }
    }
};
