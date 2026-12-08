import {dialogUtils, documentUtils, Logging} from '../../../../proxy.mjs';
async function use({document, actor, macroClass: {identifier, source}, token}) {
    const validItems = actor.items.filter(item => {
        const uses = item.system.uses;
        if (!uses || !uses.max) return false;
        if (uses.value >= uses.max) return false;
        return uses.recovery?.some(r => r.period === 'lr');
    });
    if (!validItems.length) return Logging.addMacroWarning(source, identifier, `Extreme Resilience skipped because no long-rest feature has expended uses. (item) ${document.uuid}, (actor) ${actor.uuid}`);
    let selection;
    if (validItems.length === 1) {
        selection = validItems[0];
    } else {
        selection = await dialogUtils.selectDocumentDialog(document.name, 'CHRISPREMADES.Macros.Modern.ExtremeResilience.Select', validItems, {max: 1, showUses: true});
    }
    if (!selection) return;
    await documentUtils.update(selection, {'system.uses.spent': selection.system.uses.spent - 1});
}
export const extremeResilience = {
    name: 'Extreme Resilience',
    version: '2.1.13',
    rules: '2024',
    roll: [
        {
            pass: 'itemRollFinished',
            macro: use,
            priority: 50
        }
    ]
};