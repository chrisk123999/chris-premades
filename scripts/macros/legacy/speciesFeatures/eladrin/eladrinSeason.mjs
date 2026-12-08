import {automationUtils, constants, dialogUtils, documentUtils, Logging} from '../../../../proxy.mjs';
const seasons = {
    autumn: 'icons/magic/nature/leaf-glow-maple-orange.webp',
    spring: 'icons/magic/nature/leaf-glow-triple-green.webp',
    summer: 'icons/magic/nature/symbol-sun-yellow.webp',
    winter: 'icons/magic/air/wind-weather-snow-gusts.webp'
};
async function changeSeason({macroClass: {identifier, source}, workflow}) {
    const current = workflow.actor.flags[source]?.eladrin;
    const effect = documentUtils.getEffectByIdentifier(workflow.item, 'eladrinSeason');
    if (!effect) return Logging.addMacroWarning(source, identifier, `Eladrin Season could not locate its active effect. (item) ${workflow.item.uuid} (effect identifier) eladrinSeason`);
    const config = automationUtils.getConfigValues(workflow.item, Object.keys(eladrinSeason.config));
    const buttons = Object.entries(seasons).map(([s, img]) => [
        `${_loc('CHRISPREMADES.Macros.Legacy.ChangeSeason.' + s.capitalize())}${s === current ? ` (${_loc('DND5E.Current')})` : ''}`,
        s, {image: config[s + 'Item'] || img}
    ]);
    buttons.push(['COMMON.No', false, {image: constants.damageIcons.no}]);
    const season = await dialogUtils.buttonDialog(workflow.item.name, 'CHRISPREMADES.Macros.Legacy.ChangeSeason.Prompt', buttons);
    if (!season) return workflow.aborted = true;
    const img = config[season + 'Item'] || seasons[season];
    const changes = [{key: `flags.${source}.eladrin`, type: 'override', value: season}];
    if (config[season + 'Avatar']) changes.push({key: 'img', type: 'override', value: config[season + 'Avatar']});
    if (config[season + 'Token']) changes.push({key: 'token.texture.src', type: 'override', value: config[season + 'Token']});
    await documentUtils.update(effect, {img, 'system.changes': changes});
    await documentUtils.update(workflow.item, {img});
    await MidiQOL.addCardNote(workflow, _loc('CHRISPREMADES.Macros.Legacy.ChangeSeason.Chat', {
        previous: _loc('CHRISPREMADES.Macros.Legacy.ChangeSeason.' + current.capitalize()),
        season: _loc('CHRISPREMADES.Macros.Legacy.ChangeSeason.' + season.capitalize())
    }));
}
const makeSetting = (label, season, value = '') => ({
    default: value, type: 'file', fileType: 'image', category: 'visuals', label,
    i18nOption: 'CHRISPREMADES.Macros.Legacy.ChangeSeason.' + season.capitalize()
});
const makeConfig = (season, img = '') => ({
    [season + 'Avatar']: makeSetting('CHRISPREMADES.Config.CustomAvatar', season),
    [season + 'Item']: makeSetting('CHRISPREMADES.Macros.Legacy.ChangeSeason.Item', season, img),
    [season + 'Token']: makeSetting('CHRISPREMADES.Config.CustomToken', season)
});
export const eladrinSeason = {
    name: 'Eladrin Season',
    version: '2.1.12',
    rules: '2014',
    roll: [
        {
            pass: 'activityRollFinished',
            macro: changeSeason,
            priority: 50
        }
    ],
    config: Object.entries(seasons).reduce((cfg, [season, img]) => ({...cfg, ...makeConfig(season, img)}), {})
};
