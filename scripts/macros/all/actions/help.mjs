import {documentUtils, effectUtils, Logging, tokenUtils} from '../../../proxy.mjs';
async function use({workflow}) {
    if (!workflow.targets.count || !workflow.token) return Logging.addMacroWarning('chris-premades', 'help', 'No target selected.');
    const targetToken = workflow.targets.documents[0];
    const sourceToken = workflow.token.document;
    const ally = !tokenUtils.isEnemy(sourceToken, targetToken);
    const effectData = documentUtils.getEffectData(workflow.activity, {
        identifier: ally ? 'helpAlly' : 'helpEnemy',
        duration: {value: 1, units: 'rounds', expiry: 'turnStart'},
        changes: ally ? [] : [{key: 'flags.midi-qol.grants.advantage.attack.all', type: 'custom', value: 'workflow.token.document.id != "' + sourceToken.id + '"', priority: 20}],
        specialDuration: ally ? undefined : ['attackedByAnotherCreature']
    });
    const macros = ally ? ['check', 'skill', 'tool'].map(type => ({type, macros: [{source: 'chris-premades', identifier: 'helpAlly', rules: 'all'}]})) : undefined;
    await effectUtils.createEffects(targetToken.actor, [effectData], {macros});
}
async function consumed({document}) {
    await documentUtils.deleteDocument(document);
}
export const help = {
    name: 'Help',
    version: '2.2.2',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};
const consumedPass = [
    {
        pass: 'actorPost',
        macro: consumed,
        priority: 50
    }
];
export const helpAlly = {
    name: 'Help',
    version: '2.0.0',
    rules: 'all',
    check: consumedPass,
    skill: consumedPass,
    tool: consumedPass
};
