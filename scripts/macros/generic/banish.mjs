import {actorUtils, automationUtils, documentUtils, effectUtils} from '../../proxy.mjs';
function getTokens(effect, hidden) {
    const actor = effectUtils.getActor(effect);
    return actor ? actorUtils.getTokens(actor).filter(token => token.hidden !== hidden) : [];
}
function getAnimation(effect) {
    return automationUtils.getResolvedAnimation(effect, 'animation', {source: 'chris-premades', identifier: 'banish'}).animation;
}
function isPermanent(effect) {
    return effect.flags.cat?.banish?.permanent && !(effect.duration?.remaining > 0);
}
async function created({document}) {
    const tokens = getTokens(document, true);
    const animation = getAnimation(document);
    if (animation?.macros?.banish) await Promise.all(tokens.map(token => animation.macros.banish(token)));
    if (!fromUuidSync(document.uuid, {strict: false}) && !isPermanent(document)) {
        if (animation?.macros?.return) await Promise.all(tokens.map(token => animation.macros.return(token)));
        return;
    }
    await Promise.all(tokens.map(token => documentUtils.update(token, {hidden: true})));
}
async function deleted({document}) {
    if (isPermanent(document)) return;
    const tokens = getTokens(document, false);
    await Promise.all(tokens.map(token => documentUtils.update(token, {hidden: false})));
    const animation = getAnimation(document);
    if (animation?.macros?.return) await Promise.all(tokens.map(token => animation.macros.return(token)));
}
/**
 * Hides the affected actor's tokens while the effect exists and reveals them when it is deleted. An effect flagged
 * `flags.cat.banish.permanent` that runs its full duration leaves the tokens hidden.
 */
export const banish = {
    rules: 'all',
    version: '2.2.2',
    category: 'mechanics',
    generic: true,
    documents: ['activeeffect'],
    effect: [
        {
            pass: 'created',
            macro: created,
            priority: 50
        },
        {
            pass: 'deleted',
            macro: deleted,
            priority: 50
        }
    ],
    genericConfig: {
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'banishment'
            },
            type: 'selectAnimation',
            inputs: ['targetToken'],
            category: 'animations',
            label: 'CHRISPREMADES.Config.Animation',
            hint: 'CHRISPREMADES.Macros.Generic.Banish.Animation.Hint'
        }
    }
};
