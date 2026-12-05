import {actorUtils, automationUtils, constants, DamageBonus, dialogUtils, itemUtils, Logging, tokenUtils, workflowUtils} from '../../../../../proxy.mjs';
async function turnStart({document: item, macroClass: {identifier, source}, round}) {
    if (round !== 1) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'dread-ambusher-ambush');
    if (!activity) return Logging.addMacroWarning(source, identifier, `Dread Ambusher exited early without locating its activity. (item) ${item.uuid} (identifier) dread-ambusher-ambush`);
    await workflowUtils.completeActivityUse(activity, []);
}
async function damage({document: item, macroClass, workflow, token}) {
    if (!item.system.uses.value) return;
    if (workflow.hitTargets.count !== 1) return;
    if (!workflowUtils.isAttackType(workflow, 'weaponAttack')) return;
    const activity = itemUtils.getActivityByIdentifier(item, 'dread-ambusher-strike');
    if (!activity?.uses.value) return Logging.addMacroWarning(macroClass.source, macroClass.identifier, `Dread Ambusher skipped without strike activity uses. (item) ${item.uuid} (activity) ${activity?.uuid}`);
    const source = actorUtils.getItemByIdentifier(workflow.actor, 'stalkers-flurry') ?? item;
    const bonus = new DamageBonus(item, {formula: automationUtils.getConfigValue(source, 'formula'), maxTargets: 1, type: automationUtils.getConfigValue(source, 'damageType')})
        .withOnUse(async () => {
            await workflowUtils.completeActivityUse(activity, [], {fast: true});
            workflowUtils.setWorkflowProperty(workflow, 'dreadAmbusher.used', true);
        });
    bonus.targets = [workflow.hitTargets.documents[0]];
    return bonus;
}
async function late({workflow}) {
    if (!workflowUtils.getWorkflowProperty(workflow, 'dreadAmbusher.used')) return;
    const stalkersFlurry = actorUtils.getItemByIdentifier(workflow.actor, 'stalkers-flurry');
    if (!stalkersFlurry) return;
    const selection = await dialogUtils.selectDialog(stalkersFlurry.name, _loc('CHRISPREMADES.Macros.Modern.StalkersFlurry.Use', {item: stalkersFlurry.name}), {
        label: 'CHRISPREMADES.Macros.Modern.StalkersFlurry.Select',
        name: 'stalkersFlurryOption',
        options: {
            options: [
                {value: 'suddenStrike', label: _loc('CHRISPREMADES.Macros.Modern.StalkersFlurry.SuddenStrike')},
                {value: 'massFear', label: _loc('CHRISPREMADES.Macros.Modern.StalkersFlurry.MassFear')}
            ]
        }
    });
    if (selection === 'suddenStrike') await suddenStrike(workflow, stalkersFlurry);
    else if (selection === 'massFear') await massFear(workflow, stalkersFlurry);
}
async function suddenStrike(workflow, stalkersFlurry) {
    const targetToken = workflow.hitTargets.tokens[0]?.document;
    if (!targetToken) return;
    const nearTarget = tokenUtils.findNearby(targetToken, automationUtils.getConfigValue(stalkersFlurry, 'suddenStrikeRange'), {disposition: 'ally'});
    const candidates = tokenUtils.findNearby(workflow.token.document, workflowUtils.getRange(workflow), {disposition: 'enemy'})
        .filter(candidate => candidate !== targetToken && nearTarget.includes(candidate));
    if (!candidates.length) return Logging.addMacroWarning('chris-premades', 'dread-ambusher', 'CHRISPREMADES.Macros.Modern.StalkersFlurry.NoTargets', {notify: 'info'});
    const selection = await dialogUtils.selectTargetDialog(_loc('CHRISPREMADES.Macros.Modern.StalkersFlurry.SuddenStrike'), _loc('DND5E.Target'), candidates, {buttons: 'yesNo'});
    if (!selection?.result) return;
    await workflowUtils.completeItemUse(workflow.item, [selection.result]);
}
async function massFear(workflow, stalkersFlurry) {
    const activity = itemUtils.getActivityByIdentifier(stalkersFlurry, 'stalkers-flurry-mass-fear');
    if (!activity) return Logging.addMacroWarning('chris-premades', 'dread-ambusher', `Stalker's Flurry: Mass Fear exited early without locating its activity. (item) ${stalkersFlurry.uuid} (identifier) stalkers-flurry-mass-fear`);
    const range = automationUtils.getConfigValue(stalkersFlurry, 'range');
    const includeSelf = automationUtils.getConfigValue(stalkersFlurry, 'includeSelf');
    const targetToken = workflow.hitTargets.tokens[0]?.document;
    if (!targetToken) return;
    const targets = tokenUtils.findNearby(targetToken, range, {includeToken: true})
        .filter(target => includeSelf || target.actor !== workflow.actor);
    if (!targets.length) return Logging.addMacroWarning('chris-premades', 'dread-ambusher', 'CHRISPREMADES.Macros.Modern.StalkersFlurry.NoTargets', {notify: 'info'});
    await workflowUtils.completeActivityUse(activity, targets);
}
export const dreadAmbusher = {
    name: 'Dread Ambusher',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'actorOptionalBonusDamage',
            macro: damage,
            priority: 250
        },
        {
            pass: 'actorRollFinished',
            macro: late,
            priority: 50
        }
    ],
    combat: [
        {
            pass: 'actorTurnStart',
            macro: turnStart,
            priority: 50
        }
    ],
    config: {
        formula: {
            default: '2d6',
            type: 'formula',
            label: 'CHRISPREMADES.Config.Formula',
            category: 'homebrew'
        },
        damageType: {
            default: 'psychic',
            type: 'select',
            get options() {
                return constants.damageTypeOptions;
            },
            label: 'CHRISPREMADES.Config.DamageType',
            category: 'homebrew'
        }
    }
};
