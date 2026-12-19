import constants from './constants.mjs';
import {spotlightOmnisearch} from './integrations/spotlightOmnisearch.mjs';
import {all, generic, legacy, modern} from './macros.mjs';
import {genericActionsHooks} from './macros/all/actions/genericActions.mjs';
import {mountHooks} from './macros/all/actions/mount.mjs';
import {critFumbleHooks} from './macros/all/homebrew/critFumble.mjs';
import {explodingHealsHooks} from './macros/all/homebrew/explodingHeals.mjs';
import * as animations from './macros/animations.mjs';
import {healingImmunityHooks} from './macros/generic/effectTriggers.mjs';
import {environmentHooks} from './macros/generic/environment.mjs';
import {registerFirearms} from './macros/generic/firearm.mjs';
import {selectDamageTypeHooks} from './macros/generic/selectDamageType.mjs';
import {crimsonRiteHooks} from './macros/legacy/classFeatures/bloodHunter/crimsonRite.mjs';
import {bg3Hooks} from './macros/legacy/homebrew/bg3WeaponActions.mjs';
import {dmgCleaveHooks} from './macros/legacy/homebrew/dmgCleave.mjs';
import {circleCastHooks} from './macros/modern/actions/circleCast.mjs';
import {battleFamiliarHooks} from './macros/modern/spells/battleFamiliar.mjs';
import {alertHooks} from './macros/modern/feats/alert.mjs';
import {dirgeHooks} from './macros/modern/spells/dirge.mjs';
import * as weaponMasteries from './macros/weaponMasteries.mjs';
import {api, constants as catConstants} from './proxy.mjs';
import {registerSettings, registerTroubleshooterChecks} from './settings.mjs';

export {default as cprUtils} from './utils.mjs';
export {constants as cpr};

