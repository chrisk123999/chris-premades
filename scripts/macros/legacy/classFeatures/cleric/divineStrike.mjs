import {animationUtils, automationUtils, constants, DamageBonus, dataUtils, itemUtils, Logging, workflowUtils} from '../../../../proxy.mjs';
const DAMAGE_TYPE = {
    'community-domain': 'psychic',
    'death-domain': 'necrotic',
    'forge-domain': 'fire',
    'life-domain': 'radiant',
    'nature-domain': ['cold', 'fire', 'lightning'],
    'order-domain': 'psychic',
    'tempest-domain': 'thunder',
    'trickery-domain': 'poison',
    'twilight-domain': 'radiant',
    'war-domain': '' // workflow default
};
async function damage({document: activity, workflow}) {
    if (workflow.hitTargets.count !== 1 || workflow.isFumble || !workflowUtils.isAttackType(workflow, 'weaponAttack')) return;
    if (!activity.item.system.uses.value) return Logging.addMacroWarning('chris-premades', 'divine-strike', 'Already used this turn.');
    const config = automationUtils.getConfigValues(activity.item, ['formula', 'types']);
    const animation = automationUtils.getResolvedAnimation(activity.item, 'animation', config.animation);
    const playAnimation = animation?.animation && animationUtils.sequencerCheck() && animationUtils.jb2aCheck() === 'patreon' && animationUtils.aseCheck();
    return new DamageBonus(activity, {formula: config.formula, type: config.types.length ? config.types : ''})
        .withDefaultCosts()
        .withOnUse(async ({workflow}) => {
            if (playAnimation) animation.animation.macros.play(workflow);
            const combat = !!workflow.token.document.combatant;
            await workflowUtils.syntheticActivityRoll(activity, [], {consumeResources: combat});
        });
}
async function subclassDamageType({document: item, macroClass: {identifier, source}}) {
    if (!item.actor) return;
    const cls = itemUtils.getAdvancementSourceItem(item) ?? item.actor.classes[automationUtils.getConfigValue(item, 'classIdentifier')];
    const types = DAMAGE_TYPE[cls?.subclass?.identifier];
    if (types !== undefined) await automationUtils.setConfigValue(item, 'types', dataUtils.toArray(types));
    else Logging.addMacroWarning(source, identifier, 'CHRISPREMADES.Macros.Legacy.DivineStrike', {format: {
        subclass: cls?.subclass?.identifier,
        class: cls?.identifier
    }, notify: true});
}
export const divineStrike = {
    name: 'Divine Strike',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'actorOptionalBonusDamage',
            macro: damage,
            priority: 200
        }
    ],
    config: {
        types: {
            default: ['radiant'],
            type: 'select-many',
            category: 'behavior',
            label: 'CHRISPREMADES.Config.DamageTypes',
            get options() { return constants.damageTypeOptions; }
        },
        formula: {
            default: '@scale.cleric.divine-strike',
            type: 'formula',
            label: 'CHRISPREMADES.Config.DamageBonus',
            category: 'behavior'
        },
        classIdentifier: {
            default: 'cleric',
            type: 'text',
            label: 'CHRISPREMADES.Config.ClassIdentifier',
            category: 'homebrew'
        },
        animation: {
            default: {
                source: 'chris-premades',
                identifier: 'divineStrike'
            },
            type: 'selectAnimation',
            inputs: ['workflow'],
            label: 'CHRISPREMADES.Config.Animation',
            category: 'visuals'
        }
    },
    scales: [
        {
            identifier: 'divine-strike',
            classIdentifier: 'cleric',
            data: {
                type: 'ScaleValue',
                configuration: {
                    distance: {
                        units: ''
                    },
                    identifier: 'divine-strike',
                    type: 'dice',
                    scale: {
                        8: {number: 1, faces: 8},
                        14: {number: 2, faces: 8}
                    }
                },
                value: {},
                title: 'Divine Strike'
            }
        }
    ]
};
export const divineStrikeSubclassDamage = {
    version: divineStrike.version,
    rules: divineStrike.rules,
    item: ['created', 'medkit', 'munched'].map(pass => ({
        pass, macro: subclassDamageType, priority: 50
    }))
};
