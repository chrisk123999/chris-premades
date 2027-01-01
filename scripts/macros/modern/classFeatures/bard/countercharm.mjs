import {activityUtils, actorUtils, automationUtils, constants, dialogUtils, genericUtils, Logging, queryUtils, rollUtils, tokenUtils, workflowUtils} from '../../../../proxy.mjs';
async function reroll({config, dialog, document: item, macroClass: {identifier, source}, message, roll, token}) {
    if (workflowUtils.getWorkflowProperty(config, 'countercharm')) return;
    if (!roll.options.target || roll.isSuccess) return;
    const activity = workflowUtils.getSaveSource(config)?.activity;
    if (!activity) return;
    const self = actorUtils.getFirstToken(item.actor);
    if (!self)
        return Logging.addMacroWarning(source, identifier, `Countercharm skipped for a caster without a placed token. (item) ${item.uuid}, (target) ${token.uuid}`);
    if (tokenUtils.isEnemy(self, token)) return;
    if (actorUtils.hasUsedReaction(item.parent))
        return Logging.addMacroWarning(source, identifier, `Countercharm skipped with a spent reaction. (item) ${item.uuid}, (target) ${token.uuid}`);
    const validConditions = automationUtils.getConfigValue(item, 'conditions');
    if (!activityUtils.getConditions(activity).some(c => validConditions.includes(c))) return;
    if (!await dialogUtils.confirmUseForRollTotal(item, token.actor.name, roll.total, {userId: queryUtils.firstOwner(item.parent, true)})) return;
    await workflowUtils.syntheticItemRoll(item, [token]);
    const rerollConfig = {...config, advantage: true};
    workflowUtils.setWorkflowProperty(rerollConfig, 'countercharm', true);
    genericUtils.setProperty(rerollConfig, 'midiOptions.advantage', true);
    const newRoll = (await token.actor.rollSavingThrow(rerollConfig, {...dialog, configure: false}, {...message, create: false}))?.[0];
    if (!newRoll) return;
    return rollUtils.replaceRollShowDiscarded(roll, newRoll);
}
export const countercharm = {
    name: 'Countercharm',
    version: '2.2.1',
    rules: '2024',
    save: [
        {
            pass: 'nearbyBonus',
            macro: reroll,
            priority: 400,
            configDistance: 'distance',
            canOverlap: true,
            thirdParty: true
        }
    ],
    config: {
        conditions: {
            default: ['charmed', 'frightened'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Conditions',
            get options() { return constants.statusOptions; }
        },
        distance: {
            default: 30,
            type: 'number',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.Distance'
        }
    }
};
