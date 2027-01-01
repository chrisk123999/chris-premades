const {Die, ParentheticalTerm} = foundry.dice.terms;
async function explode(roll) {
    for (const term of roll.terms) {
        if (term instanceof ParentheticalTerm) await explode(term.roll);
        if (!(term instanceof Die) || term.modifiers.some(modifier => modifier.toLowerCase().startsWith('x'))) continue;
        await term.explode('x');
        term.modifiers.push('x');
    }
    roll.resetFormula();
    roll._total = roll._evaluateTotal();
}
async function damageRollComplete(workflow) {
    if (!game.settings.get('chris-premades', 'explodingHeals') || !workflow.damageRolls?.some(roll => roll.options.type === 'healing')) return;
    for (const roll of workflow.damageRolls) if (roll.options.type === 'healing') await explode(roll);
    await workflow.setDamageRolls(workflow.damageRolls);
}
export const explodingHealsHooks = {damageRollComplete};
