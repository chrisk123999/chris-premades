import {cpr} from '../../../module.mjs';
import {automationUtils, regionUtils} from '../../../proxy.mjs';
import {createLight} from '../../all/spells/darkness.mjs';
async function created({document: region}) {
    const originItem = regionUtils.getActivity(region)?.item;
    if (!originItem || !automationUtils.getConfigValue(originItem, 'useRealDarkness')) return;
    await createLight(region, automationUtils.getConfigValue(originItem, 'darknessAnimation'));
}
export const hungerOfHadar = {
    name: 'Hunger of Hadar',
    version: '2.2.2',
    rules: '2014',
    region: [
        {pass: 'created', macro: created, priority: 50}
    ],
    config: {
        useRealDarkness: {
            default: false,
            type: 'checkbox',
            label: 'CHRISPREMADES.Config.RealDarkness',
            category: 'mechanics'
        },
        darknessAnimation: cpr.darknessAnimationConfig
    }
};
