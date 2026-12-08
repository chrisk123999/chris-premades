import {documentUtils, effectUtils, Logging, tokenUtils} from '../../../../../proxy.mjs';
async function use({document, macroClass: {identifier, source}, workflow}) {
    if (workflow.activity.identifier !== 'dread-lord') return;
    const sourceEffect = documentUtils.getEffectByIdentifier(document, 'dreadLord');
    if (!sourceEffect) return Logging.addMacroWarning('chris-premades', 'dread-lord', 'Dread Lord effect missing from item.', {notify: 'warn'});
    const effectData = documentUtils.getEffectData(workflow.activity, sourceEffect.id, {activityUuid: workflow.activity.uuid});
    effectUtils.pushImageChanges(effectData, document);
    const effect = (await effectUtils.createEffects(workflow.actor, [effectData]))?.[0];
    const fearEffect = documentUtils.getEffectByIdentifier(document, 'dreadLordFear');
    if (!effect || !fearEffect) return Logging.addMacroWarning(source, identifier, `Dread Lord skipped the fear aura without its fear effect. (activity) ${workflow.activity.uuid}`);
    const fearEffectData = documentUtils.getEffectData(workflow.activity, fearEffect.id, {activityUuid: workflow.activity.uuid});
    await effectUtils.createEffects(workflow.actor, [fearEffectData], {parentEntity: effect});
}
async function attacked({document, sourceToken, workflow}) {
    if (!sourceToken || !workflow.token || workflow.targets.count !== 1) return;
    if (tokenUtils.canSense(workflow.token.document, sourceToken, tokenUtils.getNonSightModes())) return;
    workflow.tracker.disadvantage.add('dread-lord', document.name);
}
export const dreadLord = {
    name: 'Dread Lord',
    version: '2.1.13',
    rules: '2014',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ],
    get config() {
        return effectUtils.getImageConfig();
    }
};
export const dreadLordShadow = {
    name: 'Dread Lord: Shadow Aura',
    version: dreadLord.version,
    rules: dreadLord.rules,
    roll: [
        {
            pass: 'targetAttackRollConfig',
            macro: attacked,
            priority: 50
        }
    ]
};
