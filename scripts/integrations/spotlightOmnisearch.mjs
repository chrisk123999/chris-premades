import {cpr} from '../module.mjs';
import {compendiumUtils, documentUtils, effectUtils, genericUtils, itemUtils, summonUtils, workflowUtils} from '../proxy.mjs';
const durations = [[60, 'Minute'], [3600, 'Hour'], [86400, 'Day']];
const animations = ['defaultSummon', 'celestialSummon', 'fiendSummon', 'fireSummon', 'waterSummon', 'airSummon', 'earthSummon', 'natureSummon', 'shadowSummon', 'smokeSummon', 'futureSummon'];
const buttons = {};
function getButtons(id) {
    return buttons[id] ??= {concentration: false, duration: 0, animation: 0};
}
async function doSummon(uuid, id) {
    const token = canvas.tokens.controlled[0];
    if (!token) return genericUtils.notify('CHRISPREMADES.SpotlightOmnisearch.Token', {type: 'warn'});
    if (!token.actor) return genericUtils.notify('CHRISPREMADES.SpotlightOmnisearch.Actor', {type: 'warn'});
    const itemData = await compendiumUtils.getDocumentByIdentifier(cpr.packs.legacy.misc, 'spotlight-omnisearch-summon', {object: true});
    if (!itemData) return;
    const state = getButtons(id);
    const duration = durations[state.duration][0];
    genericUtils.setProperty(itemData, 'flags.chris-premades.spotlightOmnisearch', {uuid, duration, animation: animations[state.animation]});
    if (state.concentration) {
        itemData.system.properties.push('concentration');
        const activity = Object.values(itemData.system.activities)[0];
        activity.duration = {value: String(duration / 60), units: 'minute', concentration: true};
    }
    delete buttons[id];
    const [item] = await itemUtils.createItems(token.actor, [itemData]);
    if (!item) return;
    const used = await workflowUtils.completeItemUse(item, []);
    if (!used || !summonUtils.getSummonsBySource(item).length) await documentUtils.deleteDocument(item);
}
function cycleButton(id, key, labels) {
    return event => {
        if (event.target.localName !== 'button') return;
        const state = getButtons(id);
        state[key] = (state[key] + 1) % labels().length;
        event.target.childNodes[1].data = labels()[state[key]];
    };
}
async function registerSearchTerms(index) {
    const SearchTerm = CONFIG.SpotlightOmnisearch.SearchTerm;
    const summonLabel = _loc('CHRISPREMADES.SpotlightOmnisearch.Summon');
    const durationLabels = () => durations.map(([, key]) => _loc('CHRISPREMADES.SpotlightOmnisearch.Time.' + key));
    const animationLabels = () => animations.map(key => _loc('CHRISPREMADES.Animations.' + key.capitalize()));
    for (const packId of compendiumUtils.getEnabledCompendiumIds('monsterCompendiums')) {
        const pack = game.packs.get(packId);
        if (!pack) continue;
        for (const entry of await pack.getIndex()) {
            const id = pack.collection + '.' + entry._id;
            index.push(new SearchTerm({
                name: summonLabel + ' ' + entry.name,
                img: entry.img,
                type: summonLabel,
                description: _loc('CHRISPREMADES.SpotlightOmnisearch.Description', {name: entry.name}),
                keywords: [summonLabel.toLowerCase(), entry.name.toLowerCase()],
                onClick: () => doSummon(entry.uuid, id),
                actions: [
                    {
                        name: _loc(getButtons(id).concentration ? 'CHRISPREMADES.SpotlightOmnisearch.Concentration' : 'CHRISPREMADES.SpotlightOmnisearch.NoConcentration'),
                        icon: '<i class="fa-solid fa-brain"></i>',
                        callback: event => {
                            if (event.target.localName !== 'button') return;
                            const state = getButtons(id);
                            state.concentration = !state.concentration;
                            event.target.childNodes[1].data = _loc(state.concentration ? 'CHRISPREMADES.SpotlightOmnisearch.Concentration' : 'CHRISPREMADES.SpotlightOmnisearch.NoConcentration');
                        }
                    },
                    {
                        name: durationLabels()[getButtons(id).duration],
                        icon: '<i class="fa-regular fa-clock"></i>',
                        callback: cycleButton(id, 'duration', durationLabels)
                    },
                    {
                        name: animationLabels()[getButtons(id).animation],
                        icon: '<i class="fa-solid fa-film"></i>',
                        callback: cycleButton(id, 'animation', animationLabels)
                    }
                ]
            }));
        }
    }
}
async function summon({document: item, workflow}) {
    const data = item.flags['chris-premades']?.spotlightOmnisearch;
    if (!data || !workflow.token) return;
    const sourceActor = await fromUuid(data.uuid);
    if (!sourceActor) return;
    const parent = effectUtils.getConcentrationEffect(workflow.actor, item);
    const created = await summonUtils.createSummon(workflow.actor, sourceActor, {
        duration: data.duration,
        animation: {source: 'chris-premades', identifier: data.animation},
        parent,
        sourceDocument: item,
        disposition: workflow.token.document.disposition
    });
    if (!created) return;
    const token = await summonUtils.placeSummon(created, 90, {token: workflow.token.document});
    if (token) {
        await documentUtils.makeDependent(created.actor, [item]);
        return;
    }
    await summonUtils.deleteSummon(created);
}
export const spotlightOmnisearch = {registerSearchTerms};
export const spotlightOmnisearchSummon = {
    name: 'Spotlight Omnisearch Summon',
    version: '2.1.12',
    rules: 'all',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: summon,
            priority: 50
        }
    ]
};
