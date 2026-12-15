import {actions} from './macros/legacy/homebrew/bg3WeaponActions.mjs';
import * as weaponMasteries from './macros/weaponMasteries.mjs';
import {api, applications, constants} from './proxy.mjs';
const itemPackChoices = () => ({'': '', ...Object.fromEntries(game.packs.filter(pack => pack.documentName === 'Item').map(pack => [pack.collection, pack.title]))});
const settings = {
    dmgCleave: {
        menu: 'mechanics',
        type: String,
        default: 'off',
        choices: {
            off: 'CHRISPREMADES.Settings.DmgCleave.Off',
            any: 'CHRISPREMADES.Settings.DmgCleave.Any',
            full: 'CHRISPREMADES.Settings.DmgCleave.Full'
        }
    },
    addActions: {
        menu: 'mechanics',
        type: Number,
        default: 0,
        choices: {
            0: 'CHRISPREMADES.Settings.AddActions.0',
            1: 'CHRISPREMADES.Settings.AddActions.1',
            2: 'CHRISPREMADES.Settings.AddActions.2',
            3: 'CHRISPREMADES.Settings.AddActions.3',
            4: 'CHRISPREMADES.Settings.AddActions.4',
            5: 'CHRISPREMADES.Settings.AddActions.5',
            6: 'CHRISPREMADES.Settings.AddActions.6',
            7: 'CHRISPREMADES.Settings.AddActions.7',
            8: 'CHRISPREMADES.Settings.AddActions.8',
            9: 'CHRISPREMADES.Settings.AddActions.9'
        }
    },
    genericActionsItem: {menu: 'mechanics', type: Boolean, default: true},
    firearms: {
        menu: 'mechanics',
        type: String,
        default: 'off',
        choices: {
            off: 'CHRISPREMADES.Settings.Firearms.Off',
            firstParty: 'CHRISPREMADES.Settings.Firearms.FirstParty',
            thirdParty: 'CHRISPREMADES.Settings.Firearms.ThirdParty'
        },
        requiresReload: true
    },
    thirdPartyMasteries: {menu: '', type: Boolean, default: false},
    ...Object.fromEntries(Object.entries(
        Object.groupBy(Object.entries(weaponMasteries), ([key, data]) => data.book ?? 'other')
    ).map(([book, masteries]) => ['tpm-' + book, {
        type: Array,
        default: [],
        requiresReload: true,
        menu: 'thirdPartyMasteries',
        name: 'CHRISPREMADES.WeaponMasteries.SourceBook.' + book,
        hint: '',
        choices: () => Object.fromEntries(masteries.map(([key, data]) => [key, data.label]))
    }])),
    healingSurge: {menu: 'mechanics', type: Boolean, default: false},
    circleCast: {menu: 'mechanics', type: Boolean, default: false},
    healingImmuneRest: {menu: 'mechanics', type: Boolean, default: false},
    bg3WeaponActions: {type: Boolean, default: false},
    explodingHeals: {type: Boolean, default: false},
    criticalFumbleMode: {
        type: Number,
        default: 0,
        choices: {
            0: 'CHRISPREMADES.Settings.CriticalFumbleMode.Off',
            1: 'CHRISPREMADES.Settings.CriticalFumbleMode.Random',
            2: 'CHRISPREMADES.Settings.CriticalFumbleMode.Selected',
            3: 'CHRISPREMADES.Settings.CriticalFumbleMode.RandomCritical',
            4: 'CHRISPREMADES.Settings.CriticalFumbleMode.SelectedCritical',
            5: 'CHRISPREMADES.Settings.CriticalFumbleMode.RandomFumble',
            6: 'CHRISPREMADES.Settings.CriticalFumbleMode.SelectedFumble'
        }
    },
    criticalCompendium: {type: String, default: '', choices: itemPackChoices},
    fumbleCompendium: {type: String, default: '', choices: itemPackChoices},
    spotlightOmnisearchSummons: {menu: 'integration', type: Boolean, default: false, requiresReload: true},
    bg3WeaponActionUses: {type: Number, default: 1},
    ...Object.fromEntries(Object.entries(actions).map(([key, action]) => ['bg3-' + key, {
        type: Array,
        default: action.weapons,
        menu: 'bg3Weapons',
        name: 'CHRISPREMADES.Macros.Legacy.BG3WeaponActions.Weapons.' + key,
        hint: '',
        choices: () => Object.fromEntries(constants.weaponOptions.map(weapon => [weapon.value, weapon.label]))
    }]))
};
export function registerSettings() {
    Object.entries(settings).forEach(([key, options]) => game.settings.register('chris-premades', key, {
        scope: 'world',
        config: false,
        menu: 'homebrew',
        name: 'CHRISPREMADES.Settings.' + key.capitalize() + '.Name',
        hint: 'CHRISPREMADES.Settings.' + key.capitalize() + '.Hint',
        ...options
    }));
    game.settings.registerMenu('chris-premades', 'mechanics', {
        name: 'CHRISPREMADES.Settings.Mechanics.Name',
        label: 'CHRISPREMADES.Settings.Mechanics.Label',
        hint: 'CHRISPREMADES.Settings.Mechanics.Hint',
        icon: 'fas fa-dice',
        restricted: true,
        type: class extends applications.SettingsMenuBase {
            constructor() {
                super('mechanics', {namespace: 'chris-premades', langPrefix: 'CHRISPREMADES', subMenus: ['thirdPartyMasteries']});
            }
        }
    });
    game.settings.registerMenu('chris-premades', 'integration', {
        name: 'CHRISPREMADES.Settings.Integration.Name',
        label: 'CHRISPREMADES.Settings.Integration.Label',
        hint: 'CHRISPREMADES.Settings.Integration.Hint',
        icon: 'fas fa-puzzle-piece',
        restricted: true,
        type: class extends applications.SettingsMenuBase {
            constructor() {
                super('integration', {namespace: 'chris-premades', langPrefix: 'CHRISPREMADES'});
            }
        }
    });
    game.settings.registerMenu('chris-premades', 'homebrew', {
        name: 'CHRISPREMADES.Settings.Homebrew.Name',
        label: 'CHRISPREMADES.Settings.Homebrew.Label',
        hint: 'CHRISPREMADES.Settings.Homebrew.Hint',
        icon: 'fas fa-flask',
        restricted: true,
        type: class extends applications.SettingsMenuBase {
            constructor() {
                super('homebrew', {namespace: 'chris-premades', langPrefix: 'CHRISPREMADES', subMenus: ['bg3Weapons']});
            }
        }
    });
}
const critFumbleCompendiums = {
    criticalCompendium: mode => mode < 5,
    fumbleCompendium: mode => mode < 3 || mode > 4
};
export function registerTroubleshooterChecks() {
    api.registerTroubleshooterCheck({
        id: 'required.chris-premades.missingCompendiums',
        section: 'required',
        group: 'CAT.Troubleshooter.Groups.MissingCompendiums',
        run: () => {
            const mode = game.settings.get('chris-premades', 'criticalFumbleMode');
            if (!mode) return;
            return Object.entries(critFumbleCompendiums).filter(([key, needed]) => needed(mode) && !game.packs.has(game.settings.get('chris-premades', key))).map(([key]) => ({
                status: 'fail',
                label: 'CHRISPREMADES.Settings.' + key.capitalize() + '.Name',
                detail: game.settings.get('chris-premades', key) || _loc('CAT.Troubleshooter.Report.NotSet')
            }));
        }
    });
}