Hooks.once('catInit', () => {
    registerSettings();
    registerTroubleshooterChecks();
    registerFirearms();
    Hooks.on(catConstants.workflowHookNames.rollFinished, dmgCleaveHooks.rollFinished);
    Hooks.on(catConstants.workflowHookNames.attackRollComplete, critFumbleHooks.attackRollComplete);
    Hooks.on(catConstants.workflowHookNames.damageRollComplete, explodingHealsHooks.damageRollComplete);
    if (game.settings.get('chris-premades', 'spotlightOmnisearchSummons') && game.modules.get('spotlight-omnisearch')?.active) Hooks.on('spotlightOmnisearch.indexBuilt', spotlightOmnisearch.registerSearchTerms);
});
Hooks.on('createToken', genericActionsHooks.createToken);
Hooks.on('createActiveEffect', genericActionsHooks.createActiveEffect);
Hooks.on('createActiveEffect', mountHooks.createActiveEffect);
Hooks.on('preCreateRegion', circleCastHooks.preCreateRegion);
Hooks.on('preDeleteActiveEffect', circleCastHooks.preDeleteActiveEffect);
Hooks.on('deleteActiveEffect', circleCastHooks.deleteActiveEffect);
Hooks.on('updateActor', battleFamiliarHooks.updateActor);
Hooks.on('createToken', environmentHooks.createToken);
Hooks.on('dnd5e.preRollDamageV2', selectDamageTypeHooks.preRollDamage);
Hooks.on('updateCombatant', alertHooks.updateCombatant);
Hooks.on('updateItem', bg3Hooks.equipped);
Hooks.on('dnd5e.restCompleted', bg3Hooks.rest);
Hooks.on('dnd5e.preRestCompleted', healingImmunityHooks.preRestCompleted);
Hooks.on('dnd5e.preShortRest', healingImmunityHooks.preShortRest);
Hooks.on('dnd5e.preRestCompleted', dirgeHooks.preRestCompleted);
Hooks.on('dnd5e.canEnchant', crimsonRiteHooks.canEnchant);
Hooks.once('setup', () => {
    if (CONFIG.statusEffects.stable) CONFIG.statusEffects.stable.statuses = ['unconscious', 'incapacitated'];
    const validKeys = [...catConstants.triggerTypes, 'rules', 'generic', 'genericConfig', 'documents', 'category'];
    Object.entries(animations).forEach(([identifier, value]) => api.registerAnimation({
        ...value,
        source: 'chris-premades',
        identifier
    }));
    const data = [...Object.entries(all), ...Object.entries(generic),...Object.entries(legacy), ...Object.entries(modern)];
    data.forEach(([identifier, value]) => {
        const functionData = {
            source: 'chris-premades',
            identifier
        };
        validKeys.forEach(key => {
            if (value[key] !== undefined) functionData[key] = value[key];
        });
        const nameKey = 'CHRISPREMADES.Macros.Generic.' + identifier.capitalize() + '.Name';
        if (value.generic && game.i18n.has(nameKey)) functionData.label = _loc(nameKey);
        api.registerFnMacro(functionData);
        if (value.scales) {
            value.scales.forEach(i => {
                if (!i.data) return;
                api.registerScale({
                    source: 'chris-premades',
                    rules: value.rules ?? 'all',
                    identifier: i.identifier,
                    itemKey: i.itemKey,
                    data: i.data
                });
            });
        }
    });

    const masteriesBySourcebook = Object.groupBy(Object.entries(weaponMasteries), ([_key, data]) => data.book ?? 'other');
    const deprecatedSetting = game.settings.get('chris-premades', 'thirdPartyMasteries');
    if (deprecatedSetting && game.user.isGM) migrateMasterySettings(masteriesBySourcebook);
    const thirdPartyMasteries = deprecatedSetting ? Object.keys(weaponMasteries) :
        Object.keys(masteriesBySourcebook).flatMap(book => game.settings.get('chris-premades', 'tpm-' + book));
    if (thirdPartyMasteries.length) {
        delete CONFIG.DND5E.weaponMasteries.strongDraw;
        thirdPartyMasteries.forEach(mastery =>
            weaponMasteries[mastery] && api.registerMastery({...weaponMasteries[mastery], mastery})
        );
    }
});
Hooks.once('catReady', () => {
    const ignoredPackIds = [constants.packs.samples.embeddedMacros, constants.packs.misc.automationItems];
    api.registerSourceName('chris-premades', 'Cauldron of Plentiful Resources');
    api.registerAutomationModule('chris-premades', {ignoredPackIds, infoFetcherCallback});
    api.postWelcome('chris-premades', {title: 'CHRISPREMADES.Welcome.Title', content: 'CHRISPREMADES.Welcome.Content'});
});

// result is merged back into defaultInfo and used for the registered automation
function infoFetcherCallback(_document, defaultInfo) {
    const rules = defaultInfo.rules || 'all';
    const collection = getMacroCollection(rules);
    const baseID = defaultInfo.identifier;
    const suffix = defaultInfo.monsterIdentifier ?? defaultInfo.sourceType;
    const key = suffix ? baseID + '|' + suffix : baseID;
    const macro = collection[key];
    const allMacro = all[key];
    if (macro || allMacro) return {
        monsterIdentifier: macro?.monsterIdentifier ?? allMacro?.monsterIdentifier,
        scales: getScale(macro, rules) ?? getScale(allMacro, 'all'),
        config: macro?.config ?? allMacro?.config,
        notes: macro?.notes ?? allMacro?.notes
    };
}

function getMacroCollection(rules) {
    switch(rules) {
        case '2024': return modern;
        case '2014': return legacy;
        default: return all;
    }
}

function getScale(macro, rules) {
    if (!macro?.scales?.length) return;
    return macro.scales.map(i => ({
        identifier: i.identifier,
        source: 'chris-premades',
        itemKey: i.itemKey,
        rules
    }));
}

function migrateMasterySettings(masteries) {
    Hooks.once('ready', async () => {
        await game.settings.set('chris-premades', 'thirdPartyMasteries', false);
        await Promise.all(Object.entries(masteries).map(([book, list]) =>
            game.settings.set('chris-premades', 'tpm-' + book, list.map(([key]) => key))
        ));
    });
}
