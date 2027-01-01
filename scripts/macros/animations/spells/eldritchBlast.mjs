import {animationUtils, genericUtils} from '../../../proxy.mjs';
const colorMap = {
    purple: 'Purple',
    dark_green: 'DarkGreen',
    dark_pink: 'DarkPink',
    dark_purple: 'DarkPurple',
    dark_red: 'DarkRed',
    green: 'Green',
    lightblue: 'LightBlue',
    lightgreen: 'LightGreen',
    orange: 'Orange',
    pink: 'Pink',
    yellow: 'Yellow',
    rainbow: 'Rainbow'
};
const dynamicColors = Object.keys(colorMap).filter(c => c !== 'rainbow');
let lastColor = Math.floor(Math.random() * dynamicColors.length);
async function attack(sourceToken, targetToken, {missed, sound, color = 'purple', waitForImpact = false} = {}) {
    await animationUtils.preloadAnimations('jb2a.eldritch_blast');
    if (color === 'random') {
        color = dynamicColors[Math.floor(Math.random() * dynamicColors.length)];
    } else if (color === 'cycle') {
        color = dynamicColors[lastColor];
        lastColor = (lastColor + 1) % dynamicColors.length; 
    }
    const path = animationUtils.pickFile('jb2a.eldritch_blast.' + color, 'jb2a.eldritch_blast.purple');
    animationUtils.simpleAttack(sourceToken, targetToken, path, {missed, sound});
    if (waitForImpact) await genericUtils.sleep(1200);
}
export const eldritchBlast = {
    name: 'CHRISPREMADES.Animations.EldritchBlast',
    macros: {
        attack
    },
    inputs: ['sourceToken', 'targetToken', 'options'],
    requirements: ['JB2A_DnD5e'],
    category: 'rangedAttack',
    get config() {
        return {
            color: {
                default: 'purple',
                type: 'select',
                label: 'CHRISPREMADES.Config.Color',
                hint: 'CHRISPREMADES.Animations.EldritchBlastColor.Hint',
                options: animationUtils.buildColorOptions(colorMap, {
                    freeColors: ['purple'],
                    requirements: ['jb2a_patreon'],
                    labelPrefix: 'CHRISPREMADES.Config.Colors.',
                    random: true,
                    cycle: true
                })
            },
            sound: {
                label: 'CHRISPREMADES.Config.Sound.Label',
                hint: 'CHRISPREMADES.Config.Sound.Hint',
                type: 'file',
                fileType: 'audio',
                default: 'psfx.cantrips.eldritch-blast.v1'
            }
        };
    },
    get credits() { return [animationUtils.getCredits('eskie')]; }
};
