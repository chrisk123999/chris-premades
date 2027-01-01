import {activityUtils, actorUtils, dataUtils, dialogUtils, documentUtils, effectUtils, genericUtils, Logging, tokenUtils} from '../../../../../proxy.mjs';
const effectID = 'enchantHypnotic';
const warnings = {
    activity: ctx => `${ctx.name} failed to find origin activity! (effect) ${ctx.effect}`,
    effectData: ctx => `${ctx.name} failed to find caster effect data! (item) ${ctx.activity.item.uuid} (effect identifier) ${effectID}`,
    created: ctx => `${ctx.name} failed to create a caster effect! (target effect) ${ctx.effect} (origin activity) ${ctx.activity.uuid}`,
    targetEffect: ctx => `${ctx.name} failed to find a target effect! (caster effect) ${ctx.effect}`,
    target: ctx => `${ctx.name} failed to find a placed target token! (caster effect) ${ctx.effect} (target effect) ${ctx.targetEffect.uuid}`
};
async function createCasterEffect({document: effect, macroClass: {identifier, source}}) {
    const ctx = {name: effect.name, effect: effect.uuid};
    const log = msg => Logging.addMacroWarning(source, identifier, msg(ctx));
    ctx.activity = await effectUtils.getOriginActivity(effect);
    if (!ctx.activity) log(warnings.activity);
    const effectData = documentUtils.getEffectByIdentifier(ctx.activity.item, effectID)?.toObject();
    if (!effectData) return log(warnings.effectData);
    genericUtils.setProperty(effectData, 'flags.dnd5e.dependentOn', effect.uuid);
    dataUtils.setOrigin(effectData, ctx.activity);
    const created = (await effectUtils.createEffects(ctx.activity.actor, [effectData]))?.[0];
    if (!created) return log(warnings.created);
    await documentUtils.makeDependent(created, [effect]);
}
async function checkDistance({document: effect, macroClass: {identifier, source}, token}) {
    const ctx = {name: effect.name, effect: effect.uuid, self: token.uuid};
    const log = msg => Logging.addMacroWarning(source, identifier, msg(ctx));
    ctx.activity = await effectUtils.getOriginActivity(effect);
    if (!ctx.activity) return log(warnings.activity);
    ctx.targetEffect = await fromUuid(effect.flags.dnd5e?.dependentOn);
    if (!ctx.targetEffect) return log(warnings.targetEffect);
    const target = actorUtils.getFirstToken(ctx.targetEffect.actor);
    if (!target) return log(warnings.target);
    const range = activityUtils.getRange(ctx.activity, {token});
    if (tokenUtils.isWithinDistance(token, target, range)) return;
    await ChatMessage.implementation.create({
        speaker: ChatMessage.implementation.getSpeaker({token, alias: dialogUtils.getTokenName(token)}),
        content: _loc('CHRISPREMADES.Macros.Legacy.IntimidatingPresence.Range', {
            target: dialogUtils.getTokenName(target),
            effect: effect.name
        })
    });
    await documentUtils.deleteDocument(ctx.targetEffect);
}
export const hypnoticGazeEndDistance = {
    name: 'Hypnotic Gaze',
    version: '2.2.2',
    rules: 'all',
    effect: [
        {
            pass: 'created',
            macro: createCasterEffect,
            priority: 50
        }
    ]
};
export const hypnoticGazeSourceEffect = {
    version: hypnoticGazeEndDistance.version,
    rules: hypnoticGazeEndDistance.rules,
    move: [
        {
            pass: 'actorMoved',
            macro: checkDistance,
            priority: 200
        }
    ]
};
