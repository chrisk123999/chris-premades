import {actorUtils, dataUtils, documentUtils, genericUtils, Logging, tokenUtils} from '../../../../../proxy.mjs';
const warnings = {
    caster: ctx => `Twilight Shroud was skipped for a caster with no token! (region) ${ctx.region.uuid} (caster) ${ctx.origin.actor.uuid}`,
    effect: ctx => `Twilight Shroud could not locate its active effect! (region) ${ctx.region.uuid} (caster) ${ctx.origin.actor.uuid} (effect identifier) twilightShroud`,
    origin: ctx => `Twilight Shroud could not locate its origin item! (region) ${ctx.region.uuid}`
};
async function created({document: item, data, macroClass: {identifier, source}}) {
    const macros = data.region.flags.cat?.macros?.region ?? [];
    macros.push({source, rules: twilightShroud.rules, identifier: 'twilightShroudCover'});
    await documentUtils.update(data.region, {
        [`flags.${source}.twilightShroud`]: item.uuid,
        'flags.cat.macros.region': macros
    });
    await toggleEffects({
        tokens: Array.from(data.region.tokens),
        caster: data.workflow.token?.document,
        region: data.region,
        pass: 'created',
        origin: item,
        identifier,
        source
    });
}
async function enterExit({document: region, macroClass: {identifier, source}, pass, tokens}) {
    await toggleEffects({identifier, pass, region, source, tokens});
}
async function toggleEffects(ctx) {
    const remove = !['created', 'enter', 'entered'].includes(ctx.pass);
    if (remove) return await documentUtils.modifyBatch(Array.from(ctx.tokens).map(t => {
        if (!t.actor || t.id === ctx.region.attachment?.token?.id) return;
        const e = actorUtils.getEffectByIdentifier(t.actor, 'twilightShroud');
        return e ? {action: 'delete', documentName: 'ActiveEffect', parent: t.actor, ids: [e.id], animate: false} : undefined;
    }).filter(Boolean));
    const log = msg => Logging.addMacroWarning(ctx.source, ctx.identifier, msg(ctx));
    ctx.origin ??= await fromUuid(ctx.region.flags[ctx.source]?.twilightShroud);
    if (!ctx.origin) return log(warnings.origin);
    ctx.caster ??= actorUtils.getFirstToken(ctx.origin.actor);
    if (!ctx.caster) return log(warnings.caster);
    const targets = Array.from(ctx.tokens).filter(t =>
        !tokenUtils.isEnemy(t, ctx.caster) &&
        !t.actor.statuses.has('antimagic') &&
        !actorUtils.getEffectByIdentifier(t.actor, 'twilightShroud')
    );
    if (!targets.length) return;
    const data = documentUtils.getEffectByIdentifier(ctx.origin, 'twilightShroud')?.toObject();
    if (!data) return log(warnings.effect);
    genericUtils.setProperty(data, 'flags.dnd5e.dependentOn', ctx.region.uuid);
    dataUtils.setOrigin(data, ctx.origin);
    await documentUtils.modifyBatch(targets.map(t => ({
        documentName: 'ActiveEffect',
        action: 'create',
        parent: t.actor,
        animate: false,
        data: [data]
    })));
}
export const twilightShroud = {
    name: 'Twilight Shroud',
    version: '2.1.12',
    rules: '2014',
    called: [
        {
            pass: 'actorPreCreateTwilightSanctuary',
            macro: created,
            priority: 200
        }
    ]
};
export const twilightShroudCover = {
    version: twilightShroud.version,
    rules: twilightShroud.rules,
    region: ['enter', 'entered', 'exited', 'left'].map(pass => ({
        pass, macro: enterExit, priority: 50
    }))
};
