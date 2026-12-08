import {documentUtils, regionUtils} from '../../../proxy.mjs';
async function recover({document: item, workflow}) {
    if (workflow.activity.identifier !== 'recover') return;
    const scene = workflow.token?.document.parent ?? canvas.scene;
    const regions = scene ? regionUtils.getPlacedRegions(scene, item) : [];
    if (regions.length) await documentUtils.deleteEmbeddedDocuments(scene, 'Region', regions.map(region => region.id));
}
export const caltrops = {
    name: 'Caltrops',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: recover,
            priority: 50
        }
    ]
};
export const ballBearings = {
    ...caltrops,
    name: 'Ball Bearings'
};
