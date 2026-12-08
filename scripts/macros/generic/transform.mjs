import {actorUtils, automationUtils, documentUtils, effectUtils, genericUtils, itemUtils, Logging} from '../../proxy.mjs';
async function use({document: activity, workflow}) {
    const config = automationUtils.getGenericConfigValues(activity, 'chris-premades', 'transform', configKeys);
    const sourceEffect = activity.item.effects.get(config.effect);
    if (!sourceEffect) {
        Logging.addMacroWarning('chris-premades', documentUtils.getIdentifier(activity.item), 'Configured transformation effect not found.');
        return;
    }
    const base = workflow.activity.hasAttack ? workflow.hitTargets : workflow.targets;
    const targets = base.documents.filter(token => {
        if (!token.actor) return false;
        if (config.checkSaves && workflow.saveActivity && !workflow.failedSaves.has(token)) return false;
        return !actorUtils.getEffects(token.actor).some(effect => effect.origin === sourceEffect.uuid);
    });
    if (!targets.length) return;
    const itemDatas = (await Promise.all(config.items.map(uuid => fromUuid(uuid)))).filter(Boolean).map(item => {
        const itemData = item.toObject();
        delete itemData._id;
        return itemData;
    });
    for (const token of targets) {
        const effectData = documentUtils.getEffectData(activity, sourceEffect.id);
        genericUtils.setProperty(effectData, 'flags.cat.activityUuid', activity.uuid);
        if (config.avatarImg) effectData.system.changes.push({key: 'img', type: 'override', value: config.avatarImg, priority: config.imgPriority});
        if (config.tokenImg) effectData.system.changes.push({key: 'token.texture.src', type: 'override', value: config.tokenImg, priority: config.imgPriority});
        const [effect] = await effectUtils.createEffects(token.actor, [effectData]) ?? [];
        if (effect && itemDatas.length) await itemUtils.createItems(token.actor, itemDatas, {favorite: true, parentEntity: effect});
    }
}
/**
 * Copies the chosen effect onto each target the activity hits, or each target when it has no attack. The effect can
 * swap the target's images and grant items while it lasts.
 */
export const transform = {
    rules: 'all',
    version: '2.1.13',
    category: 'conditions',
    generic: true,
    documents: ['activity'],
    roll: [
        {
            pass: 'activityRollFinished',
            macro: use,
            priority: 50
        }
    ],
    genericConfig: {
        effect: {
            default: '',
            type: 'selectEffect',
            category: 'behavior',
            label: 'CAT.Config.Effect',
            hint: 'CHRISPREMADES.Macros.Generic.Transform.Effect.Hint'
        },
        checkSaves: {
            default: true,
            type: 'checkbox',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.ReduceMaxHP.CheckSaves.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Transform.CheckSaves.Hint'
        },
        items: {
            default: [],
            type: 'documents',
            category: 'behavior',
            label: 'CHRISPREMADES.Macros.Generic.Transform.Items.Label',
            hint: 'CHRISPREMADES.Macros.Generic.Transform.Items.Hint'
        },
        tokenImg: {
            default: '',
            type: 'file',
            category: 'visuals',
            label: 'CAT.Config.TokenImg',
            hint: 'CHRISPREMADES.Macros.Generic.Transform.TokenImg.Hint'
        },
        avatarImg: {
            default: '',
            type: 'file',
            category: 'visuals',
            label: 'CAT.Config.AvatarImg',
            hint: 'CHRISPREMADES.Macros.Generic.Transform.AvatarImg.Hint'
        },
        imgPriority: {
            default: 50,
            type: 'number',
            category: 'visuals',
            label: 'CAT.Config.ImgPriority',
            hint: 'CHRISPREMADES.Macros.Generic.Transform.ImgPriority.Hint'
        }
    }
};
const configKeys = Object.keys(transform.genericConfig);
