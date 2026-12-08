import {actions} from './macros/legacy/homebrew/bg3WeaponActions.mjs';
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
        type: String,
        default: 'off',
        choices: {
            off: 'CHRISPREMADES.Settings.AddActions.Off',
            all: 'CHRISPREMADES.Settings.AddActions.All',
            character: 'CHRISPREMADES.Settings.AddActions.Character',
            linked: 'CHRISPREMADES.Settings.AddActions.Linked',
            playerLinked: 'CHRISPREMADES.Settings.AddActions.PlayerLinked',
            player: 'CHRISPREMADES.Settings.AddActions.Player'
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
    thirdPartyMasteries: {menu: 'mechanics', type: Boolean, default: false, requiresReload: true},
    healingSurge: {menu: 'mechanics', type: Boolean, default: false},
    circleCast: {menu: 'mechanics', type: Boolean, default: false},
    healingImmuneRest: {menu: 'mechanics', type: Boolean, default: false},
    bg3WeaponActions: {type: Boolean, default: false},
    explodingHeals: {type: Boolean, default: false},
    criticalFumbleMode: {
        type: String,
        default: 'off',
        choices: {
            off: 'CHRISPREMADES.Settings.CriticalFumbleMode.Off',
            random: 'CHRISPREMADES.Settings.CriticalFumbleMode.Random',
            selected: 'CHRISPREMADES.Settings.CriticalFumbleMode.Selected',
            randomCritical: 'CHRISPREMADES.Settings.CriticalFumbleMode.RandomCritical',
            selectedCritical: 'CHRISPREMADES.Settings.CriticalFumbleMode.SelectedCritical',
            randomFumble: 'CHRISPREMADES.Settings.CriticalFumbleMode.RandomFumble',
            selectedFumble: 'CHRISPREMADES.Settings.CriticalFumbleMode.SelectedFumble'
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
                super('mechanics', {namespace: 'chris-premades', langPrefix: 'CHRISPREMADES'});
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
    criticalCompendium: mode => !mode.endsWith('Fumble'),
    fumbleCompendium: mode => !mode.endsWith('Critical')
};
export function registerTroubleshooterChecks() {
    api.registerTroubleshooterCheck({
        id: 'required.chris-premades.missingCompendiums',
        section: 'required',
        group: 'CAT.Troubleshooter.Groups.MissingCompendiums',
        run: () => {
            const mode = game.settings.get('chris-premades', 'criticalFumbleMode');
            if (mode === 'off') return;
            return Object.entries(critFumbleCompendiums).filter(([key, needed]) => needed(mode) && !game.packs.has(game.settings.get('chris-premades', key))).map(([key]) => ({
                status: 'fail',
                label: 'CHRISPREMADES.Settings.' + key.capitalize() + '.Name',
                detail: game.settings.get('chris-premades', key) || _loc('CAT.Troubleshooter.Report.NotSet')
            }));
        }
    });
}
