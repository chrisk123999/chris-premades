async function damageRollComplete(workflow) {
    if (!game.settings.get('chris-premades', 'explodingHeals') || !workflow.damageRolls?.some(roll => roll.options.type === 'healing')) return;
    const damageRolls = await Promise.all(workflow.damageRolls.map(async roll => {
        if (roll.options.type !== 'healing') return roll;
        const explodingRoll = roll.clone();
        explodingRoll.dice.filter(die => !die.modifiers.some(modifier => modifier.toLowerCase().startsWith('x'))).forEach(die => die.modifiers.push('x'));
        explodingRoll.resetFormula();
        return await explodingRoll.evaluate();
    }));
    await workflow.setDamageRolls(damageRolls);
}
export const explodingHealsHooks = {damageRollComplete};
