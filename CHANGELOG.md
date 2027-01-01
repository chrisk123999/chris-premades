# 2.2.2 Release:
## Update Notes:
- Effects that automations create are now hidden effects on the item, and you can customize them with the CatKit.
- Monsters that share a feature now share one compendium item for it.
## Automated Class Features:
- 2014 Wizard: School of Divination and School of Enchantment.
- 2024 Wizard: Diviner.
## Bug Fixes:
- Fixed 2014 Ancestral Protectors, Bigby's Hand, Dedicated Weapon, Distant Spell, Extended Spell, Font of Magic, Infuse Item, Martial Adept, Mighty Impel, One with Shadows, Psychic Defenses, Relentless Hex, Seeking Spell, Spell-Storing Item, Superior Technique and Twinned Spell.
- Fixed 2024 Blackrazor, Branches of the Tree, Circle Cast, Fey Reinforcements, Hunger of Hadar, Invoke Duplicity, Know Your Enemy, Noble Scion, Psionic Power (Soulknife), Psychic Veil, Shadowy Dodge, Spell-Storing Item, Stroke of Luck, Tasha's Hideous Laughter and Vampiric Bite.
- Fixed Aegir's Breath, Animate Dead, Banishment, Blood Curse of the Fallen Puppet, Cleave (DMG), Commander's Strike, Deflect Attacks, Destructive Stride, Detect Magic, Eldritch Blast, Exploding Heals, Find Familiar, Improved Shadow Step, Oil, Primal Bond, Slow Fall and Telekinetic Thrust.
- Fixed the panels, trapped creatures and animations of the wall spells.
- Spell animations work with the free JB2A, and play before the damage or push they cause.
- Lay on Hands and other features where you choose how much to spend always show a slider.
- Knock Out's options show in the CatKit.
- Visual Active Effects buttons work for Harkon's Bite, Amulet of the Lycanthrope, Form of the Beast (Warlock) and Feline Form.
- `ignoreCover` works on the first use when set to ignore total cover.
- All-Purpose Tool +2 and +3 have the right rarity.
- The chat card names Feature Resistance as the source of advantage from Turn Resistance and Turning Defiance.

# 2.2.1 Release:
## Update Notes
- Third party weapon masteries can now be enabled individually.
- Feature identifiers now match official Foundry content, including the 2014 maneuvers, Ki, artificer infusions, Shifting and the vampire transformation. Automations still match the old identifiers.
- Aura of Elemental Shielding can prompt once per combat or from the turn chat card, and its prompt can keep the current damage type.
## Automated Class Features:
- 2014 Paladin: Class features, Oath of Devotion, Oath of the Ancients and Oath of Vengeance.
- 2024 Paladin: Class features, Oath of Devotion, Oath of Glory, Oath of the Ancients and Oath of Vengeance.
## Automated Items:
- 2014: Pearl of Power.
- 2024: Pearl of Power.
## Automated Spells:
- 2014: Vengeful Blade.
- 2024: Battle Familiar.
## Generic Macros:
- New `attackWithWeapon`, `castAsBonusAction`, `defensiveReaction` (parry), `forceHit`, `scalingPicker` and `senseCreatures` generics.
- `lifesteal` has every v13 option again and can be added to items and effects.
- `damageBonus` and the roll bonus generics scale with `@scaling` or the activity's damage scaling.
- New options for `useOnEvent`, `useOnDeath`, `rerollWithBonus`, `targetCreatureTypes`, `sourceSaveDisadvantage` and `spellSlotRecovery`.
- Spell-Refueling Ring, Harness Divine Power, Retaliation and Vampiric Touch now use generics.
- Riposte and Brace only attack with a weapon that reaches the target.
- Quickened Spell also changes the casting time of activities that set their own.
## Bug Fixes:
- Reactions that watch the whole scene prompt every creature that has them, not only one.
- Help on an ally no longer gives advantage on saving throws.
- Eladrin Season matches older items named Change Season again.
- Eldritch Blast and Aegir's Breath cast by a monster now gain beams by its caster level or CR.

# 2.2.0 Release:
## Automated Class Features:
- 2014 Barbarian: Class features and Path of the Totem Warrior.
- 2014 Bard: Class features.
- 2014 Cleric: Class features and Knowledge Domain.
- 2014 Druid: Class features and Circle of the Land.
- 2014 Fighter: Class features, Champion and Eldritch Knight.
- 2014 Monk: Class features, Way of the Four Elements and Way of the Open Hand.
- 2014 Wizard: Class features, School of Abjuration and School of Conjuration.
- 2024 Barbarian: Class features.
- 2024 Fighter: Class features, Battle Master, Champion, Eldritch Knight and Psi Warrior.
- 2024 Monk: Class features, Warrior of Mercy, Warrior of Shadow and Warrior of the Open Hand.
- 2024 Wizard: Class features, Abjurer and Conjurer.
## Automated Items:
- 2024: Master's Amulet.
## Automated Spells:
- 2014: Beast Sense
- 2024: Aegir's Breath, Beast Sense, Eye Burn, Delay, Freyja's Allure, Freyja's Grace, Initiative, Peppermint Plate, Transient Bulwark
## Generic Macros:
- New options: `useOnEvent` Attack Type, Charge Distance, Max Target Size, Spell Levels, One Activity per Use, Critical Hit and Prompt Text, `attackRider` Max Range, `activityOnRest` Spent Hit Dice, `rollForActivity` Maximum, `effectImmunity` Until Long Rest, `targetCreatureTypes` Required Effects and End Required Effects, `damageBonus` Attack Modes, `requireEffect` Concentration Spells, `choiceRemoveCondition` Prompt to Use, `attackRider` Required Effects and Shared Turn Limit, `useOnEvent` Excluded Activity Identifiers, `proneOnFail` Confirm.
- `targetCreatureTypes` filters the targets of a spell cast from a cast activity.
- New `attackerSave`, `creatureConditionImmunity`, `grantSpells`, `itemEnchantment`, `sourceSaveDisadvantage`, `endOnIncapacitated` and `zeroHPOnFail` generics.
- `selectDamageType` on an effect converts the damage type of the owner's matching items.
- `moveRegion` moves the area of a spell cast from a cast activity.
- Unbreakable Majesty and Star Map now use the `attackerSave` and `grantSpells` generics.
- `useOnEvent` skips bonus action activities once the bonus action is used.
## Bug Fixes:
- Primal Champion raises its scores through the system's ability score advancement, so a character advanced by the system or DDB Importer isn't counted twice.
- Charger's push moves a creature the full distance.
- Lucent Destroyer and Thunderbuss moved to the 2014 compendium, and Wall of Gloom to the 2024 compendium, matching their source books.
- Forge Adept features list Exploring Eberron as their source.
- Monster natural weapon attacks are now monster features. Applying one to a monster turns its natural weapon into a monster feature.
- Bugbear, Duergar, Drow and Aarakocra weapons use their real weapon types.
- Wild Shape has a Retained Spells option to choose which spells the druid keeps, and logs a macro warning when the system's spell list is missing.
- Find Familiar, Find Steed, Find Greater Steed and Flock of Familiars pick their creatures from the monster compendiums, falling back to the SRD. 2024 Find Familiar offers the 2024 familiars.
- Wild Shape's Learn Form picks every open form at once from the compendium browser and lists the learned forms in the feature's description.
- Wither and Bloom offers its healing to allies anywhere in the area, including the caster, not only those targeted for the save. The healed creature rolls its own Hit Dice.

# 2.1.14 Release:
## Update Notes:
- New Attack and Magic generic actions (2024).
## Automated Class Features:
- 2014 Wizard: School of Conjuration: Durable Summons.
## Automated Species Features:
- 2014 Pallid Elf: Incisive Sense.
- 2014 Kalashtar: Mental Discipline.
## Automated Items:
- 2014: Gauntlets of Eldritch Ferocity.
## Automated Monster Features:
- 2014: Aarakocra, Adult Oblex, Alagarthas, Ashen Knight, Aurelia, Autognome, Avatar of Death, Bodak, Bugbear, Bulette, Carrion Crawler, Catoblepas, Centaur, Changeling, Chasme, Chimeric Fox, Chimeric Weasel, Clay Golem, Clockwork Defender, Corpse Flower, Crawling Claw, Cult Fanatic, Cult Fanatic (Knights of the Black Sword), Cultist, Cultist (Knights of the Black Sword), Deep Gnome (Svirfneblin), Devkarin Lich, Drow, Drow House Captain, Drow Inquisitor, Drow Shadowblade, Duergar, Duergar Mind Master, Dune Mimic, Dybbuk, Earth Elemental Myrmidon, Elder Oblex, Evoker Wizard, Fire Elemental, Fire Giant Dreadnought, Fire Giant of Evil Fire, Fire Snake, Flesh Golem, Gallows Speaker, Ghast, Ghoul, Giant Mimic, Giant Skeleton, Giff, Hezrou, Hoard Mimic, Homunculus, Horgar Steelshadow V, Incubus, Jarad Vod Savo, Knight, Knight of the Mithral Shield, Kobold Scale Sorcerer, Leucrotta, Lich, Lynx Creatlach, Mimic, Minotaur, Mud Mephit, Mud Mephit (Summoner Variant), Nightwalker, Piercer, Pseudodragon, Pseudodragon (familiar variant), Revenant, Rug of Smothering, Salamander, Scarecrow, Shadar-kai Soul Monger, Shadow Demon, Shadowghast, Shambling Mound, Shield Guardian, Skeletal Swarm, Spitting Mimic, Stench Kow, Stomping Foot, Succubus, Swarm of Animated Books, Swarm of Campestris, Swarm of Mechanical Spiders, Thorny Vegepygmy, Tixie Tockworth, Troglodyte, Vampire, Vampire Spawn, Vegepygmy, Vegepygmy Chief, Winter Wolf, Wood Woad, Yeti and Yeti Tyke.
- 2024: Aarakocra Skirmisher, Abominable Yeti, Animated Rug of Smothering, Brown Bear, Bugbear Stalker, Bulette, Carrion Crawler, Centaur Trooper, Centaur Warden, Chasme, Clay Golem, Fire Elemental, Fire Giant, Flesh Golem, Ghast, Ghast Gravecaller, Ghoul, Hezrou, Homunculus, Incubus, Minotaur of Baphomet, Mud Mephit, Piercer, Pseudodragon, Revenant, Salamander, Scarecrow, Shadow Demon, Shambling Mound, Shield Guardian, Sphinx of Wonder, Succubus, Troglodyte, Vampire, Vampire Spawn, Winter Wolf, Yeti and Zhentilar Soldier.
- New generic monster features: Acid Absorption, Aversion to Fire, Evasion, Keen Hearing, Keen Hearing and Sight, Keen Senses, Keen Sight and Smell, Lightning Absorption and Sure-Footed.
## Generic Macros:
- New `fallingAttack` generic.
- New options: `effectImmunity` Any Source, `summonModifier` Temporary Hit Points and Spell Schools, `conditionAutoSave` Activity Identifiers, Saving Throws and Mode, `targetCreatureTypes` Required Statuses, Excluded Statuses, Prompt Willing, Applied By User and Target Can See User, `rollBonus` Remove Effect on Use, `failedByAmount` Drop to 0, Exempt Condition and Replace Effects, `immuneAutoSucceed` Extra Conditions, roll bonus Ignore Sight.
- `dieAtZeroHP` works on items, `regeneration` runs after other start-of-turn automation, and `useOnEvent` confirmations name the activity.
- `multiSingleTarget`: active effects that add to `flags.chris-premades.multiSingleTarget.<item identifier>` add attacks, such as `flags.chris-premades.multiSingleTarget.eldritch-blast` for extra Eldritch Blast beams.
- New `requireEffect` generic limits an activity to while its user has, or with Invert lacks, one of the chosen effects.
- `useOnEvent`: Damage Threshold and Damage Types options, While Incapacitated covers the damaged event, and it no longer reacts to damage from its own item.
- `damageBonusToOneRoll` is renamed `damageBonus`. Items using the old name keep working.
## Automation Improvements:
- Fall subtracts flying speed from the distance fallen and no longer knocks prone a creature immune to its damage.
- Steady Aim spends its use when you move on your turn, without a chat card, and recovers it at the start of your turn.
- Charm Person lasts as long as the spell, and Stable ends whenever hit points rise above 0.
- Gaseous Form, Guardian of Nature, Spectral Animals and Wicker Zenith now grant their saving throw advantage, and Sever Psychic Link and Squirming Dodge apply their roll modifiers again.
- Ring of Spell Storing only offers spells the caster can cast and uses that spell's spellcasting ability for its save DC and attack bonus.
- Sculpt Spells only offers creatures the wizard can see.
- `conditionAutoSave` also matches conditions that other automations apply.
- Leadership's d4 now applies to attacks with a flat bonus, and the effect ends when the leader is incapacitated.
- Darkbolt stops the target from taking reactions.
- Monster features no longer pick up automation registered for a same-named feature outside the monster.
- Sneak Attack's `actorSneakAttackFormula` called event can replace the base formula through `data.sneak.formula`.
# 2.1.13 Release:
## Update Notes:
- Improved logging for automation failures.
- New Circle Cast setting in Game Mechanic Options. Adds the Circle Casting ability to the Generic Actions item.
- New Prone (both rulesets), Mount (both rulesets), Disarm (2014) and Circle Cast (2024) generic actions.
- New Exploding Heals homebrew setting.
- New Integration Options settings menu. The Spotlight Omnisearch: Summons setting moved there from Game Mechanic Options.
## Automated Class Features:
- 2024 Bard: College of Spirits.
- 2024 Cleric: Divine Order.
- 2024 Druid: Primal Order.
- 2024 Paladin: Oath of Devotion: Sacred Weapon.
## Automated Feats:
- 2024: Charger, Inspiring Leader and Lucky.
## Automated Species Features:
- 2014: Aasimar, Astral Elf, Autognome, Bugbear, Dhampir, Dragonborn, Dwarf, Eladrin, Elf, Fairy, Firbolg, Giff, Githyanki, Githzerai, Gnome, Goliath, Grung, Hadozee, Half-Elf, Halfling, Half-Orc, Harengon, Human, Kalashtar, Kobold, Lizardfolk, Loxodon, Minotaur, Shifter, Verdan and Warforged.
- 2024: Aasimar, Dragonborn, Dwarf, Gnome, Goliath, Halfling, Kalashtar Shifter and Warforged.
## Automated Spells:
- 2024: Dirge, Doomtide, Entangle, Goodberry, Lesser Restoration, Minor Illusion, Protection from Poison, Sacred Flame, Shatter, Shillelagh, Songal's Elemental Suffusion, Spare the Dying, Spellfire Storm, Starry Wisp, Tasha's Hideous Laughter, Unseen Servant, Vicious Mockery and Wardaway. (Circle Casting included)
## Automated Equipment:
- 2014: Candle, Climber's Kit, Lamp, Lantern (Bullseye and Hooded) and Torch.
- 2024: Adventurer's Ring, Alchemist's Fire, Ball Bearings, Caltrops, Candle, Climber's Kit, Holy Water, Lamp, Lantern (Bullseye and Hooded), Manacles, Oil, Repeating Shot Shortbow, Torch and Winged Boots.
## Automated Misc Features:
- Jump (both rulesets), Boots of Striding and Springing (both rulesets) and 2014 Second-Story Work.
## Automated Monster Features:
- 2014: Cloaker, Dream Eater, Elder Brain, Fragment of Krokulmar, Gibbering Mouther, Gnome Squidling, Goblin, Goblin Boss, Grell, Hobgoblin Captain, Hobgoblin Devastator, Hobgoblin Warlord, Intellect Devourer, Mind Flayer, Night Hag, Nothic, Sprite, Summer Eladrin, Ulitharid and Worg.
- 2024: Cloaker, Gibbering Mouther, Goblin Boss, Goblin Warrior, Grell, Hobgoblin Captain, Hobgoblin Warlord, Intellect Devourer, Mind Flayer, Night Hag, Sprite and Worg.
- New Keen Sight and Light Sensitivity generic monster features.
## Generic Macros:
- `rollBonus`: new Blocked Conditions and Blocked at Speed 0 options. A reaction roll activity is not offered once its owner's reaction is used.
- `engulf`: engulfed creatures ride along with the engulfer. New Escape Activity, rolled by each engulfed creature at the start of its own turn.
- `effectImmunity`: Skip Affected option.
- `dieAtZeroHP` works on activities.
- `reduceMaxHP` also runs from Cast activities.
- New `chooseAutomationVariant` generic: offers different versions of an automation in a dialog prompt when content modules provide every version under the same identifier.
- New `hitDice` generic: modify the hit dice formula with minimums, bonuses, roll modifiers, multipliers, or maximize the roll.
- New `grantedAction` generic: an activity offers chosen generic actions, optionally with its own activation type.
- New `jumpModifier` generic: multiplies, adds to or replaces jump distances, or swaps the ability used.
- `rerollSaveOnDamage`: Advantage option.
- `teleport`: new Leap animation. Animations without teleport support no longer appear in its animation list.
## Automation Improvements:
- 2024 Pact of the Blade is recognized under the Eldritch Invocations: Pact of the Blade identifier.
- Using a generic action no longer posts an extra Generic Actions chat card, and cancelling its selection spends nothing.
- 2024 Second-Story Work uses Dexterity for jump distance.
- The Stand Up generic action refuses while an effect keeps the creature prone.
- The Fall action respects an anchored Climber's Kit.
- Steady Aim no longer spends itself when you move. Using it after moving this turn is blocked instead.
- Animations that copy a token no longer double its size on scaled tokens: Dash, Disengage, Step of the Wind, Hide, location picking, melee weapon attacks and Steel Wind Strike.
- Dash and Disengage animations always restore the token's opacity, so a failed animation no longer leaves it invisible.
- Location picking for Dash and Disengage matches its instructions again: right click adds a waypoint and left click finishes.
- A Wild Companion familiar is dismissed when the Druid finishes a long rest.
- Using the Cap of Water Breathing again turns its bubble off, and Holding Breath starts or stops to match.
- Wild Companion has its own options: it summons a Fey by default, and a familiar folder with one actor summons that actor without a prompt.

# 2.1.12 Pre-Release:
## Update Notes:
- New Critical And Fumble Mode setting in Homebrew Options. Critical hits and fumbles roll an item from a chosen compendium.
- New Spotlight Omnisearch: Summons setting in Game Mechanic Options.
- New Healing Immunity Blocks Rest Recovery setting in Game Mechanic Options.
- New Extinguish generic action (2024): drop prone to put out Burning.
- Summons now have default token art from the system tokens, with variant art per summon form. Hands, Force Sculpture, Manifest Mind and Spectral Tentacle use JB2A art when it is installed.
## Automated Class Features:
- 2014 Cleric: Tempest Domain and Twilight Domain.
## Automated Misc Features:
- 2014 Piety: Heliod's Devotee, Iroas's Devotee, Karametra's Devotee, Nylea's Devotee, Nylea's Votary and Phenax's Devotee.
- 2024 Vampire Transformation: Fanged Bite, Strigoi Bloodline, The Sanguine Curse, Inhuman Reflexes, Undead Resilience and Greater Sanguine Curse.
- Dagger of Dragon Detection embedded macro sample item.
## Automated Monster Features:
- 2014: Adult Red Dragon, Azer, Balor, Basilisk, Bearded Devil, Blue Slaad, Boar, Bronze Dragon Wyrmling, Bugbear, Cockatrice, Crag Cat, Darkmantle, Death Slaad, Duergar, Duergar Mind Master, Flesh Golem, Gelatinous Cube, Gray Slaad, Green Slaad, Harpy, Hobgoblin, Hobgoblin Captain, Hobgoblin Warlord, Horned Devil, Knight, Kobold, Medusa, Mimic, Mummy, Otyugh, Red Slaad, Sahuagin, Shadow, Swarm of Rats, Troll, Vampire, Vampire Spawn, Werewolf, Wolf and Zombie.
- 2024: Balor, Bearded Devil, Berserker, Blue Slaad, Boar, Bronze Dragon Wyrmling, Bugbear Warrior, Cockatrice, Darkmantle, Death Slaad, Fire Elemental, Flesh Golem, Gelatinous Cube, Goblin Boss, Goblin Warrior, Gray Slaad, Green Slaad, Harpy, Hobgoblin Warlord, Horned Devil, Knight, Kobold Warrior, Mimic, Mummy, Otyugh, Red Slaad, Sahuagin Warrior, Shadow, Swarm of Rats, Troll, Vampire, Vampire Spawn, Werewolf, Wolf and Zombie.
## Generic Macros:
- New `sunlightSensitivity`, `grappleOnHit`, `lifesteal`, `abilityDrain` and `movementBonusActivity` generics.
- New `activityOnRest`, `activityOnEffectExpiry`, `timeTrigger`, `rerollSaveOnDamage`, `damageTurnStart` and `dieAtZeroHP` effect triggers.
- New `failedByAmount`, `rollForActivity`, `effectImmunity`, `transform`, `suffocate`, `engulf`, `berserk`, `regeneration`, `gaze` and `spellTurning` generics.
- `grapple`: maximum size and disadvantage on escape checks.
- `reduceMaxHP`: parent effect option.
- `grappleAttackAdvantage`: item identifier limit.
- `damageBonusToOneRoll`: advantage, combat round, target status, grappled target and nearby ally requirements, plus always-ask and ask-without-status options.
- `proneOnFail`: maximum size.
- `preventDeath`: confirm toggle.
- `useOnEvent`: turn events can target every creature within range.
- `teleport`: Re-aim Out of Antimagic option.
## Automation Improvements:
- Animations have a Manual option to choose the animation files directly.
- Animations fall back to free JB2A files without JB2A Patreon. True Strike, Burning Hands and Scorching Ray styles no longer need Patreon.
- Antimagic Field: magical features, magic items and spell riders can't be used inside the field or against creatures inside it, and their costs are only spent on success.
- Sangromancy Specialist regains a spent die when Fanged Bite restores hit points.
- Duergar Resilience: advantage against spells and being charmed, paralyzed or poisoned is automatic.
- Beast of the Land's Beast's Strike adds its charge damage and knocks a Large or smaller target prone. Beast of the Sea's Beast's Strike grapples with your spell save DC. Beast's Strike damage adds your Wisdom modifier instead of your proficiency bonus.
## Bug Fixes:
- Wall of Force and other walls animate without JB2A Patreon.
- Dancing Sword refunds the dancing attack when the sword can't fly to its target.
- Spiritual Weapon refunds the bonus action when no weapon is in reach of the target.
- Projected Ward no longer offers to protect the wizard.
- Eldritch Cannon checks command range before its template is placed.
- `proneOnFail`, `pushOnFail` and `pullOnFail` on an attack activity only affect targets that were hit.
- `preventDeath` damage type exclusions also read bonus and other-activity damage.
- `useOnEvent` area targets are blocked by walls.
- Strigoi Bloodline keeps other damage bonuses on Fanged Bite.
- Critical And Fumble Mode uses a critical item only on the targets that were hit.
- Eldritch Blast, Scorching Ray, Spellfire Flare, Darkbolt, Chromatic Orb's leap, extra unarmed strikes, Sudden Strike and the Pact of the Chain familiar attack show the attack roll dialog again, following each user's fast-forward settings.
- Eldritch Smite (2014) spends a Pact Magic slot.
- Smites: counterspelled or cancelled riders add no damage, 2014 smites discharge against targets in an Antimagic Field, and follow-up rolls no longer ask for a bonus action.
- `grapple` adds its Bonus formula to the Athletics total.
- Superiority Dice (2024) uses the Player's Handbook identifier `combat-superiority`, so Battle Master features from the Player's Handbook pick up their automations.

# 2.1.11 Pre-Release:
## Update Notes:
- New Firearms setting in Game Mechanic Options. First Party: firearm weapon type, proficiency, Burst Fire and DMG/Exandria firearms. Third Party: Grim Hollow firearms and properties.
- New Third-Party Weapon Masteries setting in Game Mechanic Options.
## Automated Class Features:
- 2014 Artificer: Alchemist, Armorer, Artillerist and Battle Smith.
- 2024 Artificer: Armorer, Battle Smith and Forge Adept.
- 2014 Blood Hunter: Class features, Order of the Ghostslayer, Order of the Lycan and Order of the Mutant.
- 2014 Cleric: Community Domain, Death Domain, Forge Domain, Nature Domain, and Peace Domain.
- 2014 Druid: Circle of Dreams, Circle of Stars, Circle of the Moon, Circle of the Shepherd and Circle of Wildfire.
- 2024 Druid: Circle of the Land, Circle of the Moon and Circle of the Stars.
- 2014 Fighter: Class features, Battle Master, Echo Knight, Gunslinger, Rune Knight and Samurai.
- 2024 Fighter: Class features, Banneret and Champion.
- 2014 Monk: Class features, Way of Shadow, Way of the Ascendant Dragon and Way of the Cobalt Soul.
- 2024 Monk: Warrior of the Elements.
- 2024 Pugilist: Class features and Squared Circle.
## Generic Macros:
- New `attackDisadvantage`, `selfDamage`, `uniqueEffect` and `spellSlotRecovery` generics.
- New `grappleSizeBonus` generic counts its owner as larger for grapple and shove size checks.
- New `spellSummonOfOwner` and `alliesOfSource` aura filters.
- New `soundEffects` generic plays chosen sounds when an item is used, attacks, hits, misses, crits and rolls damage.
- Spell and feature animations have default PSFX sounds. They play only while PSFX is installed.
- New `wildShapeOptions` called event changes Wild Shape's maximum CR, forms and movement limits.
- Every generic has a display name and category, and every option has a CatKit hint.
- `useOnEvent`: new item use, initiative, nearby turn end and damage taken triggers; grappled targets with a creature picker; required effects; bloodied and own-turn requirements; turn events while incapacitated.
- `modifyNextDamage`: weapon and attack type limits, incoming damage, wait for a hit, end after the next attack, roll an activity on change.
- `rollBonus`: offered as a reaction to nearby rolls, includes its owner's rolls, rolls an activity when the roll still fails.
- `attackRider`: riders more than once per turn, skipped items, the attack's damage type.
- `damageBonusToOneRoll`: weapon type, own-turn and summon-source limits.
- `nextHitRider`: weapon type limits and ends on a miss.
- `summonModifier`: source item type filter, hit points per hit die, added item formulas from its owner.
- `preventDeath`: summon-source limit.
- `useOnDeath`: status triggers and a prompt before use.
- `teleport`: moves each target and places companions separately.
- `specialItemUse`: casts a spell without a slot.
- `contextAdvantage`: spends an activity's costs for advantage.
- `rerollSaveWithBonus` and its check, skill and tool versions: offered to allies in range.
- `firearm`: per-attack misfire score increase or misfire immunity.
- `proficiencyChoice`: saving throws and limited choices.
- `wildShape` passes the chosen form.
## Automation Improvements:
- 2024 Battle Master maneuvers match Player's Handbook and DDB Importer items.
- Martial Adept and Superior Technique share one pool of maneuver dice.
## Bug Fixes:
- `touchDelivery` no longer cancels weapon attacks or non-touch spells while a touch spell is readied, and no longer stops other macros on the activity when no summon is on the canvas.
- `modifyNextDamage` doubles damage with separate copies of each roll.
- `reduceMaxHP` only reduces targets that were hit.
- `rerollWithBonus` rerolls once when it has no prompt and Once Per Roll is off, instead of rerolling without end.
- `nextHitRider` applies `@scaling` to bonus damage on incoming hits.
- `damageBonusToOneRoll` with Exclude Self skips the source item when the effect sits on the actor.
- `ignoreCover` no longer adds its attack bonus twice when two features ignore the same cover, and no longer stops later macros when ignoring total cover.
- `packTactics` no longer grants advantage to allies while its owner is incapacitated, or to the owner's enemies.
- `multiSingleTarget`, `redirectAttack` and `targetCreatureTypes` no longer error on tokens without an actor or a user without a token.
- `hide` no longer grants Hiding when the activity makes no check.
- `extraAttack`, `useOnEvent` and `choiceRemoveCondition` warnings are localized.
- 2024 Lunar Form adds radiant damage to Wild Shape attacks.
- Potent Spellcasting only applies to its own class's cantrips or classless cantrips.
- 2014 Spirit Totem's Bear and Hawk use the system's roll modes, and Unicorn grants advantage on detection checks.
- 2014 Summon Wildfire Spirit vanishes at 0 hit points.
- Burst Fire, Spread Fire and Twinned Barrel no longer duplicate DDB Importer's copies.
- `summonModifier` magical weapons only marks natural and monster weapon attacks.
- `useOnDeath` works while its owner is incapacitated.
- `specialItemUse` refunds the use when cancelled, with nothing to pick, or when the picked item can't be used.
- A firearm's Repair can only be used while the firearm is damaged and its owner has Tinker's Tools.
- `preventDeath` uses its activity after the triggering damage is applied, so its temporary hit points are not spent on that damage.
- `rollBonus` is not offered when its roll or fail activity can't be paid.
- `rerollWithBonus` with Failed Only skips rolls that have no DC.
- `extraAttack` attacks with their own animation no longer also play the weapon animation.
- Blood Hunter formulas show in the compendium.
- 2014 Unleash Incarnation only offers melee weapons.
- 2014 Legion of One regains a use of Unleash Incarnation when initiative is rolled with none left.
- Seeking Spell and Chronal Shift reroll the attack without opening a roll dialog.
- `modifyNextDamage` maximizing an attack also maximizes that attack's `attackRider` damage.
- `restoreUses` asks to use the restore activity, such as Reload, when it has no extra cost, instead of showing a cost of 0.
- Starry Form, Wraps of Unarmed Power, Aether Walk, Mage Hand Legerdemain and Spellfire Spark icons load.

# 2.1.10 Pre-Release:
## Automated Class Features:
- Illrigger: Base class and Painkiller subclass.
## Automated Species Features:
- 2014: Shadar-kai - Blessing of the Raven Queen.
## Generic Macros:
- `preventDeath` can protect allies within a range of its owner, or only creatures other than its owner.
- `reduceDamageTaken` can require its owner to see the creature dealing the damage.
- `attackRider` can limit a rider to attack modes and to targets no more than a set number of sizes larger than the attacker. Without a set damage type it uses the type chosen with `selectDamageType`.
- New `languageChoice` generic lets the user pick languages to learn and limits how many a later use can swap. Forked Tongue uses it.
- New `willingFail` generic lets each non-hostile target choose to fail a save it succeeded on. Infernal Conduit and Eyes of the Gate use it.
- New `moveTargets` generic lets each target of an activity move part of its speed to a spot it picks, without provoking opportunity attacks.
- New `touchDelivery` generic delivers the user's next touch spell through one of their summons, spending the summon's reaction. Find Familiar, Flock of Familiars and the Homunculus Servant's Channel Magic use it.
## Automation Improvements:
- Animate Objects (2024), Animating Performance, Danse Macabre and Summon Wildfire Spirit have a Command activity that opens the summons' sheets. The Homunculus Servant's Command uses the same control.
- Protection, Interception, Chronal Shift, Projected Ward, Spirit Shield, Pariah's Shield, Pack Hunter, Tireless Reveler and `preventDeath` for other creatures follow CAT's Third-Party Reactions setting.
- Heat Metal, Mirror Image, Sanctuary, Teleport, Spell-Storing Item, Insightful Manipulator and firearm misfires add their messages to the roll's chat card instead of a separate message.
## Bug Fixes:
- True Strike and Green-Flame Blade play the weapon animation at the moment of the hit instead of before the spell animation.
- Potion of Invulnerability grants resistance to all damage.
- `preventDeath` no longer triggers on creatures already at 0 hit points.
- A Find Familiar or Homunculus Servant carrying a touch spell can use its own attacks and spells.

# 2.1.9 Pre-Release:
## Update Notes:
- Requires dnd5e 6.1, midi-qol 14.7, DAE 14.6.10 and CAT 0.1.9.
## Automated Class Features:
- 2014 Fighter: Battle Master: Relentless, Superiority Dice and Maneuvers (Ambush, Bait and Switch, Brace, Commander's Strike, Commanding Presence, Disarming Attack, Distracting Strike, Evasive Footwork, Feinting Attack, Goading Attack, Grappling Strike, Lunging Attack, Maneuvering Attack, Menacing Attack, Parry, Precision Attack, Pushing Attack, Quick Toss, Rally, Riposte, Sweeping Attack, Tactical Assessment, Trip Attack).
- 2024 Fighter: Battle Master: Know Your Enemy, Relentless, Superiority Dice and Maneuvers (Ambush, Bait and Switch, Battle Shout, Commander's Strike, Commanding Presence, Demoralizing Shout, Disarming Attack, Distracting Strike, Evasive Footwork, Feinting Attack, Goading Attack, Heroic Leap, Lunging Attack, Maneuvering Attack, Menacing Attack, Mortal Strike, Parry, Precision Attack, Pushing Attack, Rally, Riposte, Sweeping Attack, Tactical Assessment, Trip Attack, Warding Maneuver).
- 2024 Druid: Circle of the Sea: Aquatic Affinity, Oceanic Gift, Stormborn and Wrath of the Sea.
- 2014 Druid: Beast Spells keeps only druid spells and drops spells with a material component. At druid level 20 it keeps material components that have no cost and are not consumed.
- 2014 Druid: Spell slots spent in Wild Shape carry back to the druid on revert.
- 2014 Cleric: Arcana Domain: Arcane Abjuration and Spell Breaker. Grave Domain: Circle of Mortality, Keeper of Souls, Path to the Grave and Sentinel at Death's Door. Life Domain: Blessed Healer, Disciple of Life, Preserve Life and Supreme Healing. Light Domain: Corona of Light, Improved Flare, Radiance of the Dawn and Warding Flare. Trickery Domain: Blessing of the Trickster, Cloak of Shadows, Improved Duplicity and Invoke Duplicity. War Domain: Avatar of Battle, Guided Strike, War God's Blessing and War Priest.
- 2024 Cleric: Arcana Domain: Dispelling Recovery and Modify Magic. Grave Domain: Circle of Mortality, Divine Reaper, Path to the Grave and Sentinel at Death's Door. Life Domain: Blessed Healer, Preserve Life and Supreme Healing. Light Domain: Corona of Light and Radiance of the Dawn. Trickery Domain: Improved Duplicity, Invoke Duplicity and Trickster's Transposition. War Domain: Avatar of Battle, Guided Strike, War God's Blessing and War Priest.
## Automated Feats:
- 2014: Aberrant Dragonmark, Agent of Order: Stasis Strike, Baleful Scion: Grasp of Avarice, Cartomancer: Hidden Ace - Imbue Card, Cruel, Crusher, Dual Wielder, Elemental Adept (Acid, Cold, Fire, Lightning, Thunder), Ember of the Fire Giant: Searing Ignition, Forest Sage, Fury of the Frost Giant: Frigid Retaliation, Gift of the Chromatic Dragon (Chromatic Infusion, Reactive Resistance), Grappler, Guile of the Cloud Giant: Cloudy Escape, Heavy Armor Master, Keenness of the Stone Giant: Stone Throw, Martial Adept, Orcish Fury: Extra Damage, Piercer, Planar Wanderer (Planar Adaptation, Portal Cracker), Remarkable Recovery: Regain Hit Points, Righteous Heritor: Soothe Pain, Savage Attacker, Scion of the Outer Planes (Chaotic Outer Plane, Evil Outer Plane, Good Outer Plane, Lawful Outer Plane, The Outlands), Sharpshooter, Slasher, Soul of the Storm Giant: Maelstrom Aura, Strike of the Giants (Cloud Strike, Fire Strike, Frost Strike, Hill Strike, Stone Strike, Storm Strike), Tavern Brawler, Telekinetic: Shove and Vigor of the Hill Giant: Bulwark.
- 2024: Alert, Crusher, Elemental Adept (Acid, Cold, Fire, Lightning, Thunder), Fate Gambler, Grappler, Heavy Armor Master, I Fought, I Lived, I Hid from the Terror, I Opened the Gate, I Pierced the Illusion, I Survived to Tell the Tale, Piercer, Purple Dragon Rook, Savage Attacker, Sharpshooter, Slasher, Speedy, Spellfire Spark, Tavern Brawler, Telekinetic: Shove and Vampire's Plaything.
## Automated Species Features:
- 2014: Relentless Endurance.
## Generic Macros:
- New `conditionGainedChoiceRemoveCondition` variant of `choiceRemoveCondition` rolls when the creature would gain a listed condition, and stops the condition on a high enough roll.
- New `featAbility` generic sets an item's save DCs, attacks and cast spells to the ability chosen in its feat's Ability Score Improvement.
- New `grappleAttackAdvantage` generic grants advantage on attacks against creatures you grapple.
- New `reduceDamageTaken` generic rolls an activity to reduce damage taken by its owner or by creatures near it, with filters for magical sources, attacks, attack types, damage types and once per turn. It rolls the first of its activities whose costs can be paid.
- New `skillAbility` generic lets listed skill checks use whichever listed ability gives the higher modifier.
- `teleport` companions are token ids only.
- `specialItemUse` drops Consume Uses; use Consume Resources.
- `attackRider` can limit a rider to chosen damage types, chosen weapon types, critical hits and attacks that hit a single target, and can apply it automatically. A new owner mode offers one bonus that applies chosen riders sharing a tag.
- `choiceRemoveCondition` variants can require a minimum roll before removing a condition.
- `contestedCheck` can limit its targets to creatures the user is grappling.
- `damageBonusToOneRoll` can limit a bonus to once per turn, or to once per turn for each creature, and skip rolls made with its own item. It can include ranged attacks with thrown weapons alongside its attack type. Each used bonus is recorded on the workflow. A new contextual option always applies the bonus when its conditions are met. Its wounded filter checks each target.
- `grapple` can add a rolled bonus to the grappler's check.
- `preventDeath` can leave the creature on a formula of hit points, apply healing resistance and immunity to them, and roll a chosen activity when it triggers. It runs a `preventDeath` called event after it keeps the actor alive.
## Bug Fixes:
- Effects from spells, magic items and magical features are suppressed by antimagic.
- Magic item activities, except a weapon's attack, are hidden while the item's magic is unavailable.
- Fall deals falling damage, landing on an adjacent creature when you fall onto one. Slow Fall reduces any falling damage.
- Stabilize rolls Medicine against a conscious creature's stanchable wound and ends it on a success.
- 2014 Shocking Grasp and the Thunderbuss rune apply the system's No Reactions effect.
- Pushes, pulls and animations skip creatures on another scene or level.
- Spell-Storing Item refunds its use and keeps the stored spell when cancelled or failed. Without a registered spell list it offers your sheet's artificer spells.
- 2024 Unbreakable Majesty: a failed save turns the hit into a miss and the attack finishes instead of waiting for a damage roll.
- 2014 Song of Defense works with temporary hit points.
- 2014 Arcane Ward no longer absorbs healing or temporary hit points.
- Hidden Ace - Imbue Card no longer stops other macros when you have no spells.
- Dreadful Strikes deals its extra damage to each creature once per turn, and Dread Ambusher once per turn.
- Exploit Opening keeps the chosen damage roll when manual rolls are on, and rerolls only the weapon's own damage.
- Reverting Wild Shape on an unlinked token updates that token's uses, conditions and spell slots instead of the base actor.
- `preventDeath`, Hand of Death and Beacon of Hope read the damaged creature's hit points instead of the attacker's or caster's.
- Automations run on rolls made right after the world loads.

# 2.1.8 Pre-Release:
## Update Notes:
- Requires CAT 0.1.8.
- New Game Mechanic Options settings menu. DMG Cleave moved here.
- New Game Mechanic Options settings add actions to creatures when their tokens are placed.
- Configuration options that take a formula use CAT's formula field. The medkit refuses a formula that does not parse.
- Pushes, pulls, teleports, summon placement, walls, auras and area animations use the scene's grid units.
- Pushes and pulls round to whole grid spaces.
- On gridded scenes, range checks count whole grid spaces, so an adjacent creature is within 5 feet on any grid size.
- Automations read item, activity and actor distances in their own units. Midi's range check still needs the item and scene in the same units.
- On worlds using metric length units, applying an automation or dropping an automated item converts its ranges, reach, areas, and speed and sense bonuses to meters.
## Automated Actions:
- 2014: Check Cover, Generic Actions, Grapple, Healing Surge, Hide, Hold Breath, Knock Out, Ready, Search, Shove, Squeeze and Underwater.
- 2024: Check Cover, Generic Actions, Hide, Influence, Knock Out, Ready, Search, Squeeze, Study, Hold Breath and Underwater.
- 2014 Ready Action and Ready Spell are one Ready item, like 2024. Ready spends the spell slot when readied and holds the spell with concentration. A Release reaction casts it.
## Automated Class Features:
- 2014 Thief: Supreme Sneak. Stealth checks have advantage unless the rogue moved more than half its speed this turn.
- 2024 Thief: Supreme Sneak. Its Stealth Attack Cunning Strike keeps the Hiding condition through the attack, then asks at the end of the turn whether the rogue is behind cover.
- Third-party Pugilist (Squared Circle): Heavyweight.
## Automated Items:
- 2014 and 2024: Cap of Water Breathing and Potion of Water Breathing.
- 2024: Manifold Tool. Transform turns it into any Artisan's Tools and sets its Tool Check activity to that tool.
- 2024: Wraps of Unarmed Power +1, +2 and +3.
## Automated Feats:
- Third-party Close Combat Artillerist (Grim Hollow).
## Automated Monster Features:
- 2024 Shield Guardian: Bound and Protection. Bound's Bind activity picks the amulet wearer.
## Automated Spells:
- 2014 and 2024: Water Breathing.
## Generic Macros:
- New `environment` generic for scenes, levels and regions: Underwater, No Air, Breathable Air, Extreme Cold, Extreme Heat and High Altitude.
- New `breathing` generic for items and effects: the creature breathes water, or doesn't need to breathe.
- `specialItemUse` follows an `attackTypes` config on its item, offering only attack activities of those attack types.
- `hide` gives the system's Hiding condition, with the Stealth total as the DC to find the creature. Attacking ends it. It no longer takes an effect or looks for a Supreme Sneak item, and gains `dc`, a formula the Stealth check must reach.
## Bug Fixes:
- 2024 Cunning Action's Hide ends when the rogue attacks, like the Hide action.
- The 2014 Master's Amulet no longer transfers damage when an attack misses.
- Mass apply and the medkit no longer match items named Gems, Gemstone, Jewelry, Rowboat, Silver Coffer, Spell Scroll, Wooden Ladder, Window, Pit, Iron Door or Patch. These items only supply Robe of Useful Items and the Decks of Miscellany and Wonder.
- Artificer tool requirements accept any equipped item with a Tool Check activity for the required tool.
- Tinker's Magic and Adventurer's Atlas cancel without spending uses when the required tools are missing.
- 2024 Wicker Token prompts for recipients after a long rest, optionally including off-scene party members, and touch spells now reach token carriers.
- Select Damage Type skips the system's damage dialog when a damage part has several types, so the damage type is only asked once.
- Boots of the Winding Path highlights the spaces the wearer occupied this turn and no longer offers the wearer's current space.
- Fire Storm cubes can be placed side by side on grids where a 10-foot cube is not a whole number of spaces.
- The Explode weapon mastery's 5-foot sphere is centered on the chosen point.
- These effects end at the end of the current turn instead of the next one: 2014 and 2024 Disengage, 2014 Brace (Melee) and Brace (Ranged), 2014 Aura of Alacrity, 2014 and 2024 Dread Ambusher, 2024 Rage of the Wilds (Eagle) and 2024 Branches of the Tree.
- 2014 Distant Spell offers spells whose range is in meters or miles.
- Sneak Attack plays its ranged animation for ranged attacks and targets out of reach, and its melee animation otherwise.
- 2014 Animate Objects summons its objects again.
- 2014 Giant's Havoc and 2024 Battering Roots add their reach bonus once instead of twice.
- 2024 Steel Wind Strike spends a spell slot, rolls a separate attack and damage for each target, and plays its animation again.
- The `teleport` generic's near a target option measures from the target's edge, so spaces next to Large and bigger creatures can be chosen.

# 2.1.7 Pre-Release:
## Update Notes:
- Requires CAT 0.1.7.
- Firearms have their own weapon type and Firearms proficiency. New weapon properties: Barrel, Blackpowder, Blaring, Burst Fire, Cumbersome, Explosive, Loud, Magazine, Recoil, Spread Fire and Twinned Barrel.
- CPR's firearms are base weapons, so characters can choose them for weapon masteries.
- The 2014 Exandria firearms have Reload and Repair activities, which replace the Reload Firearm and Repair Firearm features.
- Attack riders from an item are only offered while the item is equipped, and attuned when it needs attunement.
- Damage bonuses limited to cantrips also apply to the weapon attack of a blade cantrip such as True Strike.
## Automated Class Features:
- 2014 Bard Subclasses: College of Creation, College of Glamour, College of Lore, College of Swords and College of Valor.
- 2024 Bard Subclasses: College of Dance, College of Glamour, College of Lore and College of Valor.
## Automated Feats:
- 2024: Healer.
## Automated Equipment:
- 2014: All-Purpose Tool, Armor of Safeguarding, Bad News, Blackrazor, Blood Spear, Blunderbuss, Boots of Elvenkind, Charlatan's Die, Crown of Daffodils, Crystal Blades, Danoth's Visor, Deck of Illusions, Deck of Miscellany, Deck of Wonder, Dragon Vessel, Dragon-Touched Focus (Slumbering and Stirring / Chromatic, Stirring / Gem), Dragon's Wrath Weapon, Eldritch Claw Tattoo, Eyes of Minute Seeing, Eyes of the Eagle, Firearm, Firearm (CR), Grovelthrash, Guardian Emblem, Hand Mortar, Healer's Kit, Insignia of Claws, Javelin of Lightning, Jewel of Three Prayers (Dormant), Lantern of Revealing, Last Stand Armor, Master's Amulet, Musket, Mystery Key, Palm Pistol, Pariah's Shield, Pepperbox, Pistol, Ring of Spell Storing, Robe of Useful Items, Ruin's Wake, Stormgirdle, Wand of the War Mage, Wings of Flying and Wraps of Dyamak.
- 2024: Blackrazor, Boots of Elvenkind, Charlatan's Die, Dancing Greatsword, Dancing Longsword, Dancing Rapier, Dancing Scimitar, Dancing Shortsword, Deck of Illusions, Eyes of Minute Seeing, Eyes of the Eagle, Force Gauntlet, Fork of Eddy Summoning, Harkon's Bite, Healer's Kit, Javelin of Lightning, Lantern of Revealing, Lucent Destroyer, Mask of Monstrous Forms, Mystery Key, Orb of Damara, Rifle (Automatic), Ring of Spell Storing, Robe of Useful Items, Thunderbuss, Wand of the Precocious Apprentice, Wand of the War Mage and Wings of Flying.
- Third-party: Barron's Blunderbuss, Blunderbuss (Steinhardt's), Blunderbuss of the Grinning Sinner, Double-Barrel Shotgun, Dragon Rifle (Grim Hollow), Flame Bellows, Meat Hookshot, Silver Eagle Musket and Titanstone Knuckles.
## Automated Actions:
- 2014 and 2024: Stabilize.
## Automated Monster Features:
- 2014 Shield Guardian: Bound.
## Summons:
- New summon: Eldritch Eddy, for the Fork of Eddy Summoning.
## Generic Macros:
- New generic macro: `firearm`. A natural roll at or below the misfire score misses and damages the firearm, and a damaged or broken firearm can't attack. Its Repair activity rolls a Tinker's Tools check, and a failure breaks the firearm. It also applies the Recoil, Blaring and Explosive properties.
- New generic macro: `immuneAutoSucceed`. Targets with immunity to any conditions the activity would apply will succeed their check, save, skill or tool roll.
- New generic macro: `contextAdvantage`. Before a chosen ability check, saving throw, skill or tool check, CAT asks whether to roll it with advantage. Chosen conditions stop the offer. Aspect of the Beast: Bear, Danger Sense (2014), Form of the Beast (Warlock), Unarguable Wizardry, Amulet of the Lycanthrope and Spirit Totem's Unicorn Spirit use it.
- `weaponAnimation` also animates a weapon's save activities, such as a cone or burst of fire.
- `ignoreCover` and `damageBonusToOneRoll` skip items that aren't equipped, or aren't attuned when they need attunement.
## Animations:
- Weapon Attack fires a bullet for firearms and plays a smoke puff when a firearm misfires. Explosive firearms add an explosion on a hit.
- Weapon Attack swings for a melee attack with a firearm, and melee animations follow the rolled damage type. New projectile: Flame Jet.
## Bug Fixes:
- Spirit Guardians and Cacophonic Shield animations match the size of their area.

# 2.1.6 Pre-Release:
## Update Notes:
- Requires CAT 0.1.6.
- Weapon Mastery is applied by CAT. Battering Roots offers Push or Topple through it.
## Automated Features:
- 2024 Fighter: Tactical Master.
## Homebrew Options:
- New settings menu: Homebrew Options.
  - DMG Cleave: the 2014 Dungeon Master's Guide cleaving rule. Leftover melee damage that drops a creature carries to another creature within reach. It applies at any hit points or only at full hit points.
  - BG3 Weapon Actions: equipped weapons gain Baldur's Gate 3 weapon actions as activities, using the weapon's own attack and damage.
## Weapon Masteries:
- Valda's Gunslinger: Automatic, Explode, Scatter and Sighted.
- Grim Hollow: Brutal, Defending, Disarming, Entangling, Scatter (Grim Hollow), Set, Strong Draw and Swift.
- Northlands: Pull.
## Bug Fixes:
- Metamagic's rerolled damage dice update the roll's total.

# 2.1.5 Pre-Release:
## Update Notes:
- Requires CAT 0.1.5.
## Breaking:
- `areaAnimation` is merged into `spellAnimation` as its Area Animation. Both of `spellAnimation`'s animations now default to none.
- `advancedMeleeAttack` is replaced by `weaponAnimation` with Advanced on. An empty Activity now animates every activity.
## Automated Spells:
- 3rd level: Haste (2014 and 2024). Lethargy follows each version's rules when the spell ends.
## Automated Equipment:
- 2014: Elixir of Health, Oil of Sharpness, Potion of Advantage, Potion of Aqueous Form, Potion of Diminution, Potion of Fire Breath, Potion of Giant Size, Potion of Growth, Potion of Heroism, Potion of Invisibility, Potion of Invulnerability, Potion of Maximum Power, Potion of Poison, Potion of Speed and Potion of Vitality.
- 2024: Elixir of Health, Oil of Sharpness, Potion of Diminution, Potion of Fire Breath, Potion of Growth, Potion of Heroism, Potion of Invisibility, Potion of Invulnerability, Potion of Poison, Potion of Speed and Potion of Vitality.
- Maximize Damage and Double Damage, for critical and fumble tables.
- Potions of Diminution, Fire Breath, Giant Size, Growth and Poison have homebrew configs.
## Generic Macros:
- New generic macros: `modifyNextDamage`, `rolledDuration` and `weaponAnimation`. `weaponAnimation` plays a weapon animation after each attack roll.
- `spellAnimation` has an Animate Self Utility option. It plays the Target Animation on the user for self-only utility activities.
- `extraAttack` skips `weaponAnimation` when it plays its own animation.
## Animations:
- New animation: Weapon Attack. It picks a swing, throw or shot from the base weapon and ammunition, tinted for non-physical damage.
- Weapon Attack lists the system's base weapons and ammunition. Weapons without their own animation use one for their damage type.
- Advanced Melee Attack works with the free JB2A module.
- Dancing Sword (2014): the floating weapon lunges at its target on each Dancing Attack.
- Dancing weapons (2014) animate their normal attack with `weaponAnimation`.
- Cloudkill's cloud uses JB2A's green ambient fog when JB2A Patreon is installed, and slides with the cloud's drift instead of fading out and back in.
## Bug Fixes:
- Enlarge/Reduce effects still resize and animate after their item is gone.

# 2.1.4 Pre-Release:
## Update Notes:
- Requires CAT 0.1.4.
- Spirit Guardians and Cacophonic Shield are placed regions again instead of auras. Creatures moved by the same movement roll their saves together.
- Spirit Guardians and Cacophonic Shield leave the caster's allies unaffected. Turn on Choose on Cast to pick the unaffected creatures when the spell is cast.
- CPR posts a welcome card to the GM once per world, with a link to the Coven's Discord and the Automation Sources tour.
- Channel Divinity (Paladin) and Channel Divinity (Cleric) are offered for both the PHB and the SRD version of the feature.
- Flash of Genius fires the `flashOfGeniusUsed` called event after it is used.
## Automated Spells:
- 2024: Lucky Charm and Sanctum of the Shepherd.
- 6th level:
  - 2014: Chain Lightning, Conjure Fey, Disintegrate, Globe of Invulnerability, Investiture of Flame, Investiture of Ice, Investiture of Stone and Tasha's Otherworldly Guise.
  - 2024: Chain Lightning, Circle of Death, Disintegrate and Globe of Invulnerability.
- 7th level:
  - 2014: Conjure Celestial, Crown of Stars, Fire Storm and Teleport.
  - 2024: Conjure Celestial, Fire Storm and Teleport.
- 9th level:
  - 2024: Power Word Heal, Power Word Kill, Time Stop and Wish.
## Automated Class Features:
- 2024 Artificer: Advanced Artifice, Magic Item Adept and Magic Item Master.
- 2024 Cartographer: Adventurer's Atlas, Guided Precision, Ingenious Movement, Mapping Magic and Superior Atlas.
- 2024 Druid: Primal Order: Magician.
- 2024 Circle of Wicker: Bewitched Effigy, Soulbound Poppet, Wicker Rising, Wicker Token and Wicker Zenith.
- 2024 Monk: Disciplined Survivor.
- 2024 Warrior of the Street: Air Dash, Combo, K.O. and Special Moves: Energy Blast, Guard Breaker and Uppercut.
- 2024 Paladin: Abjure Foes, Aura of Courage, Aura of Protection, Radiant Strikes and Restoring Touch.
- 2024 Oath of the Noble Genies: Aura of Elemental Shielding, Elemental Rebuke, Elemental Strike, Genie's Splendor and Noble Scion.
- 2024 Barbarian Subclasses: Path of the Berserker, Path of the Muscle Wizard, Path of the Wild Heart, Path of the World Tree, and Path of the Zealot.
- 2014 Barbarian Subclasses: Path of the Ancestral Guardian, Path of the Beast, Path of the Berserker, Path of the Totem Warrior, Path of Wild Magic, and Path of the Zealot.
## Automated Species Features:
- 2014 Plasmoid: Amorphous and Natural Resilience.
- 2024 Dhampir: Spider Climb, Trace of Undeath and Vampiric Bite.
- 2024 Mandrake: Entangling Vines and Root Magic.
- 2024 Grim Hollow heritage traits: Battlefield Control, Burst of Speed, Centered, Climber, Hunter's Instinct, Natural Attack (Claws) and Pack Hunter.
- 2024: Resourceful.
## Automated Feats:
- 2014: Precise Strike.
- 2024: Exploit Opening, Family First and Tireless Reveler.
- 2024 Charm Twister: Old Blessing and Twisted Hex.
- 2024 Resolution of the Syndicate: Quick Strike and Resilient.
## Summons:
- New summon: Bewitched Effigy, with Sacrifice, Soothe and Ward profiles.
## Generic Macros:
- New generic macros: `heroicInspiration` and `pushOnHit`.
- `choiceRemoveCondition` can let the target choose, and removes the chosen conditions together. It skips the prompt when only one condition can be removed. It can keep the use when the creature has none of the listed conditions, and can offer to end conditions with the creature's reaction.
- `grapple` applies its extra conditions through CAT's grapple.
- `proneOnHit` has a Maximum Size option.
- `auraDesignation` has a Choose on Cast option. When it is off, `notDesignatedBySource` affects only the source's enemies.
- `ignoreCover` with total cover no longer has the target refused by Midi-QOL.
- `spellAnimation` tells its animation whether the roll dropped each target to 0 HP.
- `areaAnimation` has an Area Only option. When it is on, the animation plays only for activities with an area.
## Animations:
- New animations: Chain Lightning, Conjure Celestial, Crown of Stars, Disintegrate, Fire Storm, Globe of Invulnerability and Teleport.
## Bug Fixes:
- Nature's Wrath spends Channel Divinity again.
- Channel Divinity (Paladin) has 3 uses from level 11, and Channel Divinity (Cleric) 2014 uses the class scale.
- Empowered Strikes rolls its die with the Force damage.
- Martial Arts uses the Monk die scale.
- Tinker's Magic casts Mending.
- Several class features that showed as available after being applied now show as up to date.
- Blink, Banishment and Banishing Smite no longer use Midi-QOL's deprecated save success flag.

# 2.1.3 Pre-Release:
## Update Notes:
- Requires CAT 0.1.3.
- Summon spells use CAT's summon generic. The CPR `summon` generic is removed.
- Wall spells are drawn on the canvas as lines, rings or panels. Depending on the spell they block sight or movement, push creatures aside, give each panel its own hit points or cover one side with a harmful area.
- Magic Missile's darts launch from an arc around the caster.
- Find Familiar delivers touch spells through the closest of several familiars from the same spell.
## Automated Spells:
- 1st level:
  - 2014: Armor of Agathys, Arms of Hadar, Bless, Burning Hands, Chaos Bolt, Charm Person, Chromatic Orb, Compelled Duel, Detect Magic, Earth Tremor, Faerie Fire, Fog Cloud, Frost Fingers, Grease, Guiding Bolt, Hail of Thorns, Heroism, Ice Knife, Magic Missile, Sanctuary, Shield, Shield of Faith, Tasha's Caustic Brew, Thunderwave and Veil of Dusk.
  - 2024: Animal Friendship, Armor of Agathys, Arms of Hadar, Bane, Bless, Burning Hands, Charm Person, Chromatic Orb, Command, Compelled Duel, Detect Magic, Faerie Fire, False Life, Fog Cloud, Forest Guard, Grease, Guiding Bolt, Hail of Thorns, Heroism, Ice Knife, Magic Missile, Sanctuary, Shield, Shield of Faith, Spellfire Flare, Sprout Foliage and Thunderwave.
- 2nd level:
  - 2014: Borrowed Knowledge, Crown of Madness, Darkbolt, Detect Thoughts, Dragon's Breath, Dust Devil, Enlarge/Reduce, Flame Blade, Flaming Sphere, Flock of Familiars, Gust of Wind, Healing Spirit, Heat Metal, Hold Person, Magic Weapon, Maximilian's Earthen Grasp, Mirror Image, Moonbeam, Pass without Trace, Ray of Enfeeblement, Rime's Binding Ice, Scorching Ray, Shadow Blade, Spike Growth, Spiritual Weapon, Spray of Cards, Summon Beast, Vortex Warp, Warding Bond, Wither and Bloom and Zone of Truth.
  - 2024: Aid, Alter Self, Animal Messenger, Arcane Vigor, Barkskin, Blindness/Deafness, Blood Sacrifice, Blur, Calm Emotions, Crown of Madness, Death Armor, Detect Thoughts, Dragon's Breath, Enlarge/Reduce, Find Steed, Flame Blade, Flaming Sphere, Gust of Wind, Heat Metal, Hold Person, Magic Weapon, Mirror Image, Moonbeam, Pass without Trace, Ray of Enfeeblement, Scorching Ray, Spike Growth, Spiritual Weapon, Summer Winds, Summon Beast, Warding Bond and Zone of Truth.
- 3rd level:
  - 2014: Antagonize, Aura of Vitality, Beacon of Hope, Bestow Curse, Blink, Call Lightning, Conjure Animals, Crusader's Mantle, Elemental Weapon, Fly, Gaseous Form, Hunger of Hadar, Hypnotic Pattern, Life Transference, Lightning Arrow, Sleet Storm, Slow, Spirit Guardians, Spirit Shroud, Summon Lesser Demons, Summon Shadowspawn, Summon Undead, Switcheroo, Thunder Step, Tidal Wave, Vampiric Touch, Wall of Sand, Wall of Snow, Wall of Water and Wind Wall.
  - 2024: Aura of Vitality, Beacon of Hope, Bestow Curse, Blink, Cacophonic Shield, Call Lightning, Conjure Animals, Crusader's Mantle, Elemental Weapon, Fly, Gaseous Form, Hunger of Hadar, Hypnotic Pattern, Lightning Arrow, Sleet Storm, Slow, Spirit Guardians, Summon Undead, Vampiric Touch and Wind Wall.
- 4th level:
  - 2014: Aura of Life, Aura of Purity, Banishment, Blight, Conjure Minor Elementals, Conjure Woodland Beings, Death Ward, Fire Shield, Guardian of Faith, Guardian of Nature, Ice Storm, Raulothim's Psychic Lance, Shadow of Moil, Sickening Radiance, Spirit of Death, Storm Sphere, Summon Aberration, Summon Construct, Summon Elemental, Vitriolic Sphere, Wall of Death and Wall of Fire.
  - 2024: Aura of Life, Aura of Purity, Banishment, Blight, Charm Monster, Conjure Minor Elementals, Conjure Woodland Beings, Death Ward, Fire Shield, Guardian of Faith, Ice Storm, Summon Construct, Summon Elemental, Vitriolic Sphere and Wall of Fire.
- 5th level:
  - 2014: Bigby's Hand, Circle of Power, Cloudkill, Conjure Elemental, Danse Macabre, Dawn, Destructive Wave, Far Step, Holy Weapon, Insect Plague, Mass Cure Wounds, Skill Empowerment, Summon Celestial, Summon Draconic Spirit, Synaptic Static, Wall of Force, Wall of Light and Wall of Stone.
  - 2024: Animate Objects, Antilife Shell, Circle of Power, Cloudkill, Conjure Elemental, Destructive Wave, Dream, Insect Plague, Mass Cure Wounds, Steel Wind Strike, Summon Celestial, Summon Dragon, Synaptic Static, Wall of Force and Wall of Stone.
- Higher level:
  - 2014: Summon Fiend, Wall of Ice, Wall of Thorns, Wall of Gloom and Prismatic Wall.
  - 2024: Conjure Fey, Summon Fiend, Wall of Ice, Wall of Thorns and Prismatic Wall.
## Automated Class Features:
- 2014: Artificer base class and all infusions.
- 2014 summon features: Wild Surge (Path of Wild Magic), Spirit Totem (Circle of the Shepherd), Summon Wildfire Spirit (Circle of Wildfire), Animating Performance (College of Creation), and Manifest Echo, Echo Avatar, Legion of One, Reclaim Potential and Unleash Incarnation (Echo Knight).
- 2024: Artificer base class.
## Automated Equipment:
- 2014: Bigby's Beneficent Bracelet and the Dancing Greatsword, Longsword, Rapier, Scimitar and Shortsword.
- 2024: Boots of the Winding Path, Helm of Awareness, Mind Sharpener, Repulsion Shield and Spell-Refueling Ring.
## Summons:
- New summons: Aberrant Spirit, Animated Object, Bestial Spirit, Bigby's Hand, Celestial Spirit, Construct Spirit, Dancing Item, Dancing Sword, Draconic Spirit, Dust Devil, Earthen Hand, Echo Knight, Elemental Spirit, Feywild Spirit, Fiendish Spirit, Flaming Sphere, Force Sculpture, Forest Guard, Guardian of Faith, Healing Spirit, Intangible Spirit, Otherworldly Steed, Reaper Spirit, Shadow Spirit, Spectral Animals, Spirit Totem, Spiritual Weapon, Undead Spirit, Wall Panel and Wildfire Spirit.
## Generic Macros:
- New generic macros: `areaAnimation`, `endIfUnaffected`, `ignoreCover`, `inheritCastLevel`, `moveRegion`, `reflectOnHit`, `wallPanels` and `wallPermanence`.
- New aura filters: `auraDesignation`, `grappledBySource`, `notDesignatedBySource` and `summonerOfSource`.
- `attackRider` and `nextHitRider` can also target creatures near the hit target, and can play an animation on each hit target.
- `banish` can play an animation when the creature leaves and returns. A banishment that runs its full duration leaves the creature away.
- `damageBonusToOneRoll` can require a hit and can be limited to targets within a distance of the attacker. `@scaling` in its bonus resolves to the creating spell's upcast levels.
- `inheritCastLevel` uses pact slots and honours a cast level bonus on the concentration effect.
- `multiSingleTarget` skips its dialog when there is only one target, and can combine attacks into one attack roll per target.
- `reflectOnHit` can be limited to once per turn, and can roll from the item a transferred effect sits on.
- `selectDamageType` has a Remember Choice option that offers "Don't ask again this combat". Pact of the Blade, Heart of the Storm, Channel Divinity and Awakened Spellbook offer it too.
- `selectDamageType` can ask once when the spell is cast and reuse that type.
- `targetCreatureTypes` has Exclude Summoner, Maximum CR and Minimum Intelligence options, and Choose Targets always removes the user.
- `teleport` can move creatures that failed their save, move the user near a target, swap places with a target that failed its save, bring allies along and leave the user out of the activity's targets. Its range accepts formulas.
- `useOnEvent` can fire at the start or end of the owner's turn.
## Homebrew Options:
- Compelled Duel distance, Ice Knife explosion radius, Chaos Bolt bounce range and damage types, Forest Guard shrub range and die, Shadow Blade dice, Mirror Image duplicate AC, Summon Beast speeds and attacks, Find Steed fly speed and damage types, Healing Spirit and Summer Winds creature types, Enlarge/Reduce size steps, Dragon's Breath dice, Ray of Enfeeblement damage multiplier, Wither and Bloom Hit Dice, Alter Self dice and Animate Objects extra objects.
## Animations:
- New generic animations: Area Spell and Wall, with a style for each wall spell.
- New animations: Alter Self, Animate Dead, Antilife Shell, Armor of Agathys, Arms of Hadar, Banishment, Bigby's Hand, Bless, Blindness/Deafness, Blink, Blur, Burning Hands, Call Lightning, Calm Emotions, Charm Person, Chromatic Orb, Cloudkill, Compelled Duel, Crown of Madness, Detect Magic, Detect Thoughts, Divine Smite, Dust Devil, Earth Tremor, Enlarge/Reduce, Faerie Fire, Far Step, Fire Shield, Flame Blade, Flaming Sphere, Fly, Fog Cloud, Frost Fingers, Grease, Guiding Bolt, Gust of Wind, Hail of Thorns, Healing Spirit, Heat Metal, Hex, Hunter's Mark, Ice Knife, Ice Storm, Maximilian's Earthen Grasp, Mirror Image, Moonbeam, Prismatic Wall, Rime's Binding Ice, Sanctuary, Shadow Blade, Sleet Storm, Spellfire Flare, Spike Growth, Spirit Guardians, Spiritual Weapon, Spray of Cards, Summer Winds, Tasha's Caustic Brew, Thunder Step, Tidal Wave, Vortex Warp, Wall of Fire, Warding Bond, Wither and Bloom and Zone of Truth.
## Bug Fixes:
- `pushOnFail` and `pullOnFail` no longer stop later macros in the same roll.
- `attackRider` no longer adds the rider's damage to the weapon roll when it has no bonus formula.
- Dreadful Aspect, Turn the Faithless, Fey Presence, Nature's Wrath and Whispering Aura no longer affect their user. Whispering Aura also skips its summoner.
- Manifest Mind's activities show on the actor sheet and are favorited after manifesting.
- Banishing Smite and Stalker's Flurry hide their helper activities through CAT instead of dnd5e riders.
- Tricksy's Darkness ends at the end of the fey's next turn, or earlier when Summon Fey's concentration ends.
- Fey Presence, Form of Dread, Countercharm and Lance of Lethargy no longer end a turn early when you are last in initiative.
- Branding Smite lasts 1 minute instead of ending at the start of your next turn.
- Hex's ability choice no longer depends on the language's ability abbreviations.
- Steady Aim and the fey spirit's Fuming end at the end of the current turn instead of the start of your next one.
- Shocking Grasp and Staggering Smite end on the target's next turn instead of yours.
- Channel Divinity refunds its use when you choose None or close the dialog.
- `summon` with Replace Existing no longer hides the new summon's activities.
- Summon uses and formulas resolve `@mod` from the summoning activity.
- `bladeSpell` no longer fast forwards.
- `pushOnFail`, `pullOnFail` and `pullOnHit` move the target with any chosen animation.

# 2.1.2 Pre-Release:
## Update Notes:
- Automated Cantrips:
  - 2014: Blade Ward, Booming Blade, Chill Touch, Green-Flame Blade, Lightning Lure, Mind Sliver, Sapping Sting, Shocking Grasp, Thorn Whip and Toll the Dead.
  - 2024: Acid Splash, Blade Ward, Chill Touch, Dissolution, Guidance, Mind Sliver, Resistance, Shocking Grasp, Thorn Whip, Toll the Dead and True Strike.
- New generic macros: `bladeSpell`, `pullOnFail`, `pullOnHit` and `spellAnimation`.
- New generic animations: Beam Spell, Buff Spell, Burst Spell and Touch Spell.
- New animations: Booming Blade, Green-Flame Blade and True Strike.
- Effects that end on an attack, a spell cast or reaching 0 HP use midi-qol's special durations, following CAT 0.1.2. Items already in a world need their automation reapplied.
- `teleport` only allows spaces the user can see. Turn off its Require Sight option for teleports that need no sight.
- Automations log why they stopped early to the CAT Troubleshooter's Logs tab. Problems a player can fix still show a notification, and missing item data or configuration shows a warning.
## Bug Fixes:
- `preventDeath`: "Include Killed Outright" now includes damage that kills outright. It previously excluded it.
- Relentless Endurance no longer works against damage that kills outright. Strength of the Grave still does.
- `summon`: "Maximum Distance" also dismisses summons when the summon moves. Mage Hand vanishes when moved more than 30 feet away.
- Careful Spell, Sculpt Spells and Control Undead grant automatic save successes on the triggering roll instead of through a temporary effect.
- Heightened Spell, Hound of Ill Omen and Magical Ambush grant save disadvantage on the triggering roll instead of through a temporary effect.
- Find Familiar: the touch activity finds the familiar, and recasting while a familiar is summoned is refused without spending the slot.
- Fixed Crimson Lash erroring when its dialog is cancelled, Improved Brutal Strike applying to non-attacks, and Summon Aberration erroring when its actor or features are missing.

# 2.1.1 Pre-Release:
## Update Notes:
- Requires dnd5e 6.0 or later, CAT 0.1.0, midi-qol 14.6.0 or later, and DAE 14.6.0 or later.
- Compendiums are migrated to dnd5e 6. Effects use native expiry, roll modes and token keys instead of DAE special durations, midi advantage flags and ATL keys.
- Items already in a world need their automation reapplied.
- New generic macro: `itemRecovery`.
## Bug Fixes:
- Rage, Bladesong and contested checks no longer spend their uses or spell slots when blocked or cancelled.
- Darkness: the "Spreads Around Corners" option works again, without Walled Templates.
- Superior Inspiration, Perfect Self and Perfect Focus recover uses when you roll initiative.
- Also fixed: Aspect of the Wilds, Brutal Critical, Dedicated Weapon, Drake Companion, Extended Spell, Fall, Fiendish Vigor, Find Familiar, Hex, Hex Warrior, Hound of Ill Omen, Hunter's Mark, Manifest Mind, Movement Animation, Natural Attunement, Pact of the Blade, Pact of the Chain, Protection, Psychic Blades, Spell Thief, Steady Aim, Stunning Strike, Summon Fey, Unarmored Defense, Undead Thralls and Wild Shape.

# 2.0.4 Pre-Release:
## Update Notes:
- CPR for v14 does not contain all automations that previously existed in V13.
- Requires CAT version 0.0.9.
- Generic Macros:
  - `selectDamageType`, for attacks whose damage has more than one type.
  - `{type}Bonus` and `reroll{Type}WithBonus`, where type is check, save, skill, or tool.
  - `choiceRemoveCondition` with `turnStart` and `turnEnd` variants. Prompts to remove the source of a status effect.
  - `attackRider`, an activity offered as an extra damage option on a hit, rolled after the attack.
  - `attackBonus`, the attack roll variant of `{type}Bonus`.
  - `contestedCheck`, rolling the user's best listed skill or ability as the activity's check DC.
  - `proficiencyChoice`, applying an effect for a chosen skill or tool proficiency.
  - `redirectAttack`, a reaction moving an incoming attack to a nearby creature.
  - `restoreUses`, restoring an item's uses through one of its activities.
  - `specialItemUse`, using another item without spending its action.
  - `summonModifier`, adding an effect or magical weapons to matching summons.
  - `useOnEvent`, using an activity after a short or long rest.
  - `nextHitRider`, adding damage and a rider activity to the caster's next qualifying hit.
  - `targetCreatureTypes`, dropping targets outside the chosen creature types, with an optional checklist of targets for area activities.
  - `saveToEndWhenFar`, a save at the end of the creature's turn that ends the effect when the creature is farther than a set distance from its source.
  - `banish`, hiding a token while its effect lasts.
- Removed the `passiveAura` generic macro. Aura features, including Countercharm and Hand of Death, use CAT's `aura` generic.
- The `aura` generic macro moved to CAT. Aura items already in a world need their automation reapplied.
- Infused Strikes exposes its formula and range, Exceptional Training its damage type, and Stalker's Flurry a separate Sudden Strike range.
- Inspiring Smite and Control Undead expose a class identifier, and Inspiring Smite its range.
- Wilting Smite spends its two dice from any class's Hit Dice or a Sangromancy Dice pool.
- Crimson Lash and Wilting Smite offer the Full-Blooded, Sangromantic Initiate and Stage 3 Boon: Sangromancy Specialist pools alongside Stolen Power. Each pool's die size is configurable.
- Find Familiar and Find Steed list actors from a folder of that name in any Actor compendium, not just the world.
## Bug Fixes:
- Summon Aberration: the summon's features are fetched in one pass, so a missing pack item no longer leaves a half built summon behind.
- Stalker's Flurry: Mass Fear now targets creatures around the creature you hit rather than around you, no longer asks you to save against your own effect, and its save ability was missing.
- Darkness: real darkness now works for cube and rectangle regions, not just spheres.
- Hex: the caster's effect is now a child of the concentration effect, so dropping concentration removes it.
- Eldritch Invocations: Pact of the Chain now finds the familiar by summon identifier, so it works with more than one copy of Find Familiar on the sheet.
- Summon Aberration sets the summon's challenge rating from the caster's proficiency again, which the v13 conversion dropped.
- Warping Implosion and the teleport generic pass the animation's own config through to it. Nothing forwarded those options, so a configured teleport animation always ran on its defaults.
- Generic Macros:
  - `damageBonusToOneRoll` gains `targetWounded` and `targetEffects`.
  - `skillBonus` and `toolBonus` gain `proficientOnly`.
  - `summon` gains `moveActivityId`, `maxDistance` and `replaceExisting`.
  - `teleport` gains `rangeFromRoll`.
  - `attackRider` gains `bonusDamageType`, `ownTurn`, `selfAsTouch`, `creatureTypeBonus` and `targetCreatureTypes`. It upcasts with the chosen slot and offers a free cast granted by another feature.
  - `damageBonusToOneRoll` gains `targetCreatureTypes`.
- Removed a duplicate Blessed Strikes: Potent Spellcasting item.
- Steady Aim: moving now spends the feature, and Infiltration Expertise is found again.
- Help: the ally's advantage ends after their next ability check, skill or tool roll.
- Beguiling Twist, Intimidating Presence and Nature's Wrath end their effect on one successful save.
- Instinctive Pounce
- Cunning Action
- Heightened Focus
- Perfect Focus
- Superior Defense
## Updated Legacy Automations:
- Dash
- Disengage (opportunity attack immunity needs gambits-premades)
- Dodge
- Help
- Hunter's Mark
- Misty Step
- Summon Fey
- Primal Companion
- Exceptional Training
- Drake Companion
- Colossus Slayer
- Favored Foe
- Dread Ambusher
- Umbral Sight
- Beguiling Twist
- Dreadful Strikes
- Indomitable
- Second Wind
- Martial Arts
- Unarmored Defense (Monk)
- Unarmored Movement
- Ki
- Slow Fall
- Stillness of Mind
- Diamond Soul
- Empty Body
- Perfect Self
- Dedicated Weapon
- Quickened Healing
- Focused Aim
- Death's Friend
- Evasion
- Eye for Weakness
- Ghost Walk
- Insightful Fighting
- Insightful Manipulator
- Master of Tactics
- Misdirection
- Psionic Power: Psionic Energy
- Psionic Power: Recovery
- Psychic Blades
- Rakish Audacity
- Rend Mind
- Sneak Attack
- Soul Blades: Homing Strikes
- Soul of Deceit
- Steady Aim
- Tokens of the Departed
- Wails from the Grave
- Whispers of the Dead
- Channel Divinity
- Lay on Hands
- Aura of Protection
- Aura of Courage
- Divine Smite
- Sacred Weapon
- Turn the Faithless
- Aura of Devotion
- Purity of Spirit
- Holy Nimbus
- Nature's Wrath
- Aura of Warding
- Guided Strike
- Aura of Conquest
- Inspiring Smite
- Peerless Athlete
- Aura of Alacrity
- Control Undead
- Dreadful Aspect
- Aura of Hate
- Dread Lord
- Aura of Clarity
- Countercharm
- Protection from Evil and Good
- Searing Smite
- Thunderous Smite
- Wrathful Smite
- Branding Smite
- Find Steed
- Blinding Smite
- Staggering Smite
- Find Greater Steed
## Updated Modern Automations:
- Dash
- Disengage (opportunity attack immunity needs gambits-premades)
- Dodge
- Help
- Hunter's Mark
- Misty Step
- Summon Fey
- Primal Companion
- Exceptional Training
- Share Spells
- Favored Enemy
- Dread Ambusher
- Shadowy Dodge
- Umbral Sight
- Beguiling Twist
- Dreadful Strikes
- Misty Wanderer
- Fey Reinforcements
- Nature's Veil
- Otherworldly Glamour
- Precise Hunter
- Bestial Fury
- Indomitable
- Second Wind
- Studied Attacks
- Tactical Mind
- Tactical Shift
- Martial Arts
- Unarmored Defense (Monk)
- Unarmored Movement
- Monk's Focus
- Uncanny Metabolism
- Deflect Attacks
- Slow Fall
- Self-Restoration
- Deflect Energy
- Disciplined Survivor
- Assassinate
- Cunning Strike
- Death Strike
- Devious Strikes
- Elusive
- Envenom Weapons
- Evasion
- Fast Hands
- Improved Cunning Strike
- Infiltration Expertise
- Mage Hand
- Mage Hand Legerdemain
- Magical Ambush
- Psionic Power
- Psychic Blades
- Psychic Veil
- Reliable Talent
- Rend Mind
- Second-Story Work
- Slippery Mind
- Sneak Attack
- Soul Blades
- Spell Thief
- Steady Aim
- Stroke of Luck
- Uncanny Dodge
- Versatile Trickster
- Channel Divinity (Paladin)
- Lay On Hands
- Nature's Wrath
- Paladin's Smite
- Divine Smite
- Searing Smite
- Thunderous Smite
- Wrathful Smite
- Protection from Evil and Good
- Shining Smite
- Wilting Smite
- Blinding Smite
- Staggering Smite
- Banishing Smite
- Hand of Death
- Full-Blooded
- Sangromantic Initiate
- Stage 3 Boon: Sangromancy Specialist
## Animations:
- Misty Step gains a color option.
- Flurry of Blows
- Step of the Wind

# 2.0.3 Pre-Release:
## Update Notes:
- CPR for v14 does not contain all automations that previously existed in V13.
- Requires CAT version 0.0.8.
- Added Generic: damageBonusToOneRoll, passiveAura, hide, pushOnFail, teleport
- Improved Generic: preventDeath gains saveActivity, dcFromDamage, excludeCritical, excludeDamageTypes
## Bug Fixes:
- Brutal Strike
- Generic: multiSingleTarget, proneOnHit, proneOnFail
- Empowered Evocation
- Song of Defense
- Greater Divine Intervention
- Overchannel
## Updated Legacy Automations:
- Eldritch Blast
- Eldritch Invocations: Agonizing Blast
- Eldritch Invocations: Devil's Sight
- Eldritch Invocations: Eldritch Smite
- Eldritch Invocations: Gift of the Protectors
- Eldritch Invocations: Grasp of Hadar
- Eldritch Invocations: Improved Pact Weapon
- Eldritch Invocations: Investment of the Chain Master
- Eldritch Invocations: Lance of Lethargy
- Eldritch Invocations: Maddening Hex
- Eldritch Invocations: One with Shadows
- Eldritch Invocations: Relentless Hex
- Eldritch Invocations: Repelling Blast
- Create Pact Weapon
- Hex Warrior
- Hexblade's Curse
- Master of Hexes
- Dark One's Blessing
- Dark One's Own Luck
- Radiant Soul
- Healing Light
- Fey Presence
- Misty Escape
- Form of Dread
- Grave Touched
- Tentacle of the Deeps
- Elemental Gift (Dao, Djinni, Efreeti, Marid)
- Genie's Vessel: Genie's Wrath (Dao, Djinni, Efreeti, Marid)
- Form of the Beast
- Amulet of the Lycanthrope
- Harkon's Bite
- Find Familiar
- Hex
- Darkness
- Font of Magic
- Metamagic: Careful Spell
- Metamagic: Distant Spell
- Metamagic: Empowered Spell
- Metamagic: Extended Spell
- Metamagic: Heightened Spell
- Metamagic: Quickened Spell
- Metamagic: Seeking Spell
- Metamagic: Subtle Spell
- Metamagic: Transmuted Spell
- Metamagic: Twinned Spell
- Psionic Spells
- Psionic Sorcery
- Psychic Defenses
- Telepathic Speech
- Revelation in Flesh
- Warping Implosion
- Favored by the Gods
- Eyes of the Dark
- Strength of the Grave
- Shadow Walk
- Umbral Form
- Hound of Ill Omen
- Heart of the Storm
- Channel Divinity (Cleric)
- Destroy Undead
- Harness Divine Power
- Blessed Strikes
- Potent Spellcasting
- Divine Strike
- Wild Shape
- Wild Companion
- Beast Spells
- Archery
- Defense
- Dueling
- Great Weapon Fighting
- Interception
- Protection
- Thrown Weapon Fighting
- Unarmed Fighting
- Unarmed Strike
## Updated Modern Automations:
- Channel Divinity (Cleric)
- Sear Undead
- Potent Spellcasting
- Improved Potent Spellcasting
- Divine Strike
- Divine Intervention
- Sneak Attack
- Cunning Action
- Wild Shape
- Wild Companion
- Elemental Fury
- Beast Spells
- Archery
- Defense
- Dueling
- Great Weapon Fighting
- Interception
- Protection
- Thrown Weapon Fighting
- Unarmed Fighthing
- Unarmed Strike
- Hand of Death
- Eldritch Blast
- Eldritch Invocations: Agonizing Blast
- Eldritch Invocations: Devil's Sight
- Eldritch Invocations: Fiendish Vigor
- Eldritch Invocations: Gift of the Protectors
- Eldritch Invocations: One with Shadows
- Eldritch Invocations: Pact of the Blade
- Eldritch Invocations: Pact of the Chain
- Eldritch Hex
- Awakened Mind
- Clairvoyant Combatant
- Create Thrall
- Magical Cunning
- Psychic Spells
- Thought Shield
- Steps of the Fey
- Feline Form
- Find Familiar
- Hex
- Summon Aberration
- Darkness

# 2.0.2 Pre-Release:
## Update Notes:
- CPR for v14 does not contain all automations that previously existed in V13.
- Requires CAT version 0.0.7.
## Updated Legacy Automations:
- Arcane Grimoire (+1, +2, +3)
- Brutal Critical
- Danger Sense
- Fast Movement
- Feral Instinct
- Indomitable Might
- Instinctive Pounce
- Persistent Rage
- Rage
- Reckless Attack
- Relentless Rage
- Unarmed Defense
- Bardic Inspiration
- Countercharm
- Font of Inspiration
- Magical Inspiration
- Superior Inspiration
- Natural Attunement
- Thrum of the Land
- Bladesong
- Song of Defense
- Song of Victory
- Chronal Shift
- Momentary Stasis
- Temporal Awareness
- Adjust Density
- Gravity Well
- Awakened Spellbook: Replace Damage
- Manifest Mind
- Arcane Ward
- Projected Ward
- Expert Divination
- Empowered Evocation
- Overchannel
- Potent Cantrip
- Sculpt Spells
- Grim Harvest
- Undead Thralls
- Durable Magic
- Absorb Elements
- Acid Arrow
- Animate Dead
- Animate Objects
## Updated Modern Automations:
- Intimidating Presence
- Aspect of the Wilds
- Brutal Strike
- Danger Sense
- Fast Movement
- Feral Instinct
- Improved Brutal Strike
- Indomitable Might
- Instinctive Pounce
- Persistent Rage
- Primal Knowledge
- Rage
- Reckless Attack
- Relentless Rage
- Unarmored Defense
- Bardic Inspiration
- Countercharm
- Font of Inspiration
- Superior Inspiration
- Words of Creation
- Disciple of Life
- Improved Warding Flare
- Warding Flare
- Blessing of the Trickster
- Blessed Strikes: Potent Spellcasting
- Greater Divine Intervention
- Lunar Form
- Archdruid
- Elemental Fury: Potent Spellcasting
- Wild Resurgence
- Heroic Warrior
- Empowered Strikes
- Heightened Focus
- Perfect Focus
- Superior Defense
- Nature's Wrath
- Lay on Hands
- Stalker's Flurry
- Foe Slayer
- Relentless Hunter
- Tireless
- Improved Cunning Strike
- Steady Aim
- Unarguable Wizardry
- Arcane Recovery
- Memorize Spell
- Chromatic Orb
- Acid Arrow
- Animate Dead

# 2.0.1 Pre-Release:
## Update Notes:
- This update does not contain any automations. Currently there are only a few generic features and animations for use with CAT.
- Added Advanced Melee animation and generic feature (converted from JB2A macro).
- Added Sneak Attack animation (not automation).
- Under the hood fixes in preparation of updating automations from V1.5.x.
- Requires CAT version 0.0.3.

# 2.0.0 Pre-Release:
## Update Notes:
- This update does not contain any automations. Currently there are only a few generic features and summon animations for use with CAT.

# 1.5.36 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes:
- Channel Divinity (Paladin, Cleric modern)
- Flash of Genius
- Deflect Attacks
- Compelled Duel

# 1.5.35 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Unarmed Strike (Monk, modern)
- Animate Objects
## New Legacy Content:
- Martial Arts
- Slow Fall
- Animate Objects (Thanks BinaryScrub)
## Bug Fixes:
- Iron Chin
- Fisticuffs
- Unarmed Strike (Pugilist)
- Savage Attacker (modern and legacy)
- Ki
- Stunning Strike (legacy)
- Mantle of Inspiration
- Eldritch Invocations: Agonizing Blast

# 1.5.34 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes:
- Tactical Mind
- Deflect Attacks
- Heart of the Storm
- Eldritch Invocations: Agonizing Blast
- Unarmed Strike (modern, all variants)
## API Update Notes
- Added `sockets.syntheticActivityDataRoll` for remotely rolling modified activities, e.g. with changed damage.
## API Bug Fixes:
- Effect Special Durations now work on enchantments.

# 1.5.33 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes:
- Celestial Revelation (Modern)

# 1.5.32 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Heavyweight
- Clean Finish
- Arcane Armor
- Armor Model
## New Legacy Content:
- Chronal Shift
- Temporal Awareness
- Momentary Stasis
## Bug Fixes:
- Toll the Dead (Legacy and Modern)
- Haymaker
- School of Hard Knocks
- Guardian of Faith (modern)
- Fisticuffs
- Heavy Hitter

# 1.5.31 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Legacy Content:
- Adjust Density
- Gravity Well
## Bug Fixes:
- Channel Divinity (Cleric, modern)
- Arcane Ward
- Tinker's Magic
## API Update Notes
- `CompendiumBrowser.select` has new filters, `compendium` and `systemIdentifier`.
## API Bug Fixes:
- An attempt at fixing the crosshairs class has been made. Ghost clicks shouldn't happen anymore (hopefully).

# 1.5.30 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Arcane Recovery
- Memorize Spell
## Bug Fixes:
- Channel Divinity (Cleric, modern)
## API Bug Fixes:
- The dialog app should no longer allow invalid selections on initial render for options with weights.

# 1.5.29 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
- This update includes a small adjustment for changes to advancements in DND5E v5.3.x. It is still compatible with DND5E v5.2.5
- Compendium pickers in the settings menu now display the source within brackets `[]` for compendiums with duplicate names.
## Bug Fixes:
- Protection
- Flash of Genius
- Flaming Sphere
- Dust Devil
- Conjure Fey
- Steel Defender
## API Bug Fixes:
- `tokenUtils.checkCover` now takes the highest value between token status effects and cover module calculations.

# 1.5.28 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Channel Divinity (Paladin)
- Nature's Wrath
## Bug Fixes:
- Healing Machine
- Enhanced Bond

# 1.5.27 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes:
- Underwater

# 1.5.26 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Instinctive Pounce
- Eldritch Invocations: Gift of the Protectors
## New Legacy Content:
- Instinctive Pounce
- Eldritch Invocations: Gift of the Protectors
- Artificer Infusions: Boots of the Winding Path, Helm of Awareness, Mind Sharpener
## Bug Fixes:
- Death Armor
- Ingenious Movement
- Generic Teleport
## API Bug Fixes:
- `activityUtils.isSpellActivity(activity)` is deprecated and replaced by `workflowUtils.isSustainedRoll(workflow)`. This helper identifies item rolls that should not trigger "...when a spell is cast" abilities. It now includes MidiQOL overtimes in this check.
- `socketUtils.firstOwner` now prioritizes a user's assigned actor if multiple owners are online.
- `dialogUtils.selectDocumentDialog` has an option to show item/activity uses.

# 1.5.25 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Force Gauntlet
## Bug Fixes:
- Medkit (Ownership Errors)
- Blood Sacrifice

# 1.5.24 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes:
- Grave Touched

# 1.5.23 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Legacy Content:
- Cruel

# 1.5.22 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content
- Death Armor
- Elemental Attunement
- Elemental Burst
- Stride of the Elements
- Elemental Epitome
## Bug Fixes
- Wails from the Grave
- Cleave Mastery
- Graze Mastery
- Topple Mastery
- Effect Descriptions
- Sneak Attack (modern)
- Umbral Sight (modern)
- Empowered Strikes
- Grapple Escape
- Generic Action: Choose Damage (Thanks Ferril)
## API Bug Fixes:
- Gridless Compatibility

# 1.5.21 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Awakened Mind
- Psychic Spells
- Clairvoyant Combatant
- Eldritch Hex
- Thought Shield
- Create Thrall
- Ghaal'Shaarat
- Perfect Weapon
- Runes of War
- Relentless Endurance (Thanks Peril)
## API Update Notes
- The icons used in `dialogUtils.selectDamageType` are now available under `constants.damageIcons`.

# 1.5.20 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes
- Martial Arts
- Scorching Ray
- Maneuver: Parry
- Quick Conditions UI
- Paladin's Smite
- Beguiling Magic
- Arcane Ward
- Lantern of Revealing
## New Legacy Content
- Maneuver: Maneuvering Attack

# 1.5.19 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## Bug Fixes:
- Studied Attack

# 1.5.18 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Studied Attack
- Summer Winds
## Bug Fixes:
- Emboldening Bond
- Protective Bond
- Heroic Inspiration
- Hail of Thorns
- Effect Immunity
- Cutting Words
- Mantle of Inspiration
- Psionic Energy
- Tandem Footwork
- Warrior of the Gods

# 1.5.17 Release:
## Update Notes:
- This is not a V14 update. An update for V14 is still a work in progress.
## New Modern Content:
- Ingenious Movement
- Superior Atlas
- Tinker's Magic
- Replicate Magic Item
- Magic Item Tinker
- Flash of Genius
- Battle Ready (Thanks Moto)
## New Legacy Content:
- Battle Ready (Thanks Moto)
## Bug Fixes:
- Generic Actions
- Adventurer's Atlas
- Guided Precision
- Mapping Magic
## API Update Notes
- Added a helper for prompting a selection from the DND5e compendium browser.
## API Bug Fixes:
- preTargeting Event for Embedded Macros

# 1.5.16 Release:
## New Legacy Content:
- Armored Casing
- Built for Success
- Healing Machine
- Mechanical Nature
## New Modern Content:
- Adventurers Atlas
- Guided Precision
- Mapping Magic
## Bug Fixes:
- Wails from the Grave

# 1.5.15 Release:
## New Legacy Content:
- Whispers of the Dead
- Death's Friend
- Ghost Walk
- Tokens of the Departed
- Wails from the Grave
## Bug Fixes:
- Vigilant Blessing
- Spirit Totem

# 1.5.14 Release:
## New Legacy Content:
- Spirit Totem
- Guardian Spirit
- Faithful Summons
## Bug Fixes:
- Grappled Condition

# 1.5.13 Release:
## New Modern Content:
- Heroic Warrior

# 1.5.12 Release:
## Bug Fixes:
- Wild Shape (Modern)
- Feline Form

# 1.5.11 Release:
## New Modern Content:
- Stage 3 Boon: Sangromancy Specialist
- Sangromantic Initiate
- Wilting Smite

# 1.5.10 Release:
## Bug Fixes:
- Cleave
- Savage Attacker
- Groundwork
- Rage
- Staggering Smite
- Hybrid Transformation
- Formulas
- Giant's Might
- BG3 Weapon Actions
- Potion of Diminution
- Potion of Grownth
- Blackrazor
- Enlarge
- Reduce
- Wildhunt
- Bestow Curse
- Enlarge / Reduce
- Hex

# 1.5.9 Release:
## Bug Fixes:
- Help Action

# 1.5.8 Release:
## Bug Fixes:
- Topple Mastery

# 1.5.7 Relaese:
## Bug Fixes:
- Sharpshooter (Thanks Bacon)
- Conjure Fey (Thanks Bacon)
- Conjure Minor Elementals (Thanks Bacon)
- Conjure Woodland Beings (Thanks Bacon)
- Arcane Ward (Thanks Bacon)
- Cosmic Omen (Thanks Bacon)

# 1.5.6 Release:
## Bug Fixes:
- Engulf Generic Monster Features
- Grave Touched

# 1.5.5 Release:
## Update Notes:
- This update fixes the remaining advantage and disadvantage changes missed by 1.5.0. (Thanks Bacon)

# 1.5.4 Release:
## New Modern Content:
- Stage 2 Boon: Inhuman Reflexes
- Stage 2 Boon: Undead Resilience
- Stage 2 Flaw: Greater Sanguine Curse
## Bug Fixes:
- Dreadful Strikes (Legacy and Modern)

# 1.5.3 Releaes:
## Update Notes:
- Added a time trigger generic monster feature. This can be used to trigger an activity to roll against on a target every configured interval. Combined with other generic features it's possible to make many long-term curse features. Such as a Slaad's mutating claw.
## Bug Fixes:
- Meat Shield (Thanks Bacon)
## API Update Notes:
- Added a time event with a `timeUpdated` pass to the API and embedded macros. See the time trigger generic action for an example.

# 1.5.2 Release:
## New Legacy Content:
- Channel Divinity (Paladin)
- Guided Strike

# 1.5.1 Release:
## Update Notes:
- Updated many items away from using depricated Midi-Qol flags.
- Modern blinded condition handling has been removed due to Midi-Qol better handling it now.

# 1.5.0 Release:
## Update Notes:
- CPR now requires the 5.2.5 D&D system.
- CPR now requires Midi-Qol 13.0.48 or higher.
- Invisibility condition handling has been removed due to Midi-Qol better handling it now.
- This update brings CPR up to date with recent Midi-Qol advantage and disadvantage changes.
## API Update Notes:
- Added `preAttackRollConfig`, `targetPreAttackRollConfig`, and `scenePreAttackRollConfig` to the API and embedded macros.

# 1.4.29 Release:
## New Modern Content:
- Down But Not Out (Thanks Bacon)
- School of Hard Knocks (Thanks Bacon)
- Herculean (Thanks Bacon)
- Shake It Off (Thanks Bacon)
## Bug Fixes:
- Bloodied But Unbowed (Thanks Bacon)
- Dig Deep (Thanks Bacon)

# 1.4.28 Release:
## New Modern Content:
- Dig Deep (Thanks Bacon)
- Haymaker (Thanks Bacon)
- Moxie-Fueled Fists (Thanks Bacon)
- Meat Shield (Thanks Bacon)
## Bug Fixes:
- Iron Chin (Thanks Bacon)

# 1.4.27 Release:
## Bug Fixes:
- Grave Touched

# 1.4.26 Release:
## Bug Fixes:
- Fork of Eddy Summoning

# 1.4.25 Release:
## New Modern Content:
- Blood Sacrifice
- Fork of Eddy Summoning
- Wand of the Precocious Apprentice
- Fisticuffs (Thanks Bacon)
- Iron Chin (Thanks Bacon)
- Moxie (Thanks Bacon)
- Bloodied But Unbowed (Thanks Bacon)
- Swagger Streak (Thanks Bacon)
- Heavy Hitter (Thanks Bacon)
- Groundwork (Thanks Bacon)
- Muscle Mass (Thanks Bacon)
## New Monster Content:
- Eldritch Eddy: Arcane Bolt, Eldritch Overload, Searing Swipe
## Bug Fixes:
- Escape Generic Monster Feature
- Invisible Condition

# 1.4.25 Release:
## Bug Fixes:
- Interception
- Wild Shape
- Legendary Actions Prompt

# 1.4.23 Release:
## Bug Fixes:
- Grave Touched
- I Fought, I Lived

# 1.4.22 Release:
## Bug Fixes:
- Effect Interface

# 1.4.21 Release:
## Bug Fixes:
- Moonbeam (Modern)
- Twilight Sanctuary
- Feline Form

# 1.4.20 Release:
## New Legacy Content:
- Umbral Form

# 1.4.19 Release:
## New Legacy Content:
- Eyes of the Dark
- Hound of Ill Omen
- Shadow Walk
## Bug Fixes:
- Protection
- Grappler (Thanks Bacon)

# 1.4.18 Release:
## Bug Fixes:
- Feline Form

# 1.4.17 Release:
## New Modern Content:
- Feline Form
## Bug Fixes:
- Wild Shape

# 1.4.16 Release:
## New Legacy Content:
- Debilitating Barrage

# 1.4.15 Release:
## New Modern Content:
- Fate Gambler
## Bug Fixes:
- Trick Shot
- Metamagic
- Harkon's Bite
- Insignia of Claws
- Firearm
- Tasha's Otherworldly Guise
- Dazzling Footwork
- Empowered Strikes

# 1.4.14 Release:
## New Legacy Content:
- Nylea's Votary
- Phenax's Devotee
## Bug Fixes:
- Unarmed Fighting Style (Thanks Bacon)
- Quick Conditions

# 1.4.13 Release:
## New Generic Monster Features:
- Engulf

# 1.4.12 Release:
## New Legacy Content:
- Form of the Beast (Warlock)
## New Modern Content:
- Mask of Monstrous Forms
## Bug Fixes:
- Martial Arts
- Forked Tongue

# 1.4.11 Release:
## Bug Fixes:
- Effect Interface
- Orb of Damara

# 1.4.10 Release:
## Bug Fixes:
- Fixed Release Manifest

# 1.4.9 Release:
## New Legacy Content:
- Darkbolt
## Bug Fixes:
- Cleave Mastery (Thanks Bacon)
- Summon Fey (Legacy & Modern)

# 1.4.8 Release:
## Update Notes:
- CPR Now requires 5.2.4 of the D&D system.
- Added token animation options to Form of Dread

# 1.4.7 Release:
## Update Notes:
- Marked previous update features as modern.

# 1.4.6 Release:
## New Modern Content:
- Stage 1 Boon: Fanged Bite
- Stage 1 Boon: Strigoi Bloodline
- Stage 1 Flaw: The Sanguine Curse

# 1.4.5 Release:
## New Modern Content:
- I Fought, I Lived
- I Pierced the Illusion
- I Survived to Tell the Tale
- Vampire's Plaything
## Bug Fixes:
- Cunning Action
- Form of Dread

# 1.4.4 Release:
## New Modern Content:
- Eldritch Invocations: Devil's Sight
- Eldritch Invocations: One with Shadows
## Bug Fixes:
- Form of Dread
## Update Notes:
- If you were using a custom image for your form of dread, you'll want to set it again in the medkit config.

# 1.4.3 Release:
## Bug Fixes:
- Moonbeam (Modern)

# 1.4.2 Release:
## New Modern Content:
- Orb of Damara
## Bug Fixes:
- Item DC checks will now properly take into account cast activities overwriting the save DC on spells.
- Shield Guardian: Spell Storing
- Aura of Vitality

# 1.4.1 Release:
## Update Notes:
- CPR now requires 5.2.3 of the D&D system.
- Circle casting currently has the "Distribute" option disabled until a solution can be found to make it work again. This is due to a change in the D&D system.
## Bug Fixes:
- Vex Mastery
- Pact of the Blade (Modern)
- Aura of Protection

# 1.3.168 Release:
## Bug Fixes:
- Celestial Revelation (Modern)
- Summon Wildfire Spirit (Legacy)

# 1.3.167 Release:
## Bug Fixes:
- Misty Step
- Spellfire Flare
- Aura of Protection

# 1.3.166 Release:
## Update Notes:
- Added range config option to Misty Step
## Bug Fixes:
- Wild Shape (Legacy)

# 1.3.165 Release:
## New Legacy Content:
- Extract Aspects
- Extort Truth
- Mind of Mercury
## Bug Fixes:
- Wild Shape (Legacy)

# 1.3.164 Release:
## Bug Fixes:
- Uncanny Metabolism

# 1.3.163 Release:
## New Legacy Content:
- Amulet of the Lycanthrope
## Bug Fixes:
- Harkon's Bite
- Insignia of Claws

# 1.3.162 Release:
## New Modern Content:
- Insightful Fighting
- Deflect Energy
- Disciplined Survivor
- Perfect Focus
- Self-Restoration
- Superior Defense

# 1.3.161 Release:
## Bug Fixes:
- Nightmare Haunting

# 1.3.160 Release:
## New Modern Content:
- Dream
## New Monster Content:
- Night Hag: Nightmare Haunting
## Bug Fixes:
- Reduce Max HP Generic Monster Feature

# 1.3.159 Release:
## New Modern Content:
- Spellfire Flare
- Dissolution
## Bug Fixes:
- Conjure Woodland Beings (Modern)
- Goblin Boss: Redirect Attack
- Forest Sage

# 1.3.158 Release:
## Bug Fixes:
- Effect Event

# 1.3.157 Release:
## New Modern Content:
- Eldritch Invocations: Agonizing Blast
- Eldritch Invocations: Fiendish Vigor
- Steps of the Fey
- Spellfire Spark
- False Life
## Bug Fixes:
- Strength of the Grave
- Eldritch Blast

# 1.3.156 Release:
## New Modern Content:
- Mount (Generic Action, Requires Rideable Module)
## API Update Notes:
- Added `actorCreated` and `actorDeleted` pass for effect events.

# 1.3.155 Release:
## Bug Fixes:
- Alert
- Summons and Companion Initiative

# 1.3.154 Release:
## New Legacy Content:
- Iroas's Devotee

# 1.3.153 Release:
## New Legacy Content:
- Heliod's Devotee
- Karametra's Devotee
- Nylea's Devotee
## Bug Fixes:
- Bless (Legacy and Modern)

# 1.3.152 Release:
## Bug Fixes:
- Purple Dragon Rook

# 1.3.151 Release:
## New Legacy Content:
- Channel Divinity: Magnificent Feast
## Bug Fixes:
- Transform Generic Feature
- Forest Sage

# 1.3.150 Release:
## New Monster Content:
- Carrion Crawler: Paralyzing Tentacles
- Hobgoblin Captain: Aura of Authority
- Pseudodragon: Sting
## Bug Fixes:
- Blade Flourish (Legacy)
## Update Notes:
- Added condition removed special durations to the CPR Medkit.

# 1.3.149 Release:
## New Legacy Content:
- Natural Attunement
- Thrum of the Land
- Jewel of Three Prayers (Dormant)
## New Monster Content:
- Ghoul: Claw

# 1.3.148 Release:
## New Modern Content:
- Eldritch Invocations: Pact of the Blade
- Lay On Hands
- Paladin's Smite
- Purple Dragon Rook
## API Update Notes:
- Enchantments on items will now also be checked for midi item triggers.

# 1.3.147 Release:
## New Modern Content:
- Heroic Inspiration (Enabled via mechanic settings)

# 1.3.146 Release:
## New Modern Content:
- Second Wind
- Tactical Mind
- Group Recovery
- Knightly Envoy
- Celestial Resistance
- Celestial Revelation
- Healing Hands

# 1.3.145 Release:
## Bug Fixes:
- Hail of Thorns (Legacy)

# 1.3.144 Release:
## Update Notes:
- Improved integration for MISC.
- Fixed Babel support.

# 1.3.143 Release:
## New Modern Content:
- Resistance
## Bug Fixes:
- Rage (Legacy)

# 1.3.142 Release:
## Update Notes:
- Added a homebrew ability selection for Aura of Protection (legacy).

# 1.3.141 Release:
## New Modern Content:
- Deflect Attacks
- Slow Fall
- Stunning Strike
- Empowered Strikes
- Heightened Focus
## Bug Fixes:
- Monk's Focus
- Unarmed Strike (Modern)
- Harkon's Bite

# 1.3.140 Release:
## New Modern Content:
- Cacophonic Shield

# 1.3.139 Release:
## Bug Fixes:
- Divine Smite
- Help Action
- Faerie Fire

# 1.3.138 Release:
## New Modern Content:
- Monk's Focus
- Unarmored Movement
- Uncanny Metabolism
## New Enhanced Animations:
- Monk's Focus (Thanks Eskiemoh)
## New Generic Monster Features:
- Transform
## Bug Fixes:
- Damage Turn Start Generic Feature
- Protection from Evil and Good
- Unarmored Defense (Barbarian)
- Unarmored Defense (Monk)

# 1.3.137 Release:
## Bug Fixes:
- Fixed DDBI compatibility.

# 1.3.136 Release:
## New Modern Content:
- Martial Arts
- Unarmored Defense (Monk)
## Update Notes:
- Adjusted the Medkit to better match items with their correct classes. For example Cleric's Channel Divinity should no longer be incorrectly added to Paladins. Multiclassed characters may still run into minor issues if class feature names are shared between classes.

# 1.3.135 Release:
## New Legacy Content:
- Misdirection
- Soul of Deceit

# 1.3.134 Release:
## New Modern Content:
- Mimic: Adhesive, Bite, Pseudopod
## Update Notes:
- Added ignore grapple size difference limits option to the auto grapple and escape generic monster features.
- Added a disadvantage on escape checks to the escape generic monster feature.
- Added restrained while grappled to the escape generic monster feature.
- Added Grapple Attack Advantage generic monster feature.

# 1.3.133 Release:
## Bug Fixes:
- Generic Actions

# 1.3.132 Release:
## New Modern Content:
- Brown Bear: Claw
- Zhentilar Soldier: Knock Down
## New Generic Monster Features:
- Auto Prone
## Bug Fixes:
- Goblin Warrior: Scimitar, Shortbow, Nimble Escape
- Goblin Boss: Scimitar, Shortbow
- Embedded Macros Code Editor (Thanks Tyler)
## Update Notes:
- Added tooltips to generic actions (Thanks Tyler)
- Added compact mode for CPR dialogs (Thanks Tyler)
- Generic actions will now add pull their descriptions from the system journal pages if the CPR journal entry is blank.

# 1.3.131 Release:
## API Bug Fixes:
- Item Event

# 1.3.130 Release:
## New Legacy Content:
- Insightful Manipulator
## New Modern Content:
- Goblin Warrior: Scimitar, Shortbow, Nimble Escape
- Goblin Boss: Scimitar, Shortbow, Nimble Escape, Redirect Attack
- Worg: Bite
## Bug Fixes:
- Arcane Armor (Legacy)
- Hexblade's Curse (Legacy)

# 1.3.129 Release:
## Bug Fixes:
- Guardian Armor (Legacy)
- Unarmed Strike (Tavern Brawler) (Modern)
- Brave (Legacy)
- Protection from Evil and Good (Legacy and Modern)
- Deflect Attack (Legacy)
- Experimental Elixir (Legacy)
- Healing Spirit (Legacy)
- UI Settings

# 1.3.128 Release:
## Bug Fixes:
- Guided Strike
- Potion of Poison
- Slasher
- Attempt to improve compatibility between UI scale settings and other modules.

# 1.3.127 Release:
## Bug Fixes:
- Shape-Shift

# 1.3.126 Release:
## New Monster Content:
- Vampire: Beguile, Bite, Charm, Grave Strike, Misty Escape, Shape-Shift, Vampire Weakness
## Bug Fixes:
- Charm Person (Modern)

# 1.3.125 Release:
## Bug Fixes:
- Transmuted Spell

# 1.3.124 Release:
## New Modern Content:
- Ring of Spell Storing
- Circle Forms
## New Legacy Content:
- Crown of Daffodils
## Bug Fixes:
- Wild Shape
- Ring of Spell Storing
- Steel Defender
- Metamagic
- Psionic Sorcery
- Aura of Vitality
- Conjure Animals
- Magic Missile
- Beguiling Magic
- Divine Intervention
- Blessed Healer
- Disciple of Life
- Conjure Minor Elementals
- Wish

# 1.3.123 Release:
## Bug Fixes:
- Lifesteal Generic Feature
- Parry Generic Feature
- Stone Rune
- Wild Shape
- Cast activities

# 1.3.122 Release:
## New Legacy Content:
- Healing Surge (Enable via the settings and use via the generic action)
## Bug Fixes:
- Hide
- Generic Actions
- Slasher

# 1.3.121 Release:
## Bug Fixes:
- Activity Hiding

# 1.3.120 Release:
## Bug Fixes:
- Generic Actions

# 1.3.119 Release:
## Bug Fixes:
- Primal Companion (Modern)
- Teleport (Legacy)

# 1.3.118 Release:
## New Modern Content:
- Circle Casting (Enable via the settings and use via the generic action)
- Deck of Illusions
## Bug Fixes:
- Topple
- Exploding Heals

# 1.3.117 Release:
## Bug Fixes:
- Manual Rolls and function terms (ie rolling hit die)
- Roll for Activity Generic Feature
## Update Notes:
- The following are now client settings: Enable Animations, Custom UI Button Scale, Custom UI Navigation Scale, Custom Sidebar, Custom Chat Messages
- You will need to re-set the above UI settings

# 1.3.116 Release:
## New Legacy Content:
- Forest Sage
## Bug Fixes:
- Dual Wielder

# 1.3.115 Release:
## New Modern Content:
- Attack
- Check Cover
- Dodge
- Fall
- Help
- Influence
- Knock Out
- Magic
- Ready
- Search
- Squeeze
- Stabilize
- Study
- Underwater
## Update Notes:
- Added a setting to have the add generic actions as one item instead of multiple.
- Added support for modern generic actions to the automatic add generic actions setting.
- Added a zero speed special duration to the CPR effect Medkit.
## Bug Fixes:
- Primal Companion (Modern)

# 1.3.114 Release:
## New Modern Content:
- Forest Guard
- Sprout Foliage
## Bug Fixes:
- CPR Description Journal
## API Update Notes:
- The `everyTurn` combat pass has been moved to trigger after `turnEnd` and before `turnStart` instead of after `turnStart`.

# 1.3.113 Release:
## Bug Fixes:
- ACC Integration

# 1.3.112 Release:
## Bug Fixes:
- War God's Blessing

# 1.3.111 Release:
## Bug Fixes:
- Harkon's Bite

# 1.3.110 Release:
## New Legacy Content:
- Harkon's Bite
- Shifting: Beasthide
## Bug Fixes:
- Control Undead
- Fey Step
- Enlarge / Reduce
- Fly
- Lightning Lure
- Scorching Ray
- Teleport

# 1.3.109 Release:
## New Legacy Content:
- Master of Tactics
## Bug Fixes:
- Help Action
- Sneak Attack
- Magical Inspiration

# 1.3.108 Release:
## API Update Notes:
- Added `thirdPartyUtils` to embedded macros and macro overwrites.

# 1.3.107 Release:
## Update Notes:
- Added a restrained while grappled config option to the auto grapple generic monster feature.
- Added an activity config option to the effect immunity generic monster feature.
- Added a restrained option to the tokenUtils grapple helper.
## Bug Fixes:
- Dread Ambusher

# 1.3.106 Release:
## New Monster Content:
- Sphinx of Wonder: Burst of Ingenuity

# 1.3.105 Release:
## New Legacy Content:
- Flight (Fairy)
- Absorb Elements
- Veil of Dusk
## New Modern Content:
- Fast Movement
- Eldritch Invocations: Pact of the Chain
- Magical Cunning
## Bug Fixes:
- Baleful Interdict
- Item Medkit
- Missing Setting Localizations
- Brand of Castigation
## Update Notes:
- CPR now requires D&D system version 5.1.10!

# 1.3.104 Release:
## Bug Fixes:
- Item Medkit

# 1.3.103 Release:
## API Bug Fixes:
- D20 event reinstated.

# 1.3.102 Release:
## Bug Fixes:
- The previous bugfix no longer consists of a brand new bug

# 1.3.101 Release:
## Bug Fixes:
- GM Fulfilling Rolls no longer auto-registers wrapper

# 1.3.100 Release:
## Bug Fixes:
- Effect token transformations incorrectly reverting.
- Reroll Save on Damage Generic Feature
## API Bug Fixes:
- Effect Created pass should properly trigger again.

# 1.3.99 Release:
## New Modern Content:
- Dreadful Strikes
- Otherworldly Glamour
- Beguiling Twist
- Fey Reinforcements
- Misty Wanderer
## Bug Fixes:
- Baleful Interdict

# 1.3.98 Release:
## New Legacy Content:
- Deck of Miscellany
- Deck of Wonder
## Bug Fixes:
- Death Ward
- Disintegrate
## API Update Notes:
- Added a D20 event with `preEvaluation`, `scenePreEvaluation`, `postEvaluation`, and `scenePostEvaluation` passes. These passes have also been added to embedded macros.
## API Bug Fixes:
- Enchantment effects on items will now properly trigger the `created` and `deleted` effect passes.

# 1.3.97 Release:
## Bug Fixes:
- Crimson Rite
- Item Medkit

# 1.3.96 Release:
## Update Notes:
- Added a module integration setting to automatically disable Convenient Effects on CPR, GPS, MISC, and ACC items. Enabled by default. (None of these modules make use of Convenient Effects)

# 1.3.95 Release:
## New Legacy Content:
- Charlatan's Die
## Bug Fixes:
- 3rd party feats should now correctly be picked up by the Medkit.
## API Update Notes:
- Added `utilityRollComplete`, `targetUtilityRollComplete`, and `sceneUtilityRollComplete`. These passes have also been added to embedded macros.

# 1.3.94 Release:
## New Legacy Content:
- Ruin's Wake
## Bug Fixes:
- Armor of Safeguarding
- Sanctuary

# 1.3.93 Release:
## Bug Fixes:
- Effect Medkit

# 1.3.92 Release:
## Bug Fixes:
- Item Medkit Event

# 1.3.91 Release:
## New Modern Content:
- Unarguable Wizardry
- “Cantrips”

# 1.3.90 Release:
## Bug Fixes:
- ACC Integration

# 1.3.89 Release:
## New Legacy Content:
- Hunter's Intuition
## Bug Fixes:
- Robe of Useful Items

# 1.3.88 Release:
## New Legacy Content:
- Robe of Useful Items
## Bug Fixes:
- Metamagic: Distant Spell (Legacy)
## API Updates:
- Added `updated` and `actorUpdated` to the item events.

# 1.3.87 Release:
## Bug Fixes:
- GM Detection Fixes

# 1.3.86 Release:
## Bug Fixes:
- GM Detection Fixes

# 1.3.85 Release:
## Bug Fixes:
- UI CSS Scaling

# 1.3.84 Release:
## New Modern Content:
- Conjure Animals
- Conjure Celestial
- Conjure Fey
- Conjure Minor Elementals
- Conjure Woodland Beings
## Bug Fixes:
- Arcane Jolt (Legacy)
- Archery
- Bardic Inspiration
- Cosmic Omen
- Cutting Words
- Disintegrate
- Disintegrate (Legacy)
- Dreadful Strikes (Legacy)
- Dueling
- Elemental Adept (Legacy)
- Healer
- Infectious Fury (Legacy)
- Infernal Conduit (Legacy)
- Insignia of Claws (Legacy)
- Interception
- Mantle of Inspiration
- Moonbeam
- Peerless Skill
- Psionic Energy (Legacy)
- Remarkable Recovery (Legacy)
- Tandem Footwork
- Warrior of the Gods
- Wrath of the Sea
## Update Notes:
- Modified `tokenUtils.getNewlyHitTokens` to `tokenUtils.getMovementHitTokens`, adding an option to specify whether to include tokens that were already in range of the moving token.
- Updated existing Illrigger features to be compatible with MCDM Class Bundle's naming.

# 1.3.83 Release:
## New Modern Content:
- Archdruid
- Aquatic Affinity
- Beast Spells
- Circle of the Land Spells
- Cosmic Omen
- Elemental Fury: Potent Spellcasting
- Elemental Fury: Primal Strike
- Full of Stars
- Improved Circle Forms
- Land's Aid
- Lunar Form
- Moonlight Step
- Nature's Sanctuary
- Nature's Ward
- Oceanic Gift
- Starry Form
- Stormborn
- Twinkling Constellations
- Wild Companion
- Wild Resurgence
- Wild Shape
- Wrath of the Sea

# 1.3.82 Release:
## Bug Fixes:
- Combat Mastery: Lies

# 1.3.81 Release:
## New Modern Content:
- Dread Ambusher
- Umbral Sight
- Stalker's Flurry
- Shadowy Dodge
## Bug Fixes:
- Share Spells
- Combat Mastery: Lies
- Slasher

# 1.3.80 Release:
## Bug Fixes:
- Infernal Conduit

# 1.3.79 Release:
## New Modern Content:
- Primal Companion
- Exceptional Training
- Bestial Fury
- Share Spells
- Guidance
## Bug Fixes:
- Primal Companion (Legacy)

# 1.3.78 Release:
## New Modern Content:
- Favored Enemy
- Tireless
- Relentless Hunter
- Nature's Veil
- Precise Mark
- Foe Slayer
## New Legacy Content:
- Deathstrike
- Devastator
- Dispater's Blessing
- Dispater's Interdiction: By the Throat
- Dispater's Interdiction: Dispater's Supremacy
- Dispater's Interdiction: Telekinetic Seal
- Invoke Hell
- Invoke Hell: Grand Strategist
- Invoke Hell: Punishment
- You Die on My Command!
## Bug Fixes:
- Forked Tongue (Legacy)
- Mantle of Majesty (Modern)
## Update Notes:
- Added `Move Finished` to Effect Medkit special durations.

# 1.3.77 Release:
## New Legacy Content:
- Interdict Boons: Last Word
- Interdict Boons: Shadow Shroud
- Interdict Boons: Unleash Hell
- Interdict Boons: Vengeful Shot
## Bug Fixes:
- Steady Aim (Modern)
- Strike of the Giants (Legacy)
- Warding Flare (Modern)

# 1.3.76 Release:
## New Legacy Content:
- Interdict Boons: Eyes of the Gate
- Interdict Boons: Hellish Frenzy
- Interdict Boons: Impaling Shot
- Interdict Boons: Iron Gaol
## Bug Fixes:
- Interdict Boons: Abating Seal
- Interdict Boons: Acheron's Chain
- Interdict Boons: Bedevil
- Interdict Boons: Conflagrant Channel
- Interdict Boons: Flash of Brimstone
- Interdict Boons: Hellsight
- Interdict Boons: Soul Eater
- Interdict Boons: Soul's Doom
- Interdict Boons: Styx's Apathy
- Interdict Boons: Swift Retribution
- Banishment (Legacy)
- Bolt of Imix
- Searing Scepter
- Baleful Interdict

# 1.3.75 Release:
## Update Notes:
- Effect Immunity generic monster feature should no longer trigger from DAE removing the effect to prevent stacking with a new one of the same name.

# 1.3.74 Release:
## Bug Fixes:
- Combat events
- Effect Immunity generic monster feature

# 1.3.73 Release:
## New Monster Content:
- Fire Giant Dreadnought: Shield Charge
- Fire Giant of Evil Fire: Bolt of Imix, Searing Scepter, Shrapnel Explosion
## Bug Fixes:
- Unarmed Strike (Modern)

# 1.3.72 Release:
## New Legacy Content:
- Interdict Boons: Acheron's Chain
- Interdict Boons: Conflagrant Channel
- Interdict Boons: Dis's Onslaught
- Interdict Boons: Flash of Brimstone
- Interdict Boons: Hellsight
- Interdict Boons: Soul's Doom

# 1.3.71 Release:
## Update Notes:
- The touch damage generic monster feature will now check and use item uses when relevant.

# 1.3.70 Release:
## New Legacy Content:
- Terrorizing Force
- Superior Interdict
- Infernal Majesty
- Master of Hell
## Bug Fixes:
- Custom Sidebar Button Scale Setting
- Custom Navigation Scale Setting
- Blood Price (Legacy)
## API Update Notes:
- Added `created` and `deleted` to template events.
## Update Notes:
- Added `End of Workflow` to Effect Medkit special durations.
- Added the ability to mark an effect on an item as a template effect (via the Effect Medkit). Note that this doesn't currently support overlapping spell effect rules, overlapping templates will result in multiple effects. This will be improved upon in the future.

# 1.3.69 Release:
## New Legacy Content:
- Blood Price
## Bug Fixes:
- Infernal Conduit (Legacy)
- Fanatical Focus (Modern)
- Bardic Inspiration (Modern)
- Peerless Skill (Modern)
- Stroke of Luck (Modern)
- Psionic Power

# 1.3.68 Release:
## New Legacy Content:
- Infernal Conduit
## Bug Fixes:
- GPS Medkit Support

# 1.3.67 Release:
## Bug Fixes:
- Preserve Life (Modern)

# 1.3.66 Release:
## New Legacy Content:
- Baleful Interdict
- Forked Tongue
- Combat Mastery: Bravado
- Combat Mastery: Brutal
- Combat Mastery: Inexorable
- Combat Mastery: Lies
- Combat Mastery: Lissome
- Combat Mastery: Unfettered
- Interdict Boons: Abating Seal
- Interdict Boons: Bedevil
- Interdict Boons: Soul Eater
- Interdict Boons: Styx's Apathy
- Interdict Boons: Swift Retribution
## Bug Fixes:
- Fixed interaction between quick conditions and some text inputs.
- Overchannel (Legacy)
- Fire Rune (Legacy)

# 1.3.65 Release:
## Update Notes:
- Added **Quick Conditions** setting, this adds a button to the Use Condition and Active Effect Condition fields on the midi tab on activities.
    - More information available at <https://github.com/chrisk123999/chris-premades/wiki/Info#quick-conditions>
    - The quick conditions interface is able to read values already in those fields. Please ping @Autumn225 on discord if you have any conditions that you want to be added.
    - Please stress test this feature and report any bugs or inaccuracies. The interface works well but I can't guarantee the conditions themselves.

# 1.3.64 Release:
## Bug Fixes:
- BG3 Weapon Actions
- Divine Strike
- Heated Body
- Touch Damage
- Armor of Agathys
- Fire Shield

# 1.3.63 Release:
## Bug Fixes:
- Hide (Legacy)

# 1.3.62 Release:
## Bug Fixes:
- Dreadful Strikes
## API Update Notes:
- Added `turnStartSource` and `turnEndSource` to the combat event passes. These are valid for effects, templates, and regions.

# 1.3.61 Release:
## New Modern Content:
- Supreme Sneak
## Bug Fixes:
- Thrown Weapon Fighting (Modern)
- Hide (Modern)
- Cunning Action (Modern)
- All macros that check for the attack type (ranged vs melee)
## Update Notes:
- CPR now requires D&D system version 5.1.9!

# 1.3.60 Release:
## New Modern Content:
- Fast Hands
- Second-Story Work
- Jump (Generic Action)
## Update Notes:
- The add generic actions to actors setting only currently supports legacy generic actions. Modern generic actions will be added to this setting in the future.

# 1.3.59 Release:
## Update Notes:
- Added support for an upcoming companion module.

# 1.3.58 Release:
## New Modern Content:
- Psychic Blades
- Soul Blades
- Psychic Veil
- Rend Mind
## Bug Fixes:
- Advantage Damage Bonus (Generic Monster Feature)
## Update Notes:
- Added forced save to the special durations section of the CPR Effect Medkit.

# 1.3.57 Release:
## New Modern Content:
- Psionic Power
## Bug Fixes:
- Arcane Jolt (Legacy)
- Dreadful Strikes (Legacy)
- Psionic Power: Psionic Energy (Legacy)
- Soul Blades: Homing Strikes (Legacy)
- Bardic Inspiration (Modern)
- Dazzling Footwork (Modern)
- Peerless Skill (Modern)
- Warrior of the Gods (Legacy)
- Channel Divinity (Modern)
- Shift: Wildhunt (Legacy)
## Update Notes:
- This update mostly consists of making older automations automatically apply missing scale values as well as adding more self-correcting resource consumption linking.
- Added a setting to manual rolls to use dice totals instead of overall totals. (Thanks Tyler)
- It is a known issue that Psi-Bolstered Knack isn't displaying changes to tool checks in the chat card. The next update to Midi-Qol should fix this.

# 1.3.56 Release:
## New Modern Content:
- Death Strike

# 1.3.55 Release:
## Bug Fixes:
- Starry Form (Legacy)
- Channel Divinity: Turn Undead (Legacy)
- Channel Divinity: Twilight Sanctuary (Legacy)
- Maneuvers: Feinting Attack (Legacy)
- Maneuvers: Lunging Attack (Legacy)
- Maneuvers: Quick Toss (Legacy)
- Maneuvers: Rally (Legacy)
- Maneuvers: Riposte (Legacy)
## Update Notes:
- DDBI is currently importing maneuvers with an extra space, you will need to rename them until that's corrected.
- If any CPR features are importing with resource consumption incorrectly set, please report it as a bug. Modern automations will self-correct but many old automations need to be updated and adjusted to make use of this feature.

# 1.3.54 Release:
## New Modern Content:
- Envenom Weapons
## Bug Fixes:
- Sneak Attack (Modern)

# 1.3.53 Release:
## New Modern Content:
- Versatile Trickster
- Spell Thief
- Assassinate
- Infiltration Expertise
## Bug Fixes:
- All automations that adjust targeting.

# 1.3.52 Releaes:
## Bug Fixes:
- Channel Divinity: Sacred Weapon

# 1.3.51 Release:
## Update Notes:
- Added a setting to disable all CPR animations.
- JB2A and Sequencer are no longer required modules (optional instead).

# 1.3.50 Release:
## New Modern Content:
- Magical Ambush
## API Update Notes:
- Added `sceneSituational` to ability checks, skill checks, aving throw, and tool check events.
- Added `targetSituational` to saving throw events.

# 1.3.49 Release:
## Bug Fixes:
- Countercharm

# 1.3.48 Release:
## Bug Fixes:
- Dash
- Disengage
- Effect Immunity Generic Monster Feature
## API Update Notes:
- Added `actorMunch` to the item event. Macros under this pass will be called after a character has finished being imported via DDBI. Requires DDBI version 6.5.7 or higher.

# 1.3.47 Release:
## New Modern Content:
- Mage Hand
- Mage Hand Legerdemain
## Bug Fixes:
- Sneak Attack (Modern)

# 1.3.46 Release:
## Bug Fixes:
- Added missing formula field to legacy sneak attack.
- Fixed troubleshooter.

# 1.3.45 Release:
## Bug Fixes:
- Summons (Fixed actor ownership issues)

# 1.3.44 Release:
## Update Notes:
- Added animation and sound options to Crown of Stars
- Added sound options to Steel Wind Strike
## Bug Fixes:
- Time Stop

# 1.3.43 Release:
## New Legacy Content:
- Crown of Stars
## Bug Fixes:
- Guided Strike

# 1.3.42 Release:
## New Modern Content:
- Steel Wind Strike
## New Enhanced Animations:
- Steel Wind Strike (Thanks Eskiemoh)

# 1.3.41 Release:
## New Modern Content:
- Time Stop
## Bug Fixes:
- Spirit Guardians

# 1.3.40 Release:
## Update Notes:
- Tweaked module setting checks.

# 1.3.39 Release:
## New Generic Monster Features:
- Failed by Amount
- Choose Damage Type
## Update Notes:
- Updated Troubleshooter
- Added module and module setting checks.
- Updated the Midi-Qol version minimum to 13.0.19.

# 1.3.38 Release:
## New Generic Monster Features:
- Activity On Effect Expiry
- Blood Frenzy
- Bloodied Frenzy
- Escape

# 1.3.37 Release:
## New Modern Features:
- Stroke of Luck
## New Generic Monster Features:
- Movement Bonus Activity (Features such as Charge or Gore)
- Special Item Use
## Bug Fixes:
- Sneak Attack (Modern)
- Form of Dread (Legacy)
## Update Notes:
- CPR now requires D&D system version 5.1.4!

# 1.3.36 Release:
## New Modern Content:
- Steady Aim
- Uncanny Dodge
- Evasion
- Reliable Talent
- Slippery Mind
- Elusive
## Update Notes:
- Updated Cunning Strike and Devious Strikes to support homebrew additions.

# 1.3.35 Release:
## Bug Fixes:
- Fixed duplicate pack names.

# 1.3.34 Release:
## New Modern Content:
- Suffocation Generic Action
- Dash Generic Action
- Disengage Generic Action
- Hide Generic Action
- Cunning Action
## New Generic Monster Features:
- Suffocate
- Roll for Activity. Note: Example "GMF - Chaos Claw" item included in the "CPR Miscellaneous" compendium.
## New Enhanced Animations:
- Dash Generic Action (Thanks Eskiemoh)
- Disengage Generic Action (Thanks Eskiemoh)
- Hide Generic Action (Thanks Eskiemoh)
- Cunning Action (Thanks Eskiemoh)
## Update Notes:
- The add generic actions to actors setting only currently supports legacy generic actions. Modern generic actions will be added to this setting in the future.

# 1.3.33 Release:
## New Modern Content:
- Improved Cunning Strike
## Bug Fixes:
- Sneak Attack
- Cunning Strike
- Devious Strikes

# 1.3.32 Release:
## New Modern Content:
- Sneak Attack
- Cunning Strike
- Devious Strikes
## Update Notes:
- Subclass automations that interact with sneak attack and cunning strike will be in a future update.

# 1.3.31 Release:
## New Modern Content:
- War God's Blessing
- Avatar of Battle
## New Generic Monster Features:
- Activity On Rest. Note: Example "GMF - Bite" item included in the "CPR Miscellaneous" compendium.
- Added Remove on Save and Activities config options to Reduce Max HP.
## Bug Fixes:
- Chat Message Dark Mode
## API Update Notes:
- Rest triggers now includes `data` in the `trigger` object, which has a `longRest` property.

# 1.3.30 Release:
## New Generic Monster Features:
- Reroll Save On Damage
## Bug Fixes:
- Auto Push
## Update Notes:
- Added more animation options to detect magic.

# 1.3.29 Release:
## Update Notes:
- Added item and actor medkit events to the embedded macros editor.
- Added tool check events to the embedded macros editor.

# 1.3.28 Release:
## Update Notes:
- Added tool checks to the special durations section of the CPR Effect Medkit.
## API Update Notes:
- Added tool check events.

# 1.3.27 Release:
## New Modern Content:
- War Priest
## Update Notes:
- Added Chat Message Dark Mode setting.
## API Update Notes:
- Added item and actor medkit events.

# 1.3.26 Release:
## Bug Fixes:
- NPC Medkit scrollbar
## Update Notes:
- Added Custom Sidebar Button Scale setting
- Added Custom Navigation Scale setting
- Added Custom Sidebar setting, makes the chat background solid and flips the scrollbar.

# 1.3.25 Release:
## New Modern Content:
- Guided Strike

# 1.3.24 Release:
## API Bug Fixes:
- Revert 1.3.21 changes to midi actor events. Fixes many things.

# 1.3.23 Release:
## Bug Fixes:
- Divine Smite

# 1.3.22 Release:
## Update Notes:
- Added Legendary Action Prompt setting. When enabled the GM will be prompted to use legendary actions between turns.

# 1.3.21 Release:
## New Modern Content:
- Invoke Duplicity
- Trickster's Transposition
- Improved Duplicity
## API Bug Fixes:
- Legacy and modern actor macros will now properly properly get triggered even if the rolled item is from a different set of rules.
- The summoned creature effect is now properly marked as modern or legacy depending on the source item.

# 1.3.20 Release:
## Bug Fixes:
- Armor of Agathys
- Dread Ambusher

# 1.3.19 Release:
## Bug Fixes:
- Armor of Agathys
- Aberrant Dragonmark
## Update Notes:
- Added "Attacked By Source", "Hit By Source", and "Hit By Another Creature" special durations to the CPR effect medkit.

# 1.3.18 Release:
## Bug Fixes:
- Dust Devil
## Update Notes:
- Added CSS fixes for generic monster features.

# 1.3.17 Release:
## Bug Fixes:
- Dust Devil
- Eyes of the Eagle

# 1.3.16 Release:
## New Legacy Content:
- Dust Devil (Thanks Beerbill)
## Bug Fixes:
- Custom status effect icons won't cause trouble with Monk's Little Details installed
- Embedded Macros
- Auto Push generic monster feature updated to include token size limits.

# 1.3.15 Release:
## Update Notes:
- Added an activity selector for many generic monster features.
- Updated the lifesteal generic monster feature to allow lifestealing from items other than itself.

# 1.3.14 Release:
## Update Notes:
- Added NPC settings to weapon mastery automation.

# 1.3.13 Release:
## New Modern Content:
- Blessing of the Trickster
## Bug Fixes:
- Wither and Bloom (Legacy)
## Update Notes:
- CPR now requires D&D system version 5.1.2 or higher!
- Added Czech translations. Thanks Lethrendis.

# 1.3.12 Release:
## Bug Fixes:
- Select Tool Everywhere Setting
- Troubleshooter

# 1.3.11 Release:
## Bug Fixes:
- All items with CPR hidden activities.

# 1.3.10 Release:
## New Modern Content:
- Warding Flare
- Improved Warding Flare
## New Legacy Content:
- Loxodon Serenity
## Update Notes:
- CPR now requires D&D system version 5.1.1 or higher!
- All pack data has been migrated, don't update to this version right before a game without testing.

# 1.3.9 Release:
## New Modern Content:
- Corona of Light

# 1.3.8 Release:
## New Modern Content:
- Radiance of the Dawn
## Bug Fixes:
- Tandem Footwork

# 1.3.7 Release:
## Bug Fixes:
- Fixed calling Midi's `completeItemUse` improperly - should fix a lot of things
- Blood Hunter Mutagens
- Fire Shield
- Insect Plague
- Actor-Token size syncing now respects original scale

# 1.3.6 Release:
## Bug Fixes:
- Fixed status icon replacement and disable non-condition status effects.

# 1.3.5 Release:
## Bug Fixes:
- Breath of the Dragon (Legacy)
- Settings menus
- Temporary Effects HUD

# 1.3.4 Release:
## Update Notes:
- First official V13 release
- Updated logo, created by Carly Thomas
- Added `images/LICENSE`
## Bug Fixes:
- Brutal Strike

# 1.3.3 Release:
## Bug Fixes:
- `genericUtils.updateTargets` (actually)

# 1.3.2 Release:
## Bug Fixes:
- Effect Interface
- `genericUtils.updateTargets`

# 1.3.1 Release:
## Bug Fixes
- Compendium pack-id header button
- Localization
## Update Notes:
- Added a setting in general that disables the movement performance notification
- Changed movement handling to better make use of v13's hooks
- Removed a bunch of deprecation-throwing code
- Renamed the modern compendia to be obviously modern

# 1.3.0 Release:
## Update Notes:
- First pass at v13/5.x compatibility. Full functionality far from guaranteed.
- In alignment with Foundry's standard for ApplicationV2 header controls, the medkit has been moved into the dropdown menu for any ApplicationV2 windows.

# 1.2.42 Release:
## Update Notes:
- Barring any critical bugfixes, this will be the last V12-compatible release for CPR
## Bug Fixes
- Antilife Shell
- Embedded Macros
- Maneuvers: Sweeping Attack (Legacy)
- Sharpshooter (Modern)

# 1.2.41 Release:
## Bug Fixes
- Alert (Modern)
- Chromatic Orb (Modern)
- Embedded Macros
- Item Medkit
- Relentless Endurance (Legacy)
- Spirit Shroud
- Summon Fey
- Unconscious condition

# 1.2.40 Release:
## Bug Fixes
- Aura of Vitality (Modern)
- Burning Hands (Modern)
- Chromatic Orb (Modern)
- Cloud Rune (Legacy)
- Colossus Slayer (Legacy)
- Fire Shield (Legacy & Modern)
- Grappler (Modern)
- Insignia of Claws (Legacy)
- Spirit Guardians (Modern)
- Starry Form (Legacy)
- Telekinetic (Modern)
## Update Notes:
- Added damage type config option to Guardian of Faith
- Added a setting that, if enabled, makes summoned tokens match the elevation of the summoner
- Additions to `CONFIG.DND5E.conditionTypes` will have visible `CR`/`CV` keys in the DAE field browser
- Medkitting any item with an ASI advancement no longer wipes that info
- The tour is now visible in the tours management application, and usable by players
- Fixed "Update Summon/Companion Initiative" settings

# 1.2.39 Release:
## Bug Fixes
- Magic Missile (Legacy & Modern)
- Shield (Modern)
- Healer

# 1.2.38 Release:
## Update Notes:
- Improved compatibility with scale values defined in the official premium modules that differ from those defined by DDBI, specifically for:
    - Arcane Jolt (Legacy)
    - Dreadful Strikes (Legacy)
    - Psionic Power: Psionic Energy (Legacy)
    - Soul Blades: Homing Strikes (Legacy)
    - Bardic Inspiration (Modern)
    - Cutting Words (Modern)
    - Dazzling Footwork (Modern)
    - Mantle of Inspiration (Modern)
    - Peerless Skill (Modern)
    - Tandem Footwork (Modern)
    - Warrior of the Gods (Modern)
## Bug Fixes
- Healer
- Booming Blade
- Protection
## API Updates:
- Teleportation will no longer trigger "passedThrough" template events

# 1.2.37 Release:
## New Modern Content:
- Healer's Kit
## Bug Fixes
- Alert
## API Updates:
- Modified all combat event logic to support unlinked scenes

# 1.2.36 Release:
## New Modern Content:
- Alert
- Crusher
- Elemental Adept
- Grappler
- Healer
- Heavy Armor Master
- Piercer
- Savage Attacker
- Sharpshooter
- Slasher
- Speedy
- Tavern Brawler
- Telekinetic
- Archery
- Defense
- Dueling
- Great Weapon Fighting
- Interception
- Protection
- Thrown Weapon Fighting
- Unarmed Fighting
## New Legacy Content:
- Dual Wielder
## Bug Fixes
- Grease
## API Updates:
- Added the "Item" event, which can run macros when an item is created, deleted, equipped, or unequipped. The "Create Item" event has been replaced with this. These macros will only run if the item is on an actor.
- Added a token created and token deleted pass to the movement event.
## Update Notes:
- Added Embedded Macros, which can be access via the Medkit after being enabled in general settings. Macros created here will executed by CPR using our extensive event system. This is similar to making macros using the DIME editor for Midi-Qol and DAE. Visit the macro writing channel on the CPR Discord for assistance and troubleshooting of embedded macros.

# 1.2.35 Release:
## Bug Fixes:
- Arcane Vigor (Modern)
- Scorching Ray (Legacy & Modern)
- Eyes of the Eagle (Legacy)
- BG3 Weapon Actions

# 1.2.34 Release:
## Bug Fixes:
- Aberrant Dragonmark (Legacy)
- Animal Messenger (Modern)
- Arcane Vigor (Modern)
- Chain Lightning (Legacy & Modern)
- Sleet Storm (Modern)
- Wither and Bloom (Legacy)
- Zone of Truth (Legacy & Modern)
- Piercing Strike (BG3 weapon action)
- Arcane Ward (Legacy)
- Awakened Spellbook (Legacy)
- Dragon-Touched Focus (Legacy)
- Expert Divination (Legacy)
- Globe of Invulnerability (Legacy & Modern)
- Grim Harvest (Legacy)
- Hunger of Hadar (Modern)
- Overchannel (Legacy)
- Potent Spellcasting (Legacy)
- Sculpt Spells (Legacy)
- Spell Turning (Generic Monster Feature)
- Twinned Spell (Legacy)

# 1.2.33 Release:
## Bug Fixes:
- Heroism (Legacy & Modern)
- Hunter's Mark (Modern)
- True Strike (Modern)
- Green-Flame Blade (Legacy)
- Booming Blade (Legacy)
- Strike of the Giants (Legacy)
- Unarmed Strike (Monk) (Legacy)
- Spike Growth (Modern)
## API Update Notes:
- itemUtils.getMod is now activityUtils.getMod

# 1.2.32 Release:
## New Modern Content:
- Summon Aberration
- Summon Beast
- Summon Celestial
- Summon Construct
- Summon Dragon
- Summon Fey
- Summon Fiend
- Summon Undead
## New Legacy Content:
- Sentinel at Death's Door
- Aura of Clarity
## Bug Fixes:
- Shield (Modern)
- Spirit Shield (Legacy)
- Cutting Words (Modern)
- Beacon of Hope (Legacy & Modern)
- Last Stand Armor (Legacy)
- Summon Fey (Legacy)
- Summon Elemental (Legacy)
- Legacy Paladin Auras

# 1.2.31 Release:
## Bug Fixes:
- Bardic Inspiration (Legacy)
- Disintegrate (Legacy)
- Lifesteal (Generic)
## API Bug Fixes:
- Combat Event

# 1.2.30 Release:
## New Modern Content:
- Mirror Image
## Bug Fixes:
- Spirit Guardians (Modern)
- Brutal Strike (Modern)
- Battering Roots (Modern)
- Grappler (Legacy)
- Spirit Shield (Legacy)
- MTB compatibility
## API Update Notes:
- Regions can now apply CPR midi actor events.
## Update Notes:
- There have been many under the hood changes to the event system. Don't update to this version right before your game!

# 1.2.29 Release:
## New Modern Content:
- Globe of Invulnerability
- Gust of Wind
- Heroism
- Hex
- Hunger of Hadar
- Ice Storm
- Insect Plague
- Sanctuary
- Shocking Grasp
- Sleet Storm
- Synaptic Static
- Teleport
- Warding Bond
## Bug Fixes:
- Wrathful Smite (Modern)
- Rage (Modern)
- Globe of Invulnerability (Legacy)
## Update Notes:
- Savage Attacker now provides the average damage of the attack.

# 1.2.28 Release:
## Bug Fixes:
- Item Medkit
- Blur (Modern)
- Spirit Guardians (Modern)
- Misty Escape (Legacy)
- Shield (Legacy)
- Starry Form (Legacy)
## Update Notes:
- Updated all spell automations to have their non-initial-cast activities marked as spell activities.
- Improved Blessed Strikes: Potent Spellcasting and Divine Strike should be re-medkitted.

# 1.2.27 Release:
## New Modern Content:
- Divine Intervention
- Greater Divine Intervention
## API Bug Fixes:
- Enchantments applied to items will now trigger CPR macros attached to them.

# 1.2.26 Release:
## Bug Fixes:
- Zone of Truth (Modern)

# 1.2.25 Release:
## Bug Fixes:
- Automated Animations integration
- Magic Missile (Legacy & Modern)
- Eldritch Blast (Legacy & Modern)
- Unarmed Strike (Tavern Brawler) (Legacy)
- Dragon Vessel (Legacy)
- Shield (Legacy)
- Twinned Spell (Legacy)
- Grease (Modern)
## Update Notes:
- Due to how CPR macros function, legacy twinned spell can only be used with legacy spells. The spell selection dialog for it has been updated to reflect this.

# 1.2.24 Release:
## New Modern Content:
- True Strike
- Mass Cure Wounds
- Spiritual Weapons
- Flame Blade
- Gaseous Form
- Spirit Guardians
## Bug Fixes:
- Cloudkill (Modern)
- Eldritch Blast (Legacy)
- Cloud Rune (Legacy)
- Fire Rune (Legacy)
- Stone Rune (Legacy)
- Gaseous Form (Legacy)

# 1.2.23 Release:
## Bug Fixes:
- Fey Step (Legacy)

# 1.2.22 Release:
## New Modern Content:
- Eldritch Blast
- Elemental Weapon
- Enlarge/Reduce
- Faerie Fire
- Find Familiar
- Fire Shield
- Fire Storm
- Flaming Sphere
- Fly
- Fog Cloud
- Grease
- Guardian of Faith
- Guiding Bolt
- Heat Metal
- Hold Person
- Hypnotic Pattern
- Magic Missile
- Melf's Acid Arrow
- Mind Sliver
- Misty Step
- Pass without Trace
- Protection from Evil and Good
- Scorching Ray
- Shield
- Shield of Faith
- Spike Growth
- Thorn Whip
- Thunderwave
- Toll the Dead
- Vampiric Touch
- Vitriolic Sphere
- Wall of Fire
- Zone of Truth
## New Enhanced Animations:
- Fey Step (Legacy) (Thanks Eskiemoh)
## Bug Fixes:
- Celestial Revelation (Radiant Consumption) (Legacy)

# 1.2.21 Release:
## New Modern Content:
- Aura of Purity
- Bestow Curse
- Cloudkill
- Compelled Duel
- Crown of Madness
- Crusader's Mantle
- Darkness
- Death Ward
- Destructive Wave
- Detect Magic
- Disintegrate
- Dragon's Breath
- Hunter's Mark
## Bug Fixes:
- Searing Smite (Legacy)
- Bestow Curse (Legacy)
- Blinding Smite (Legacy)
- Chain Lightning (Legacy)
- Crown of Madness (Legacy)
- Fire Shield (Legacy)
- Green-Flame Blade (Legacy)
- Hold Person (Legacy)
- Holy Weapon (Legacy)
- Magic Missile (Legacy)
- Spirit Guardians (Legacy)
- Teleport (Legacy)
- Toll the Dead (Legacy)
- Warding Bond (Legacy)
- Wither and Bloom (Legacy)
- Wrathful Smite (Legacy)
- Aberrant Dragonmark (Legacy)
- Blade Flourish (Legacy)
- Blessed Healer (Legacy)
- Breath of the Dragon (Legacy)
- Channel Divinity: Nature's Wrath (Legacy)
- Fighting Style: Unarmed Fighting (Legacy)
- Grim Harvest (Legacy)
- Maneuvers: Sweeping Attack (Legacy)
- Overchannel (Legacy)
- Primal Companion (Legacy)
- Rend Mind (Legacy)
- Stone Rune (Legacy)
- Celestial Revelation (Radiant Consumption) (Legacy)
- Crystal Blade (Legacy)
- Grovelthrash (Legacy)
- Master's Amulet (Legacy)
- Pariah's Shield (Legacy)
- Potion of Poison (Legacy)
- Wraps of Dyamak (Legacy)
- Ability Drain (Generic)
- Damage Turn Start (Generic)
- Lifesteal (Generic)
- Reduce Max HP (Generic)
- Compendium Medkit
- Manual Rolling
## Update Notes:
- The Item Medkit will now inform you if the item you're looking at has a valid automation for the _other_ ruleset, and offers a button to swap versions in that case.

# 1.2.20 Release:
## Bug Fixes:
- Wish (Modern)

# 1.2.19 Release:
## New Modern Content:
- Wish
## Bug Fixes:
- Potent Spellcasting (Modern)
- Blessed Healer (Modern)
- Focused Aim (Legacy)
- Compendium Medkit
- Integration with MISC (Modern Content)

# 1.2.18 Release:
## New Modern Content:
- Blessed Healer
## Bug Fixes:
- Psionic Sorcery (Modern)
- Metallic Breath Weapon (Legacy)

# 1.2.17 Release:
## New Legacy Content:
- Psionic Spells
- Telepathic Speech
- Psionic Sorcery
- Psychic Defenses
- Revelation in Flesh
- Warping Implosion
## Bug Fixes:
- Astral Trance (Legacy)

# 1.2.16 Release:
## Bug Fixes:
- Crusader's Mantle (Legacy)
- Superiority Dice (Legacy)
- Metallic Breath Weapon (Legacy)
- Favored Foe (Legacy)
- Master's Amulet (Legacy)
- Overtime Creator
## API Bug Fixes:
- Midi Apply Damage Event

# 1.2.15 Release
## New Modern Content:
- Moonbeam
## Bug Fixes:
- Item Medkit
- Improved Blessed Strikes: Potent Spellcasting (Modern)

# 1.2.14 Release:
## Bug Fixes:
- Actor Medkit

# 1.2.13 Release:
## New Modern Content:
- Disciple of Life
- Preserve Life
## Bug Fixes:
- Item Medkit
- Channel Divinity
## API Updates:
- The combat event will now pass along the turn information to the trigger.
- Templates will now be flagged with the rules version of the item they're tied to, when relevant.

# 1.2.12 Release:
## New Modern Content:
- Divine Order: Thaumaturge
- Channel Divinity
- Blessed Strikes: Divine Strike
- Blessed Strikes: Potent Spellcasting
- Sear Undead
- Improved Blessed Strikes: Divine Strike
- Improved Blessed Strikes: Potent Spellcasting
## Bug Fixes:
- Gunslinger (Legacy)

# 1.2.11 Release:
## New Modern Content:
- Combat Inspiration
## Bug Fixes:
- Blur (Modern) (Thanks SagaTympana)

# 1.2.10 Release:
## New Modern Content:
- Peerless Skill
## API Updates:
- Added a post event for check, save, and skill events.

# 1.2.9 Release:
## Bug Fixes:
- Magic Missile (Legacy)
- Auras
- Item Medkit
- Masteries

# 1.2.8 Release:
## Bug Fixes:
- Grapple (Legacy)

# 1.2.7 Release:
## New Legacy Content:
- Spirit Shield (Thanks SagaTympana)
- Vengeful Ancestors (Thanks SagaTympana)
## Update Notes:
- The CPR Medkit will now always check the rules on an item for matches. Previously only CPR automations were checked.

# 1.2.6 Release:
## Bug Fixes:
- Cutting Words (Modern)

# 1.2.5 Release:
## Bug Fixes:
- Cutting Words (Modern)

# 1.2.4 Release:
## New Modern Content:
- Cutting Words
## API Update Notes:
- Ability Check and Skill Check events now have a sceneBonus trigger.

# 1.2.3 Release:
## Bug Fixes:
- Monk's Token Bar Compatibility
- Healing Spirit (Legacy)

# 1.2.2 Release:
## Bug Fixes:
- DSN Compatibility
- Generic Monster Features
- Agonizing Blast (Legacy)
- Vitality of the Tree (Modern)
- Condition Resistance and Vulnerability

# 1.2.1 Release:
## New Legacy Content:
- Eldritch Invocations: Lance of Lethargy
## Bug Fixes:
- Sharpshooter (Legacy)
- Piercer (Legacy)
- Sneak Attack (Legacy)
- Effect Interface

# 1.2.0 Release:
## Update Notes:
- This version of CPR requires the D&D 4.3.1 system!
- The following update notes only apply to those who haven't been using the beta version of CPR.
- CPR has been updated to make use of activities whenever possible, in many cases obsoleting the need for synthetic item uses. This allows many automations to be more easily modified and homebrewed.
- Temporarily available features (such as the "Move" functionality of the Dawn spell) are configured as activities on the parent item when possible. These will be dynamically unhidden when necessary (and added to "favorites" while unhidden).
- Items which were previously used entirely synthetically (like Scorching Ray's "Bolt" spell feature) are now also configured as activities on the parent item. These will always remain hidden.
- Hidden activities will be visible on the item sheet. This means they can be _modified_ if desired (for example, changing the formula or damage type for Magic Missile bolts). This also means however that if they are _deleted_ from the sheet, automations which expect them to exist will fail. Unless you know what you're doing, never _delete_ any activities from a medkitted item.
- All 2024 weapon masteries are automated. Make sure your actors and weapons have their mastery selections set, and that you enable the Weapon Masteries setting in CPR.
- CPR automations will exclusively check the item's rules version (set in the item's "Configure Source" menu) before applying automations via the medkit. If an item is set to the modern rules but only has a legacy automation, it will not be detected or applied!
- All previously automated legacy items have been updated. If you've previously modified any macros, you'll likely need to update them.
- Automation of modern (2024) content is a work in progress. Please refer to Pulse bot on the CPR or Midi-Qol Discord server to lookup available automations.
- Modern class feature automations will not function with legacy sub-classes. Compatibility may be added for legacy subclasses upon request.
- If you are updating from the D&D 3.x system and encounter problems when trying to medkit update already-automated items, try applying automations to fresh (non-automated) items instead and see if the problems persist.
- Please report any found bugs on the CPR Discord server or make a Github issue.

# 1.1.45 Release:
## Bug Fixes:
- Crusher (Legacy)
- Piercer (Legacy)
- Slasher (Legacy)

# 1.1.44 Release:
## New Modern Content:
- Unbreakable Majesty

# 1.1.43 Release:
## Bug Fixes:
- Rage (Modern)
- Mantle of Majesty (Modern)

# 1.1.42 Releaes:
## Bug Fixes:
- Help Action
- Many Legacy Spells
# Update Notes:
- Slasher, Piercer, and Crusher have been reworked to be one item each, to match how they import from DDBI now (previously they imported as two features each). The old features may not medkit correctly into the new ones. Adding them manually from the CPR compendium or using the medkit on a previously non-medkit feature will fix this.
- Added a feature to group summoned actors together with their creator in the combat tracker.
- This version of CPR requires the D&D 4.3.1 system!

# 1.1.41 Release:
## Bug Fixes:
- Distracting Strike (Legacy)
- Sanctuary (Legacy)
- Warding Bond (Legacy)

# 1.1.40 Release:
## New Modern Content:
- Mantle of Inspiration
- Mantle of Majesty
## Bug Fixes:
- Sap Mastery
- Dread Lord (Legacy)

# 1.1.39 Release:
## New Modern Content:
- Beguiling Magic
## Bug Fixes:
- Many Spells (Legacy & Modern)

# 1.1.38 Release:
## New Modern Content:
- Leading Evasion
- Command
## Bug Fixes:
- Condition Resistance
- Condition Vulnerability
## Update Notes:
- Removed outdated DDBI integration. Make sure your DDBI module is up to date if you're using it.
- Condition Resistance & Vulnerability have been updated to support Midi-Qol's other activity field.

# 1.1.37 Release:
## Bug Fixes:
- DSN Compatibility
- Bardic Inspiration (Modern)

# 1.1.36 Release:
## New Modern Content:
- Dazzling Footwork
- Inspiring Movement
- Tandem Footwork
## Bug Fixes:
- Crimson Rite (Legacy)
- Blood Curses (Legacy)
- Turn Undead (Legacy)
- Arcane Abjuration (Legacy)
- Insignia of Claws (Legacy)
- Bardic Inspiration (Modern)
## API Update Notes:
- Added a "number" type config option to the medkit.

# 1.1.35 Release:
## New Modern Content:
- Unarmed Strike

# 1.1.34 Release:
## New Modern Content:
- Power Word Heal
- Power Word Kill
- Superior Inspiration
- Words of Creation
## Bug Fixes:
- Countercharm
- Compendium Medkit

# 1.1.33 Release:
## New Modern Content:
- Countercharm
## Bug Fixes:
- Charm Person (Legacy)
## API Bug Fixes:
- Midi Events
- Save Events

# 1.1.32 Release:
## Bug Fixes:
- Effect Medkit

# 1.1.31 Release:
## Bug Fixes:
- Form of Dread (Legacy)
## API Updates:
- Added "Scene Bonus" to the ability save event.

# 1.1.30 Release:
## New Modern Content:
- Bardic Inspiration
- Jack of All Trades
- Font of Inspiration
## Bug Fixes:
- Breath of the Dragon (Legacy)
- Rage (Modern)
- Effect Medkit Dev Tools
## API Updates:
- Added the "Create Item" event. Which can be used to trigger a macro when an item is first added to an actor. See the "Font of Inspiration" item as an example.

# 1.1.29 Release:
## New Modern Content:
- Rage of the Gods
## Bug Fixes:
- Vitality of the Tree

# 1.1.28 Release:
## New Modern Content:
- Warrior of the Gods
- Fanatical Focus
- Zealous Presence
## API Updates:
- Skill Check, Ability Check, and Save events now pass through more information to the trigger.

# 1.1.27 Release:
## New Modern Content:
- Battering Roots
- Branches of the Tree
- Travel along the Tree
- Vitality of the Tree
- Divine Fury
## Bug Fixes:
- Rage (Modern)

# 1.1.26 Release:
## Bug Fixes:
- Blinding Smite (Modern)
- Wrathful Smite (Modern)
- Searing Smite (Modern)
## API Bug Fixes:
- The previous "Moved the postAttackRoll event to the Midi-Qol preAttackRoll hook" has been reverted - it mistakenly moved attackRollComplete to preAttackRollComplete
## Update Notes:
- Effect "origin"s will now be set to the UUID of the concentration effect if available, otherwise the base effect UUID if it isn't fully programmatically created, otherwise the UUID of the item responsible for the effect being applied (previously, it was always the lattermost)

# 1.1.25 Release:
## Bug Fixes:
- Activity DC

# 1.1.24 Release:
## Bug Fixes:
- Favored Foe (Legacy)

# 1.1.23 Release:
## New Modern Content:
- Frenzy
- Mindless Rage
- Retaliation
- Intimidating Presence
- Rage of the Wilds
- Aspect of the Wilds
- Power of the Wilds
## Bug Fixes:
- Rage
- Brutal Strike
- Invisible
- Pariah's Shield (Legacy)
## Update Notes:
- Added the ability for overtimes to more easily use an activity DC.

# 1.1.22 Release:
## New Modern Content:
- Brutal Strike
- Danger Sense
- Feral Instinct
- Improved Brutal Strike
- Indomitable Might
- Persistent Rage
- Primal Knowledge
- Rage
- Reckless Attack
- Relentless Rage
- Unarmored Defense (Barbarian)
## Update Notes:
- Modern class feature automations will not function with legacy sub-classes. Compatibility will be added for legacy subclasses upon request / time.
- Added all status effects to the CPR Effect Medkit special durations.
- Added all armor types to the CPR Effect Medkit special durations.
- Added "Attacked by another creature" to the CPR Effect Medkit special durations.
- Added the ability to set the identifier and rules of an effect in the Dev Tools Effect Medkit.
- 2024 Barbarian subclass automations will be in an upcoming update.
## API Updates:
- Skill Check, Ability Check, and Save events now pass through the config to the trigger.
- Added the ability for automation configs to automatically apply missing scale values.
## API Bug Fixes:
- Moved the postAttackRoll event to the Midi-Qol preAttackRoll hook.
## Bug Fixes:
- Manual Rolling
- Vortex Warp (Legacy)

# 1.1.21 Release:
## Update Notes:
- Requires D&D system version 4.2 or higher.
- Compendium Medkit will will now prompt you to select a destination compendium when Medkitting a locked compendium.
## New Modern Content:
- Circle of Death

# 1.1.20 Release:
## New Modern Content:
- Chill Touch
- Chromatic Orb

# 1.1.19 Release:
## New Modern Content:
- Burning Hands
- Call Lightning
- Calm Emotions
- Chain Lightning
- Charm Monster
- Charm Person
## Bug Fixes:
- Generic Monster Features Configuration
- Aid
- Sync Actor and Token Size setting
## Update Notes
- Added "Damaged By Ally" and "Damaged By Enemy" to the CPR Effect Medkit

# 1.1.18 Release:
## Bug Fixes:
- Medkit
- Midi-Qol Condition Effects
- DDBI Integration

# 1.1.17 Release:
## New Modern Content:
- Bless
- Blight
- Blindness/Deafness
- Blink
- Blur
## Update Notes:
- Midi-Qol Condition Effects have been updated to support modern rules.
## Bug Fixes:
- Midi-Qol Condition Effects

# 1.1.16 Release:
## Bug Fixes:
- BG3 Weapon Actions
- Manual Rolling
## Update Notes:
- Registered CPR fields with DAE more cleanly. Requires DAE 12.0.10+

# 1.1.15 Release:
## New Modern Content:
- Banishment
- Barkskin
- Beacon of Hope
- Blade Ward

# 1.1.14 Release:
## New Modern Content:
- Banishing Smite
- Blinding Smite
- Divine Smite
- Searing Smite
- Shining Smite
- Staggering Smite
- Thunderous Smite
## Bug Fixes:
- Midi Event

# 1.1.13 Release:
## New Modern Content:
- Aura of Vitality
- Bane
## Bug Fixes:
- Actor Medkit
- Arcane Vigor

# 1.1.12 Release:
## New Modern Content:
- Arcane Vigor
- Arms of Hadar
- Aura of Life
- Aura of Purity
## Bug Fixes:
- Masteries
- Animal Friendship

# 1.1.11 Release:
## Bug Fixes:
- DDBI Integration

# 1.1.10 Release:
## Bug Fixes:
- Ability Saves & Checks
- Actor Medkit
## Update Notes:
- Changed a ton of items' damage formulae to not be "custom," instead using the number/denomination/bonus format.
- Added more descriptive tooltips to actor medkit.

# 1.1.9 Release:
## New Modern Rules Content:
- Animal Friendship
- Animal Messenger
- Animate Dead
- Antilife Shell
## Bug Fixes:
- Actor Medkit
- Item Medkit

# 1.1.8 Release:
## Bug Fixes:
- Item Medkit

# 1.1.7 Release:
## New Modern Rules Content:
- Acid Splash
- Aid
- Alter Self
- Armor of Agathys
## Update Notes:
- CPR automations will exclusivly check the item's rules before applying automations. If an item is set to the modern rules but only has a legacy automation, it will not be applied!
- Updated DDBI integration functions.
## Bug Fixes:
- Call Lightning (Legacy)
- Deadeye Shot (Legacy)
## Known Issues:
- CPR Manual Roller is missing buttons and advantage / disadvantage breaks things.

# 1.1.6 Release:
## Update Notes:
- Many under the good changes have been made in preparation to support swapping automations between 2014 and 2024 rules.
- This version may need more testing before using in a live game. Do not update to this version right before a game.

# 1.1.5 Release:
## Update Notes:
- More under the hood changes to prepare for 2024 content.

# 1.1.4 Release:
## Update Notes:
- Under the hood changes to prepare for 2024 content.

# 1.1.3 Release:
## Bug Fixes:
- Compatibility with modules which roll checks/saves using legacy format
- Fixed checks/saves not respecting roll mode

# 1.1.2 Release:
## Bug Fixes:
- Lay on Hands
## Update Notes:
- Updated to make use of changes in midi release 12.4.17

# 1.1.1 Release:
## Updated Content:
- Spirit of Death
## Bug Fixes:
- Compatibility with Tidy5e Item Sheet
- Spiritual Weapon
- Starry Form
- Call Lightning
- Flame Blade
- Storm Sphere
- Vampiric Touch

# 1.1.0 Release:
## New Content:
- 2024 Weapon Masteries
## Updated Content:
- Globe of Invulnerability
## Update Notes:
- This is the first beta release for dnd5e 4.x. Expect some bugs, both on CPR's side and Midi's side
- CPR has changed to make use of Activities whenever possible, in many cases obsoleting the need for synthetic item uses. As such, there are some changes (most non-player-facing):
    - Certain spells/features (such as Bestow Curse) now have activities for each possible variation of them
    - Temporarily-available features (such as the "Move" functionality of the Dawn spell) are configured as activities on the parent item when possible. These will be dynamically unhidden when necessary (and added to "favorites" when done)
    - Items which were previously used entirely synthetically (like Scorching Ray's "Bolt" spell feature) are now also configured as activities on the parent item. These will always remain hidden
    - Regarding "hidden" activities: They will be visible on the item sheet. This means they can be _modified_ if desired (for example, changing the formula or damage type for Magic Missile bolts). This also means however that if they are _deleted_ from the sheet, automations which expect them to exist will fail. Unless you know what you're doing, never _delete_ any activities from a medkitted item
- With the exception of the new weapon masteries, CPR has not yet implemented any content from the 2024 rulebooks. Nevertheless, in preparation for doing so, the 2014-specific content compendiums have been moved into a "2014" subfolder

# 1.0.62 Release:
## Bug Fixes:
- Distracting Strike
- Sanctuary
- Warding Bond

# 1.0.61 Release:
## Bug Fixes:
- CPR Workflow

# 1.0.60 Release:
## Bug Fixes:
- Breath of the Dragon

# 1.0.59 Release:
## Bug Fixes:
- Favored Foe

# 1.0.58 Release:
## Bug Fixes:
- Pariah's Shield

# 1.0.57 Release
## Bug Fixes:
- Flaming Sphere
- Hunter's Mark
- Maneuvers: Bait and Switch
- Hex

# 1.0.56 Release
## Bug Fixes:
- Missed localization
- Generic Enlarge
- Generic Reduce
- Item Medkit

# 1.0.55 Release
## Bug Fixes:
- Midi-Qol Condition Effects

# 1.0.54 Release:
## Bug Fixes:
- Movement Event

# 1.0.53 Release:
## Bug Fixes:
- Movement Event

# 1.0.52 Release:
## Bug Fixes:
- Dreadful Aspect
- Strength of the Grave
- Potion of Poison
- Undead Fortitude
- Compelled Duel
- Gust of Wind
- Sickening Radiance
- Zone of Truth
- Maybe others...

# 1.0.51 Release:
## New Content:
- Generic Monster Feature: Teleport
## Bug Fixes:
- Crosshair Utils range fix
- Shield Guardian
- Hexblade's Curse

# 1.0.50 Release:
## New Content:
- Spirit of Death (Thanks SagaTympana)
## Bug Fixes:
- Dawn
- Push Generic Monster Feature (Thanks aljames-arctic)

# 1.0.49 Release:
## Bug Fixes:
- Medkit Title Bar Icon
- DMG Cleave
- Lifesteal
## Update Notes:
- Added a check saves option to the Ability Drain generic monster feature (on by default).

# 1.0.48 Release:
## Bug Fixes:
- Auto Push Generic Monster Feature
- Slasher

# 1.0.47 Release:
## Bug Fixes:
- Alchemical Savant (Thanks MistHelix)

# 1.0.46 Release:
## Bug Fixes:
- Master's Amulet

# 1.0.45 Release:
## New Generic Monster Features:
- Auto Push

# 1.0.44 Release:
## New Generic Monster Features:
- Effect Immunity (Frightful Presence)
## Bug Fixes:
- Hunter's Mark
- Grapple

# 1.0.43 Release:
## Bug Fixes:
- Effect Medkit
- Condition Resistance and Condition Vulnerability
## Update Notes:
- Updated the overtime creator to no longer use deprecated label and added action save types.
- Generic Actions will now pull descriptions from the description journal when automatically added.

# 1.0.42 Release:
## Bug Fixes:
- Spiritual Weapon
- Cloud Rune
- Stormgirdle
- Remarkable Recovery

# 1.0.41 Release:
## Bug Fixes:
- Condition Resistance and Condition Vulnerability
- Item Medkit

# 1.0.40 Release:
## API Bug Fixes:
- Ability Check and Saving Throw Events

# 1.0.39 Release:
## Update Notes:
- Condition Resistance and Condition Vulnerability now works with Midi-Qol overtime effects.
## Bug Fixes:
- Lifesteal

# 1.0.38 Release:
## API Bug Fixes:
- Macro Registration

# 1.0.37 Release:
## New Generic Monster Features:
- Shield Guardian: Shield & Spell Storing
## Updated Content:
- Shield Guardian: Bound & Regeneration
- Master's Amulet
## Bug Fixes:
- Wild Shape
- Pass without Trace
- Ring of Spell Storing

# 1.0.36 Release:
## Bug Fixes:
- Agent of Order: Stasis Strike
- Breath of the Dragon
- Call Lightning
- Channel Divinity: Radiance of the Dawn
- Cloudkill
- Dawn
- Dragonborn Breath Weapons
- Frost Fingers
- Guardian of Faith
- Hail of Thorns
- Holy Weapon
- Lightning Arrow
- Mind Sliver
- Monster Feature: Charge
- Monster Feature: Shield Bash
- Monster Feature: Thunderous Strike
- Moonbeam
- Potion of Poison
- Primal Companion
- Rime's Binding Ice
- Sickening Radiance
- Storm Sphere
- Summon Draconic Spirit
- Summon Fiend
- Vitriolic Sphere
- Wild Surge
- Javelin of Lightning
- Lifesteal
- Alchemical Savant
- All-Purpose Tool
- Crusader's Mantle
- Dragon-Touched Focus (Stirring / Chromatic)
- Empowered Evocation
- Enhanced Bond
- Hearth of Moonlight and Shadow
- Pass Without Trace
- Potent Spellcasting

## Update Notes:
- Removed Build-A-Bonus as a requirement.

# 1.0.35 Release:
## Update Notes:
- Added the ability to register CPR macros via the API.
- Added an option to add additional item context choices (Send, Condense, and Split).
- Added an option to export items and actors which also removes all descriptions.

# 1.0.34 Release:
## New Monster Content:
- Lifesteal (Generic Monster Feature)
## Bug Fixes:
- Infused Strikes
- Crown of Madness

# 1.0.33 Release:
## Bug Fixes:
- Item Medkit

# 1.0.32 Release:
## Update Notes:
- Added Medkit button to scenes and compendiums.
- Added compendium id button setting.
## Bug Fixes
- Savage Attacker
- Combat Events
- Pariah's Shield
- Runic Shield
- Ready Spell

# 1.0.31 Release:
## Bug Fixes
- Ability Check Event
## Update Notes:
- Updated French translations. Thanks SooZyx

# 1.0.30 Release:
## Bug Fixes:
- Movement Event
- Prone On Hit Macro

# 1.0.29 Release:
## New Monster Content:
- Dune Mimic: Adhesive and Pseudopod
- Giant Mimic: Adhesive and Pseudopod
- Hoard Mimic: Caustic Mist and Pseudopod
- Mimic: Adhesive and Pseudopod
- Minotaur: Charge and Gore
- Spitting Mimic: Adhesive, Pseudopods, and Spit Acid
## Update Notes:
- Condition Resistance and Condition Vulnerability will now take into account the prone condition when it's being applied via the CPR "proneOnFail" macro.

# 1.0.28 Release:
## New Content:
- Mystery Key
## Bug Fixes:
- Cloudkill
- Transmuted Spell
- Item Medkit

# 1.0.27 Release:
## Bug Fixes:
- Flaming Sphere

# 1.0.26 Release:
## Bug Fixes:
- Flaming Sphere

# 1.0.25 Release:
## New Content:
- Flaming Sphere
## Bug Fixes:
- Item Medkit
- Summons
- Spiritual Weapon
- Fire Rune
- Auras (Thanks costonb)

# 1.0.24 Release:
## Bug Fixes:
- Item Medkit

# 1.0.23 Release:
## Bug Fixes:
- Item Medkit
- Giant's Might
- Region Handling for GPS

# 1.0.22 Release:
## Bug Fixes:
- Manual Rolls
- Item Medkit
- Generic Features

# 1.0.21 Release:
## Bug Fixes:
- Item Medkit
- Wall of Fire

# 1.0.20 Release:
## Bug Fixes:
- Item Medkit
- Wall of Fire
- Manual Rolls

# 1.0.19 Release:
## New Content:
- Wall of Fire
## Bug Fixes:
- Item Medkit
- Spike Growth
## API Bug Fixes:
- Template and Region Combat Start and Combat End

# 1.0.18 Release:
## Bug Fixes:
- Item Medkit

# 1.0.17 Release:
## Updated Content:
- Scorching Ray (new medkit config options)
## Bug Fixes:
- Metamagic: Extended Spell
- Scorching Ray
- Magic Missile
- Eldritch Blast
- Item Medkit
## Update Notes:
- Greatly improved movement listener performance (thanks thatlonelybugbear)
## API Updates:
- Added Region Events

# 1.0.16 Release:
## Bug Fixes:
- Death Burst Generic Monster Feature (You will need to re-apply this generic monster feature)
- Movement Event
- Effect Interface
- Item Medkit
- Manual Rolls

# 1.0.15 Release:
## Bug Fixes:
- Item Medkit
- Colossus Slayer
- Arcane Jolt
- Spike Growth
- Sacred Weapon
- Vampiric Touch

# 1.0.14 Release:
## New Content:
- Colossus Slayer

# 1.0.13 Release:
## Bug Fixes:
- Song of Defense
- Summoning
- Crosshairs
- Gaseous Form
- Javelin of Lightning
- Wild Surge
- Equipment Event
## Update Notes:
- Effect Interface now properly visible/usable by non-GMs

# 1.0.12 Release:
## Bug Fixes:
- Bad News (Exandria)
- Blunderbuss (Exandria)
- Musket (Exandria)
- Palm Pistol (Exandria)
- Pepperbox (Exandria)
- Pistol (Exandria)
- Mighty Summoner
## Update Notes:
- Additional Compendiums will now sort checked compendia to the top, then sort by priority (thanks CaiusMartius)

# 1.0.11 Release:
## New Content:
- Remarkable Recovery
- Last Stand Armor
- Titanstone Knuckles
- Stabilize
## Bug Fixes:
- Troubleshooter
- Item Medkit
- Banishment
- Enlarge / Reduce
## Update Notes:
- Updated Changelog
## API Updates:
- Added Death Event
## API Bug Fixes:
- Rest Event

# 1.0.10 Release:
## Bug Fixes:
- Item Medkit

# 1.0.9 Release:
## Bug Fixes:
- NPC Actor Medkit

# 1.0.8 Release:
## New Content:
- Sharpshooter

## Bug Fixes:
- Breath of the Dragon

## Update Notes:
- NPC Actor Medkit is now functioning.

# 1.0.7 Release:
## New Content:
- Martial Adept
- Superior Technique

## Bug Fixes:
- Rime's Binding Ice
- Eldritch Cannon
- Elemental Weapon

# 1.0.6 Release:
## Bug Fixes:
- Maelstrom Aura
- Item Medkit

# 1.0.5 Release:
## Bug Fixes:
- Event API
- Item Medkit
- Damage Turn Start Generic Monster Features
- Arcane Jolt
- Infectious Fury
- Aura of Conquest
- Planer Wanderer

# 1.0.4 Release:
## Updated Content:
- Critical Role Firearm Items

## Bug Fixes:
- Unarmed Strike
- Event System

# 1.0.3 Release:
## Update Notes:
- Added support for GPS and MISC monster automations for the item Medkit.

# 1.0.2 Release
## Updated Content:
- Critical Role Gunslinger
- Critical / Fumble Table

## Bug Fixes:
- Brace
- Gaseous Form
- Other Miscellaneous Fixes

## Update Notes:
- This update slight refactor to the underlying event system, do not update to this version right before a game.

# 1.0.1 Release
## Update Notes:
- Fixed missing module name strings.

# Cauldron of Plentiful Resources 1.0.0 Release!
Cauldron of Plentiful Resources (Chris's Premades) has finally reached full v12 compatibility, and it's 1.0.0 release!
### *Why the name change?*
Chris started the module Chris's Premades to more easily share macros he had made, but the project has expanded since, and the module has multiple authors now, Autumn and, most recently, Michael. Michael has done a *huge* amount of work to help get Cauldron of Plentiful Resources to v12, and has improved and expanded many features.
### *What took so long???*
For the switch the v12, we decided to do a near-complete re-write of the module. Our best practices have changed and we've learned a lot in a year-and-a-half since the module was first published. This doesn't mean too much from the user's perspective, but on the back end, the code runs differently and is much cleaner.
## Notes for migration
***Any items from v11 Chris's Premades will not work in 1.0.0 of Cauldron of Plentiful Resources***. We recommend starting with fresh actors/items on v12 if you're migrating your world. Medkitting old items may have mixed results. ***Any customized macros from v11 will also not work***. All helpers have changed slightly. There is documentation on this in the Cauldron of Plentiful Resources discord server.
## New Content:
- All Purpose Tool
- Armor of Safeguarding
- Blessed Healer
- Danoth's Visor
- Disciple of Life
- Earth Elemental Myrmidon: Thunderous Strike
- Effect Interface (store custom effects in the sidebar, set them as Status Effects if desired, etc.)
- Eldritch Claw Tattoo
- Generic Monster Features:
    - Ability Drain
    - Advantage Damage Bonus
    - Auto Grapple
    - Damage Turn Start
    - Death Burst
    - Enlarge
    - Martial Advantage
    - Parry
    - Spell Turning
    - Sunlight Sensitivity
    - Pack Tactics
    - Reduce
    - Regeneration
    - Swarm Damage
    - Touch Damage
- Grappler
- Guardian Emblem
- Hobgoblin Devastator: Army Arcana & Devastating Bolt
- Hobgoblin Warlord: Shield Bash
- Infuse Item: Enhanced Arcane Focus (Thanks dndcodemonkey)
- Mighty Summoner
- Pariah's Shield
- Supreme Healing
- Tavern Brawler
- Unarmed Fighting Style
- Wings of Flying
- Wizard Evoker: Sculpted Explosion
## Not-yet-updated Content:
- Critical Role Firearms
- Various specific Monster Features


# 0.11.15 Release:
## Update Notes:
- Limited max D&D version to 3.2.1. Do not update your D&D version at this time if you are using this module.
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- The V12 update is a work in progress.

# 0.11.14 Release:
## Update Notes:
- Limited max D&D version to 3.1.2. Do not update your D&D version at this time if you are using this module.
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- The V12 update is a work in progress.

# 0.11.13 Release:
## Bug Fixes:
- Spike Growth
- Blessing of the Forge (Thanks Elfrey)

## Update Notes:
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- Likely safe for D&D 3.2.0 and Foundry V11.
- The V12 update is a work in progress.

# 0.11.12 Release:
## Bug Fixes:
- Song of Victory

## Update Notes:
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- Likely safe for D&D 3.2.0 and Foundry V11.
- The V12 update is a work in progress.

# 0.11.11 Release:
## Bug Fixes:
- Song of Victory
- Conjure Spells: overwrite initiative configuration (Thanks Elfrey)

## Update Notes:
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- Likely safe for D&D 3.2.0 and Foundry V11.
- The V12 update is a work in progress.

# 0.11.10 Release:
## Bug Fixes:
- Create Eldritch Cannon

## Update Notes:
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- Likely safe for D&D 3.2.0 and Foundry V11.
- The V12 update is a work in progress.

# 0.11.9 Release:
## Bug Fixes:
- Piercing Strike

## Update Notes:
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- Likely safe for D&D 3.2.0 and Foundry V11.
- The V12 update is a work in progress.

# 0.11.8 Release:
## Bug Fixes:
- Enhanced Weapon
- Radiant Weapon
- Repeating Shot
- Returning Weapon
- Hybrid Transformation
- Blessing of the Forge
- Wildshape
- Trickshot
- Psychic Blades
- Create Pact weapon
- Cleave
- Oil of Sharpness
- Elemental Weapon

## Update Notes:
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- Likely safe for D&D 3.2.0 and Foundry V11.
- The V12 update is a work in progress.

# 0.11.7 Release:
## Bug Fixes:
- Updated functions involving addDependents to use addDependent.

## Update Notes:
- Updated minimum versions of Midi-QOL, DAE, and Times Up.
- Foundry V12 is not supported at all at this time, do not update Foundry at this time.
- DND 3.2.0 has unknown compatibility and is not officially supported at this time, use at your own risk.

# 0.11.6 Release:
## Bug Fixes:
- Added missing spell item for Globe of Invulnerability.
## Update Notes:
- Foundry V12 and DND 3.2.0 are not supported at this time, do not update to those versions at this time.

# 0.11.5 Release:
## New Content:
- Artillerist Artificer: Eldritch Cannen, Explosive Cannon, Fortified Position
## Update Notes:
- Edited module and settings check
- Foundry V12 and DND 3.2.0 are not supported at this time, do not update to those versions at this time.

# 0.11.4 Release:
## Bug Fixes:
- Regeneration
## Update Notes:
- Foundry V12 and DND 3.2.0 are not supported at this time, do not update to those versions at this time.

# 0.11.3 Release:
## Bug Fixes:
- Concentration (Thanks Michael)
# 0.11.2 Release:
## Bug Fixes:
- Effect Interface

# 0.11.1 Release:
## Bug Fixes:
- Find Familiar
## New Features:
- Added experimental active effect interface feature (Located in the User Interface settings).

# 0.11.0 Release:
## Update Notes:
- Do not update to this version unless you have Midi-Qol version 11.4.29 or higher.
- Added support for core concentration. (Thanks Michael)
- Added pocket dimension feature to find familiar. You can use the new "Pocket Dimension" feature on the actor to dismiss or summon the familair. This works between scenes and will delete left behind familiar tokens. Deleted familiar tokens will also be tracked. Health will be retained.
- Added module and settings check on client load in.
- Added Midi-QOL Actor & Item on use macro settings to apply recommended settings feature.
- Changed format of variables passed in chrisPremades.summons.spawn, this should only matter if you use this function for custom summons.

# 0.10.75 Release:
## Bug Fixes:
- Healing Spirit
- Favored Foe
## New Enhanced Animations:
- Healing Spirit (Thanks Eskiemoh)

# 0.10.74 Release:
## New Content:
- Flock of Familiars
- Globe of Invulnerability
## New Monster Content:
- Mind Flayer: Tentacles and Extract Brain
- Gnome Squidling: Tentacles, Extract Brain, and Mind Tickle
- Piercer: Drop
- Piercer (Ice variant): Drop
## New Features:
- Added "Effect Conditions" to the CPR effect medkit. This can be used to have an effect apply conditions in place of Midi-Qol's "macro.ce" effect key. Condition Resistance and Vulnerability has been updated to take this into account.
## Bug Fixes:
- Arcane Ward
- Breath of the Dragon
## Update Notes:
- Document dialogs can now sort by CR, this has been added for Wildshape, Summon Lesser Demons, and the Conjure spells.

# 0.10.73 Release:
## New Content:
- Arcana Domain Cleric: Channel Divinity: Arcane Abjuration

# 0.10.72 Release:
## New Content:
- Banishment
- Bless
- Wrathful Smite (Thanks Michael)
## Bug Fixes:
- Blink
- Hold Person
- Scorching Ray
- Shocking Grasp
- Hunter's Mark

# 0.10.71 Release:
## Update Notes:
- Updated Midi-QOl overtime creator to support new action save types.
- Corrected Chaos Bolt DDBI import options.

# 0.10.70 Release:
## New Monster Content:
- Chimeric Fox: Chimeric Creation
- Chimeric Weasel: Chimeric Creation
- Chwinga: Evasion
- Cultist: Dark Devotion
- Cultist (Knights of the Black Sword): Dark Devotion and Icy Doom
- Icewind Kobold: Pack Tactics
- Icewind Kobold Zombie: Undead Fortitude
- Goat: Sure-Footed
- Mountain Goat: Sure-Footed
- Yeti Tyke: Snow Camouflage
- Yeti: Snow Camouflage
- Winter Wolf: Snow Camouflage and Pack Tactics
- Abominable Yeti: Snow Camouflage
## New Content:
- Order of the Lycan Bloodhunter: Heightened Senses
## New Features:
- Condition Resistance and Condition Vulnerability now supports being applied to specific save types. Instead of "true" or "1" you may use a comma separated list of ability abbreviations. For an example see the "Sure-Footed" feature.
## Bug Fixes:
- Favored Foe
- Chromatic Orb
# 0.10.69 Release:
## New Monster Content:
- Many Creatures: Keen Hearing, Keen Sight, Keen Smell, Keen Hearing and Smell, Keen Sight and Smell, Keen Senses

# 0.10.68 Release:
## New Content:
- Feat: Aberrant Dragonmark

# 0.10.67 Release:
## Update Notes:
- Added support for summoning creatures from the "Personal Monster Compendium" using Spotlight Omnisearch.

# 0.10.66 Release:
## Bug Fixes:
- Reaper
- Bladesong
- Durable Magic
- Documents Selector Dialog

# 0.10.65 Release:
## Bug Fixes:
- Zone of Truth (Thanks Michael)

# 0.10.64 Release:
## New Content:
- Spell: Gust of Wind (Thanks Michael)
## Bug Fixes:
- Cloudkill
- Sacred Weapon
## Update Notes:
- Medkit support for monster features from GPS and MISC. (Thanks MrPrimate)

# 0.10.63 Release:
## Bug Fixes:
- Documents Selector Dialog
- Sacred Weapon

# 0.10.62 Release:
## Bug Fixes:
- Summon Undead
- Chaos Bolt
- Hail of Thorns

# 0.10.61 Release:
## Bug Fixes:
- Item Updater

# 0.10.60 Release:
## Bug Fixes:
- Blinding Smite

# 0.10.59 Release:
## Bug Fixes:
- Master's Amulet
- Sacred Weapon (Thanks Tposney)
- Fire Storm
- Item Updater

# 0.10.58 Release:
## New Content:
- Branding Smite (Thanks Michael)
- Blinding Smite (Thanks Michael)
- Staggering Smite (Thanks Michael)
## Bug Fixes:
- Mass Cure Wounds (Thanks SagaTympana)
- Lightning Arrow (Thanks Michael)
- Arcane Jolt (Thanks Elfrey)
- Fire Shield
- Piercer: Damage
- Piercer: Critical
- Metamagic

# 0.10.57 Release:
## Bug Fixes:
- Balm of the Summer Court

# 0.10.56 Release:
## Bug Fixes:
- Fall

# 0.10.55 Release:
# Bug Fixes:
- Umbral Sight

# 0.10.54 Release:
## Bug Fixes:
- Summon Lesser Demons
- Fire Storm

# 0.10.53 Release:
## Bug Fixes:
- Elemental Adept

# 0.10.52 Release:
## Bug Fixes:
- Far Step
- Enlarge/Reduce

# 0.10.51 Release:
## Bug Fixes:
- Far Step
## Update Notes:
- Fixed incorrect version numbers in certain items.

# 0.10.50 Release:
## Update Notes:
- Actually fixed missing compendiums.

# 0.10.49 Release:
## Update Notes:
- Fixed missing compendiums.

# 0.10.48 Release:
## Update Notes:
- Updated module release process.

# 0.10.47 Release:
## Update Notes:
- Updated DDBI support. (Thanks MrPrimate)

# 0.10.46 Release:
## New Content:
- Gloomstalker Ranger: Umbral Sight

# 0.10.45 Release:
## New Monster Features:
- Shadow Demon: Light Sensitivity and Shadow Stealth
- Darkling: Light Sensitivity
- Cloaker: Light Sensitivity
- Meenlock: Light Sensitivity
## Update Notes:
- Removed effect origin fixer. The module "DND5E Scriptlets" handles this better.

# 0.10.44 Release:
## Bug Fixes:
- Actor Backups

# 0.10.43 Release:
## New Content:
- Settings for auto updating player summoned and owned tokens' initiative under Summons settings
## Bug Fixes:
- Firearm Support
- Firearm (CR)
- Palm Pistol (Exandria)
- Bad News (Exandria)
- Blunderbuss (Exandria)
- Musket (Exandria)
- Pepperbox (Exandria)
- Pistol (Exandria)
## Update Notes:
- The firearm base item has been adjusted, make sure to update any custom made firearms.

# 0.10.42 Release:
## Bug Fixes:
- Green-Flame Blade

# 0.10.41 Release:
## New Content:
- College of Swords Bard: Master's Flourish
## Bug Fixes:
- Blade Flourish
- Blade Flourish Movement
- Defensive Flourish
- Mobile Flourish
- Slashing Flourish
- Booming Blade
- Green-Flame Blade

# 0.10.40 Release:
## Bug Fixes:
- Hold Person
- Synaptic Static
- Scorching Ray
- Ring of Spell Storing
- Check Cover
- Overtime Creator

# 0.10.39 Release:
## Update Notes:
- Renamed Vampiric Bite to Fanged Bite to match DDBI naming scheme for Dhampir.

# 0.10.38 Release:
## Bug Fixes:
- Hunter's Mark
- Spirit Guardians
- Primal Companion

# 0.10.37 Release:
## Update Notes:
- Added automatic character backup feature.

# 0.10.36 Release:
## Bug Fixes:
- Twinned Spell
- Find Familiar
- Spirit Guardians

# 0.10.35 Release:
## Bug Fixes:
- Wildshape
- Healing Light
- Arcane Ward
- Projected Ward
- Crusher
- Slasher
- Effect Auras

# 0.10.34 Release:
## Bug Fixes:
- Wildshape
- VAE Descriptions

# 0.10.33 Release:
## Bug Fixes:
- Vampiric Touch
## New Features:
- Added a Midi-Qol overtime effect creator.

# 0.10.32 Release:
## Bug Fixes:
- Soul Knife Scale

# 0.10.31 Release:
## New Content:
- Circle of the Moon Druid: Circle Forms
## Bug Fixes:
- Mirror Image
- Dread Lord

# 0.10.30 Release:
## Bug Fixes:
- Wild Shape
- Enhanced Weapon
- Radiant Weapon
- Repeating Shot
- Returning Weapon

# 0.10.29 Release:
## Bug Fixes:
- Flat Attack Roll Bonus

# 0.10.28 Release:
## Bug Fixes:
- Wild Shape
## Update Notes:
- Wild Shape has been updated to no longer need Quick Insert to function. Future improvements will be in a future update.

# 0.10.27 Release:
## Bug Fixes:
- Medkit Configure Option

# 0.10.26 Release:
## Bug Fixes:
- Psychic Blades
## Update Notes:
- Added support for Epic Rolls.

# 0.10.25 Release:
## New Content:
- Item: Bigby's Beneficent Bracelet
- Soulknife Rogue: Psychic Blades, Psionic Power: Psionic Energy, Soul Blades: Homing Strikes, Rend Mind, and Psionic Power: Recovery
## Bug Fixes:
- Divine Smite
- Sneak Attack
- Mass Cure Wounds
## Update Notes:
- Added the ability to set an item to have a flat attack bonus (Available in the Medkit).

# 0.10.24 Release:
## Bug Fixes:
- Artifact Properties

# 0.10.23 Release:
## New Content:
- Artifact Properties: Minor Beneficial Properties and Major Beneficial Properties

# 0.10.22 Release:
## Bug Fixes:
- Green Flame Blade

# 0.10.21 Release:
## New Content:
- Spell:  Maximilian's Earthen Grasp
## Bug Fixes:
- Arcane Ward
- Thunderous Smite
## Update Notes:
- Added file browser to relevant item configuration settings.

# 0.10.20 Release:
## Bug Fixes:
- Spiritual Weapon
- Blade Ward
- Armor of Agathys

# 0.10.19 Release:
## Bug Fixes:
- Remote Dialogs

# 0.10.18 Release:
## Bug Fixes:
- Lightning Arrow
## Update Notes:
- Added select option to the Critical and Fumble roll table setting.

# 0.10.17 Release:
## Bug Fixes:
- Metamagic
## Update Notes:
- Many macros were adjusted for this update. There may be bugs, please report them on my Github page or Discord server.
- Do not update to this version unless unless you have all the required up to date dependency modules.

# 0.10.16 Release:
## Bug Fixes:
- Musket (Exandria)
- Firearm Reload
- Starry Form

# 0.10.15 Release:
## New Content:
- Circle of Dreams Druid: Balm of the Summer Court, Hearth of Moonlight and Shadow, and Hidden Paths (Thanks Sagatympana)

# 0.10.14 Release:
## Bug Fixes:
- Manual Rolls

# 0.10.13 Release:
## New Content:
- Spell: Heroism
## Bug Fixes:
- Spiritual Weapon

# 0.10.12 Release:
## New Content:
- Oath of the Ancients Paladin: Channel Divinity: Nature's Wrath and Channel Divinity: Turn the Faithless
- Feat: Heavy Armor Master
## Bug Fixes:
- Twilight Sanctuary

# 0.10.11 Release:
## Bug Fixes:
- Manual Rolls Target Select Dialog
## Update Notes:
- Added more user interface settings.

# 0.10.10 Release:
## New Content:
- Added a Critical and Fumble table setting. With this you can specify an item compendium to be used as a roll table for criticals and fumbles.
- Miscellaneous Features: Maximize Damage and Double Damage

# 0.10.9 Release:
## Bug Fixes:
- Manual Rolls

# 0.10.8 Release:
## Bug Fixes:
- Manual Rolls
- Sprite Shortbow

# 0.10.7 Release:
## New Content:
- Spell: Chaos Bolt
- Paladin: Lay on Hands
## Bug Fixes:
- Piercer: Reroll Damage
- Piercer: Critical Hit
- Compendium Priority dialog
- Troubleshooter

# 0.10.6 Release:
## Bug Fixes:
- Many macros

# 0.10.5 Release:
## Bug Fixes:
- Awakened Spellbook

# 0.10.4 Release:
## Bug Fixes:
- Condition Resistance and Condition Vulnerability

# 0.10.3 Release:
## Update Notes:
- More macro fixes.

# 0.10.2 Release:
## Update Notes:
- Macro fixes for default damage types.

# 0.10.1 Release:
## Update Notes:
- Added user interface settings.

# 0.10.0 Release:
## Update Notes:
- Initial beta support for D&D system version 3.0.2.

# 0.9.64 Release:
## Bug Fixes:
- Spirit Guardians
- Compelled Duel
## Update Notes:
- Support for D&D system version 3.0.0 will be in a future update. Do not update your system yet.

# 0.9.63 Release:
## New Content:
- Twilight Domain Cleric: Twilight Shroud
- Feat: Dual Wielder
## Bug Fixes:
- Channel Divinity: Twilight Sanctuary

# 0.9.62 Release:
## New Content:
- Plasmoid: Amorphous
## Bug Fixes:
- Skill Patching

# 0.9.61 Release:
## Bug Fixes:
- Stone's Endurance

# 0.9.60 Release:
## New Content:
- Halfling: Brave and Lucky
- Mark of Healing Halfling: Medical Intuition
- Mark of Hospitality Halfling: Ever Hospitable
- Stout Halfling: Stout Resilience
## Bug Fixes:
- Create Pact Weapon
- Stone's Endurance

# 0.9.59 Release:
## Bug Fixes:
- Document Selector Dialog
- Rage
- Enlarge/Reduce

# 0.9.58 Relaese:
## Bug Fixes:
- Guided Tour
- GPS Support

# 0.9.57 Release:
## Bug Fixes:
- Favored Foe
- Slasher
## Update Notes:
- Manual Rolling has been updated. Each user can now be individually configured.  This setting will still only effect attacks, saves, and damage rolls from midi-qol workflows.

# 0.9.56 Release:
## Bug Fixes:
- Manifest Echo
- Item Configuration

# 0.9.55 Release:
## Bug Fixes:
- Medkit

# 0.9.54 Release:
## Bug Fixes:
- Guided Tour

# 0.9.53 Relase:
## Bug Fixes:
- Sanctuary
- Blink
- Equipment Utilities (Thanks p4535992)
## Update Notes:
- Added a guided tour of the module features.

# 0.9.52 Release:
## New Content:
- Oathbreaker Paladin: Channel Divinity: Control Undead, Channel Divinity: Dreadful Aspect, and Dread Lord
## Bug Fixes:
- Backbreaker
- Eldritch Smite
- Divine Smite
- Manifest Echo
## New Enhanced Animations:
- Paladin: Channel Divinity: Control Undead (Thanks Eskiemoh)
- Channel Divinity: Dreadful Aspect (Thanks Eskiemoh)
- Dread Lord (Thanks Eskiemoh)

# 0.9.51 Release:
## Bug Fixes:
- Additional Item Compendiums
- GPS Support

# 0.9.50 Release:
## Bug Fixes:
- Crusher

# 0.9.49 Release:
## Bug Fixes:
- Blessed Strikes
## Update Notes:
- Added the medkit to the effect editor on items. You can disable the scrolling text animation and set a VAE button with this dialog.

# 0.9.48 Release:
## Bug Fixes:
- Wild Surge
- Aura of Life
- Effect Auras
## Update Notes:
- Initial Medkit support for Gambit's Premades and Midi Item Showcase - Community

# 0.9.47 Release:
## Bug Fixes:
- Manifest Echo
- Elemental Cleaver
- Warding Bond

# 0.9.46 Release:
## Bug Fixes:
- Javelin Of Lightning

# 0.9.45 Release:
## New Content:
- Items: Bad News, Blunderbuss, Musket, Palm Pistol, Pepperbox, Pistol, and Javelin Of Lightning

# 0.9.44 Release:
## Bug Fixes:
- Effect Origin Fixer

# 0.9.43 Release:
## Bug Fixes:
- Elemental Gift - Flight
- Manifest Echo
- Barbarian Rage Damage Scale
## New Enhanced Animations:
- Manifest Echo

# 0.9.42 Release:
## Bug Fixes:
- Manifest Echo

# 0.9.41 Release:
## Bug Fixes:
- Manifest Echo

# 0.9.40 Release:
## New Content:
- Echo Knight Fighter: Manifest Echo, Unleash Incarnation, Echo Avatar, Reclaim Potential, and Legion of One

# 0.9.39 Release:
## Bug Fixes:
- Faerie Fire
- Combat Maneuvers Scale

# 0.9.38 Release:
## Bug Fixes:
- Piercing Shot
- Gunslinger Firearm Support

# 0.9.37 Release:
## Bug Fixes:
- Item Updater

# 0.9.36 Release:
## Bug Fixes:
- Bardic Inspiration

# 0.9.35 Release:
## Bug Fixes:
- Danse Macabre
- Bugbear (Monster): Brute
- Bladesong
- Bardic Inspiration
- Magical Inspiration
- Mote of Potential
- Maneuvering Attack
- Stone's Endurance
## Update Notes:
- Bardic Inspiration, Mote of Potential, and Magical Inspiration have been split into seperate items. You will need to replace the features for them to continue to work.

# 0.9.34 Release:
## Bug Fixes:
- Bladesong (Thanks Malea)

# 0.9.33 Release:
## New Content:
- Bladesinging Wizard: Bladesong, Song of Defense, and Song of Victory (Thanks SagaTympana)

# 0.9.32 Release:
## New Content:
- Mark of Storm Half-Elf: Windwright's Intuition
## Update Notes:
- Added a function to the medkit to add needed scale values to supported classes and sub-classes.

# 0.9.31 Release:
## New Content:
- Mark of Scribing Gnome: Gifted Scribe
- Grung: Gung Poison and Poisonous Skin
- Hadoze: Hadozee Dodge
- Goliath: Stone's Endurance
- Metallic Dragonborn: Breath Weapon
## Update Notes:
- The medkit icon will now turn blue if an item can be configured (and is up to date).

# 0.9.30 Release:
## Bug Fixes:
- Summon Beast

# 0.9.29 Release:
## New Content:
- Spell: Elemental Weapon
## Bug Fixes:
- Steel Defender
- Homunculus Servant
- Animating Performance
- Summon Wildfire Spirit
- Primal Companion
- Bigby's Hand
- Summon Aberration
- Summon Beast
- Summon Celestial
- Summon Construct
- Summon Draconic Spirit
- Summon Elemental
- Summon Fey
- Summon Fiend
- Summon Shadowspawn
- Summon Undead

# 0.9.28 Relase:
## New Content:
- Bugbear: Long-Limbed
- Barbarian: Persistent Rage
## Bug Fixes:
- Armor of Agathys
- Rage
- Sneak Attack
## Update Notes:
- Rage will now prompt the GM to remove the effect when the Barbarian fails to attack or take damage.

# 0.9.27 Release:
## New Content:
- Armorer Artificer: Armor Modifications
## Bug Fixes:
- Armor Model
- Enhanced Weapon
- Radiant Weapon
- Dread Ambusher
## Update Notes:
- Arcane Armorer actors should have their Thunder Gauntlets, Defensive Field, and Lightning Launcher manually deleted after updating. You should then re-select your armor model.

# 0.9.26 Release:
## Bug Fixes:
- Create Pact Weapon
- Hex Warrior

# 0.9.25 Release:
## Bug Fixes:
- Create Pact Weapon

# 0.9.24 Release:
## New Content:
- Pact of the Blade Warlock: Create Pact Weapon
- The Hexblade Warlock: Hex Warrior
- Eldritch Invocation: Improved Pact Weapon
## Bug Fixes:
- Radiant Weapon
## Update Notes:
- Compendium Selection settings have been improved.

# 0.9.23 Release:
## Bug Fixes:
- Cleave

# 0.9.22 Release:
## New Content:
- Spells: Investiture of Flame, Investiture of Ice, and Investiture of Stone
## Bug Fixes:
- Tasha's Otherworldly Guise
- Spirit Guardians
- Fire Shield
- Twinned spell
## New Enhanced Animations:
- Investiture of Flame
- Investiture of Ice

# 0.9.21 Release:
## Update Notes:
- Midi-Qol version 11.3.12 is now required due to changes in hook names.

# 0.9.20 Release:
## Bug Fixes:
- Elemental Adept
- Cast Animations
- Find Familiar

# 0.9.19 Release:
## Bug Fixes:
- Find Familiar
- Homunculus Servant

# 0.9.18 Release:
## Bug Fixes:
- Firearm
- Animate Dead
- Spirit Guardians

# 0.9.17 Release:
## New Content:
- Path of the Giant Barbarian: Giant’s Havoc: Crushing Throw, Giant’s Havoc: Giant Stature, Elemental Cleaver, Mighty Impel, and Demiurgic Colossus
## Bug Fixes:
- Enlarge/Reduce
- DMG Cleave

# 0.9.16 Release:
## Bug Fixes:
- DMG Cleave
- Hunger of Haddar
- Stunning Strike
## Update Notes:
- Added config option to Stunning Strike to prompt on hit.
- Corrected DMG Cleave mechanic to only work on full health targets and added a setting to allow it to work on non-full health targets.

# 0.9.15 Release:
## Bug Fixes:
- Cleave
- Find Familiar

# 0.9.14 Release:
## Bug Fixes:
- Sleet Storm

# 0.9.13 Release:
## New Content:
- Spell: Sleet Storm

# 0.9.12 Release:
## Bug Fixes:
- Savage Attacker
- Eldritch Smite

# 0.9.11 Release:
## Bug Fixes:
- Summon Animations
## New Enhanced Animations:
- Guardian of Faith
- Steel Defender
- Homunculus Servant
- Primal Companion
- Drake Companion
- Manifest Mind

# 0.9.10 Release:
## Bug Fixes:
- Sanctuary
- Beacon of Hope
- Charm Person
## Update Notes:
- Midi-Qol version 11.3.4 or higher is required for this module now.
- All summons now have enhanced spawn animations from Eskiemoh. These can be added to your own Warpgate summons by using the summon API from this module or using the exported callback functions.
## New Enhanced Animations:
- Bigby's Hand
- Conjure Animals
- Conjure Celestial
- Conjure Elemental
- Conjure Fey
- Conjure Minor Elementals
- Conjure Woodland Beings
- Find Familiar
- Find Greater Steed
- Find Steed
- Summon Aberration
- Summon Beast
- Summon Celestial
- Summon Construct
- Summon Draconic Spirit
- Summon Elemental
- Summon Fey
- Summon Fiend
- Summon Lesser Demons
- Summon Shadowspawn
- Summon Undead
- Quick Insert Summon

# 0.9.9 Release:
## Bug Fixes:
- Magic Missile
- Empowered Evocation
- Crystal Weapon
## Update Notes:
- Empowered Evocation will need to have the item updated to continue to work.

# 0.9.8 Release:
## New Content:
- Borrowed Knowledge (Thanks SagaTympana)
- Skill Empowerment
## Bug Fixes:
- Trickshot
- Updated all macros to use effect names instead of labels.

# 0.9.7 Release:
## Bug Fixes:
- Divine Strike

# 0.9.6 Release:
## Bug Fixes:
- Wild Surge

# 0.9.5 Release:
## New Content:
- Path of Wild Magic Barbarian: Wild Surge, Bolstering Magic, Unstable Backlash, Controlled Surge
## Bug Fixes:
- Guardian of Faith
- Eldritch Blast
- Cleave
- Twinned Spell
## Update Notes:
- Added a setting to automatically add generic actions upon token drop.

# 0.9.4 Release:
## New Content:
- Spell: Searing Smite
## Bug Fixes:
- Aura of Warding

# 0.9.3 Release:
## New Content:
- Spells: Ice Storm and Rime’s Binding Ice
## New Enhanced Animations:
- Ice Storm (Thanks Eskiemoh)
- Rime’s Binding Ice (Thanks Eskiemoh)

# 0.9.2 Release:
## New Content:
- Spell: Thunderous Smite
## Bug Fixes:
- Emboldening Bond
- Booming Blade
- Compelled Duel
- Warding Bond
- Effect Auras
- Template Effects
## Update Notes:
- Added a module integration setting to have Build-A-Bonus auras follow overlapping effect rules.

# 0.9.1 Release:
## Bug Fixes:
- BG3 Weapon Actions

# 0.9.0 Release:
## New Content:
- Githyanki: Astral Knowledge
- Githzerai: Mental Discipline
## Bug Fixes:
- Template Effects
- Effect Auras
## Update Notes:
- V10 Foundry support has been dropped.
- Support for D&D system version 2.4.0.

# 0.8.30 Release:
## Bug Fixes:
- Cartomancer
## Update Notes:
- Support for D&D system version 2.4.0 will be in a future release.

# 0.8.29 Release:
## Bug Fixes:
- Fixed effect creation for non-gms

# 0.8.28 Release:
## New Content:
- Spells: Antagonize and Spray of Cards
- Feat: Cartomancer
## Bug Fixes:
- Enhanced Weapon
- Radiant Weapon
- Repeating Shot
- Returning Weapon
- Vicious Intent
- Breath of the Dragon
- BG3 Weapon Actions
- Breath Weapon
- Metallic Breath Weapon
- Breath Weapon (Legacy)
- Tasha's Otherworldly Guise

# 0.8.27 Release:
## Bug Fixes:
- Booming Blade
- Green-Flame Blade

# 0.8.26 Release:
## New Content:
- Spells: Booming Blade and Green-Flame Blade
## Bug Fixes:
- Check Cover
- Firearm Critical

# 0.8.25 Release:
## Bug Fixes:
- Thunderwave

# 0.8.24 Release:
## Bug Fixes:
- Trick Shot

# 0.8.23 Release:
## New Content:
- Spell: Synaptic Static
## Bug Fixes:
- Starlight Step
- Favored by the Gods

# 0.8.22 Release:
## New Content:
- Firbolg: Hidden Step
- Spell: Flame Blade

# 0.8.21 Release:
## New Content:
- Gunslinger Fighter: Piercing Shot and Violent Shot
- Spell: Thunderwave
## Bug Fixes:
- Vicious Intent
- Spelling and grammar in the settings (Thanks BarovianBadass)

# 0.8.20 Release:
## New Content:
- Gunslinger Fighter: Adept Marksman, Hemorrhaging Critical, Lightning Reload, Quickdraw, Rapid Repair, Vicious Intent, Bullying Shot, Dazing Shot, Deadeye Shot, Disarming Shot, Forceful Shot, Winging Shot, Repair Firearm, and Reload Firearm
- Item: Firearm (CR)
## Update Notes:
- Piercing Shot and Violent Shot will be in a future update.

# 0.8.19 Release:
## Bug Fixes:
- Tasha Summons
- Hybrid Transformation
- Genie's Vessel
- Lucky Footwork

# 0.8.18 Release:
## Bug Fixes:
- Call the Hunt: Bite
- Update Checker

# 0.8.17 Release:
## New Content:
- Actions: Check Cover
## Update Notes:
- Added Optional Update Checker

# 0.8.16 Release:
## New Content:
- Metallic Dragonborn: Breath Weapon and Metallic Breath Weapon
- Mark of Warding Dwarf: Warder’s Intuition
## Bug Fixes:
- Goading Attack

# 0.8.14 Relase
## Bug Fixes:
- Effect Origin Patch

# 0.8.13 Release:
## New Content:
- Spell: Aura of Life
- Cleric: Harness Divine Power
- Chromatic Dragonborn: Breath Weapon and Chromatic Warding
- Draconblood Dragonborn: Forceful Presence
- Gem Dragonborn: Breath Weapon and Gem Flight
- Legacy Dragonborn: Breath Weapon
## Bug Fixes:
- Brute
- Draining Kiss

# 0.8.12 Release:
## Bug Fixes:
- Spike Growth
- Hunger of Hadar

# 0.8.11 Release:
## New Content:
- Spell: Hunger of Hadar
- Minotaur: Labyrinthine Recall
## Bug Fixes:
- Danger Sense
- Holy Nimbus
- Boots of Elvenkind
- Eyes of the Eagle
- Stone Camouflage

# 0.8.10 Release:
## Bug Fixes:
- Thunderbolt Strike

# 0.8.07 Release:
## Update Notes:
- Generic Spell Animations have been removed and are now part of Autumn's new module [Universal Animations](https://foundryvtt.com/packages/universal-animations)
## Bug Fixes:
- Scorching Ray

# 0.8.06 Release:
## Bug Fixes:
- Scorching Ray
## New Enhanced Animations (Thanks Eskiemoh):
- Scorching Ray

# 0.8.05 Release:
## Bug Fixes:
- Magic Missile
- Empowered Evocation

# 0.8.04 Release:
## New Content:
- Wraps of Dyamak
## Bug Fixes:
- Thunderbolt Strike
- Shocking Grasp

# 0.8.02 Release:
## New Monster Content:
- Mud Mephit: Death Burst and Mud Breath
- Nightwalker: Annihilating Aura, Life Eater, Enervating Focus, and Finger of Doom
## Bug Fixes:
- Effect Origin Fixer
- Effect Auras

# 0.8.01 Release:
## Update Notes:
- Added a GUI to the "Additional Compendiums" setting for the item updater (Medkit).  You will need to re-select your compendiums after updating.
- Added a setting to prioritize additional compendiums, including prioritizing them over ones from this module.
- No longer using exported Midi-Qol functions for updating effects, creating effects, and deleting effects on unowned actors.
## Bug Fixes:
- Eladrin: Change Season

# 0.7.54 Release:
## New Content:
- Way of the Ascendant Dragon Monk: Draconic Strike, Breath of the Dragon, and Augment Breath
- Monk: Ki Points and Unarmed Strike
- Aasimar: Healing Hands
- Nature Domain Cleric: Channel Divinity: Charm Animals and Plants
## Bug Fixes:
- Focused Aim
- Necrotic Shroud

# 0.7.53 Release:
## Bug Fixes:
- Aasimar Radiant Soul
- Aasimar Radiant Consumption

# 0.7.52 Release:
## Bug Fixes:
- Ancestral Protectors
- Divine Fury
- Template rotation patch for V11

# 0.7.51 Release:
## Bug Fixes:
- D&D5E Animations module integration
## Update Notes:
- Added square template rotation patch.

# 0.7.50 Release:
## Bug Fixes:
- Eldritch Blast

# 0.7.49 Release:
## Bug Fixes:
- Lightning Lure
- Magical Inspiration
## Update Notes:
- Added module integration setting for D&D5E Animations.

# 0.7.48 Release:
## Update Notes:
- Module is now bundled for better performance (Thanks MrPrimate).

# 0.7.47 Release:
## New Content:
- Spell: Compelled Duel
- Kobold: Draconic Cry (Thanks SaltyJ)
## Bug Fixes:
- Arcane Ward
- Emboldening Bond
- Experimental Elixir
- Warding Bond
## Update Notes:
- Added more module integration settings for Automated Animations and Build A Bonus.

# 0.7.46 Release:
## New Content:
- Inquisitive Rogue: Insightful Fighting and Eye for Weakness
- Blood Hunter: Blood Curse of Binding
- Feats: Agent of Order: Stasis Strike, Baleful Scion: Grasp of Avarice, Planar Wanderer: Portal Cracker, Planar Wanderer: Planar Adaptation, Righteous Heritor: Soothe Pain, and Soul of the Storm Giant: Maelstrom Aura
## Bug Fixes:
- Strange Metabolism
- Emboldening Bond
- Sneak Attack
- Manifest Mind
- Arcane Ward
## New Enhanced Animations (Thanks Eskiemoh):
- Sneak Attack
## Update Notes:
- 3rd Party Reactions will now display a message to the GM while waiting for the reaction dialog.

# 0.7.45 Release:
## New Content:
- Spell: Frost Fingers
- Generic Spell Animations. These only require JB2A free.
## Bug Fixes:
- Manifest Mind
## New Enhanced Animations (Thanks Eskiemoh):
- Lightning Lure
## Update Notes:
- When using generic spell animations, spells that have CPR animations must be updated via the medkit to not overlap.

# 0.7.44 Release:
## New Content:
- Spell: Enlarge/Reduce
## Bug Fixes:
- Manifest Mind
## New Enhanced Animations (Thanks Eskiemoh):
- Enlarge/Reduce

# 0.7.43 Release:
## New Content:
- Order of Scribes Wizard: Manfest Mind (Thanks Autumn)
- Homunculus Servant: Channel Magic (Thanks Autumn)
## New Monster Content:
- Many creatures: Parry and Leadership

# 0.7.40 Release:
## New Content:
- Spell: Summon Lesser Demons
- Generic Cast Animations
## Bug Fixes:
- Armor of Agathys
## New Enhanced Animations (Thanks Eskiemoh):
- Shocking Grasp
- Armor of Agathys

# 0.7.39 Release:
## Bug Fixes:
- Rage
- Combat Maneuvers

# 0.7.38 Release:
## New Content:
- Far Step
## Bug Fixes:
- Form of Dread
- Grave Touched
- Form of Dread: Fear
- Fire Shield
## New Enhanced Animations (Thanks Eskiemoh):
- Far Step

# 0.7.37 Release:
## New Content:
- Spell: Fire Shield
## New Enhanced Animations (Thanks Eskiemoh):
- Fire Shield

# 0.7.36 Release:
## Bug Fixes:
- Fire Storm

# 0.7.35 Release:
## New Content:
- Spell: Teleport
## Bug Fixes:
- Savage Attacks
- Repeating Shot
## New Enhanced Animations (Thanks Eskiemoh):
- Teleport

# 0.7.34 Release:
## New Content:
- Spell: Fire Storm
## Bug Fixes:
- Faerie Fire
- Arcane Ward

# 0.7.33 Release:
## New Content:
- Path of the Beast Barbarian: Form of the Beast, Bestial Soul, Infectious Fury, and Call the Hunt
## New Monster Content:
- Rug of Smothering: Damage Transfer and Smother (Thanks TMinz)
## Bug Fixes:
- Slasher: Reduce Speed
- Beacon of Hope
- Lightning Lure
- Shield Guardian: Bound
## Update Notes:
- Warpgate version 1.19.0 or higher is now required.
- Grapple Action will now use the module "Ridable" for grappling when active (Thanks TMinz).

# 0.7.32 Release:
## New Content:
- Spells: Burning Hands, Disintegrate, Faerie Fire, and Fly
## Bug Fixes:
- Crusher
- Magic Missile
- Rage
- Vortex Warp
## New Enhanced Animations (Thanks Eskiemoh):
- Burning Hands
- Disintegrate
- Faerie Fire
- Fly
- Rage
- Vortex Warp
## Update Notes:
- Added "Animated Spell Effects: Cartoon" as an optional module requirement. This module is required for many of the new enhanced animations.

# 0.7.31 Release:
## Bug Fixes:
- Darkness

# 0.7.30 Release:
## Bug Fixes:
- Fog Cloud
- Concussive Smash
- Lacerate
- Backbreaker

# 0.7.29 Release:
## New Content:
- Feat: Crusher
## Bug Fixes:
- Crusher: Critical
- Vortex Warp
- Darkness (Thanks TMinz)
- Fog Cloud (Thanks TMinz)
- Spirit Guardians (Thanks TMinz)

# 0.7.28 Release:
## New Content:
- Feat: Savage Attacker

# 0.7.27 Release:
## New Content:
- Spells: Guardian of Nature and Insect Plague
- Harengon: Lucky Footwork
- Battle Master Fighter: Relentless
## Bug Fixes:
- Cloudkill
- Maneuvers

# 0.7.26 Release:
## Bug Fixes:
- Steel Defender
- Homunculus Servant
- Animating Performance
- Summon Wildfire Spirit
- Primal Companion
- Cleave
- Concussive Smash
- Pommel Strike
- Eldritch Blast
- Summon Aberration
- Summon Beast
- Summon Celestial
- Summon Construct
- Summon Draconic Spirit
- Summon Elemental
- Summon Fey
- Summon Fiend
- Summon Shadowspawn

# 0.7.25 Release:
## New Monster Content:
- Duergar Mind Master: Duergar Resilience, Mind-Poison Dagger, Invisibility, Mind Mastery, Reduce
## Bug Fixes:
- Favored Foe

# 0.7.24 Release:
## Bug Fixes:
- BG3 weapon action proficiency detection in v11

# 0.7.23 Release:
## Bug Fixes:
- Concussive Smash
- Pommel Strike
- Rush Attack

# 0.7.22 Release:
## New Content:
- Tasha's Otherworldly Guise
## Bug Fixes:
- Relentless Endurance

# 0.7.21 Release:
## Bug Fixes:
- Piercing Shot

# 0.7.19 Release:
## New Homebrew Content:
- Baldur's Gate 3 Weapon Actions: Backbreaker, Brace, Cleave, Concussive Smash, Flourish, Hamstring Shot, Heartstopper, Lacerate, Maiming Strike, Mobile Shot, Piercing Shot, Piercing Strike, Pommel Strike, Prepare, Rush Attack, Tenacity, Topple, Weakening Strike
## Bug Fixes:
- Empowered Evocation
- Tasha's Caustic Brew
- Sorcery Points
- Holy Weapon

# 0.7.18 Release:
## New Content:
- Artificer Infusions: Radiant Weapon, Repeating Shot, Repulsion Shield, Resistant Armor, Returning Weapon, and Spell-Refueling Ring

# 0.7.17 Release:
## New Content:
- Artificer Infusions: Enhanced Defense, Enhanced Weapon, Helm of Awareness, Mind Sharpener
## Bug Fixes:
- Arcane Propulsion Armor
- Summon Elemental

# 0.7.15 Release:
## New Content:
- Items: Wand of the War Mage
- Artificer Infusions: Boots of the Winding Path and Enhanced Arcane Focus
## Bug Fixes:
- Animate Dead
- Toll the Dead

# 0.7.14 Release:
## New Content:
- Spells: Find Steed, Find Greater Steed
- Artificer Infusions: Arcane Propulsion Armor, Armor of Magical Strength
## Bug Fixes:
- Twinned Spell

# 0.7.13 Release:
## New Content:
- Oath of Devotion Paladin: Sacred Weapon, Aura of Devotion, Purity of Spirit, Holy Nimbus

# 0.7.12 Release:
## New Content:
- School of Evocation Wizard: Sculpt Spells, Potent Cantrip, Empowered Evocation, and Overchannel
## Bug Fixes:
- Radiant Soul (Warlock)
- Emboldening Bond
- Effect Auras

# 0.7.11 Release:
## Bug Fixes:
- Grapple
- Shove
- Grappling Strike

# 0.7.10 Release:
## Bug Fixes:
- Bestow Curse

# 0.7.09 Release:
## Bug Fixes:
- Cloud Strike
- Fire Strike
- Frost Strike
- Hill Strike
- Stone Strike
- Storm Strike
- Effect Auras

# 0.7.07 Release:
## New Content:
- Crystal Blade
## Bug Fixes:
- Grease
- Squeeze
- Underwater
- Expert Divination

# 0.7.06 Release:
## Bug Fixes:
- Find Familiar

# 0.7.05 Release:
## New Content:
- Spells: Grease

# 0.7.04 Release:
## Bug Fixes:
- Fix for remote document dialogs.

# 0.7.03 Release:
## Update Notes:
- The medkit can now update renamed items that have previously had an automation applied (from v0.7.01 or higher).
## New Content:
- Spells: Find Familiar and Shield of Faith
- Actions: Squeeze and Underwater
- Eldritch Invocation: Investment of the Chain Master
## Bug Fixes:
- Conjure Animals
- Conjure Celestial
- Conjure Elemental
- Conjure Fey
- Conjure Minor Elementals
- Conjure Woodland Beings
- Guardian of Faith

# 0.7.02 Release:
## New Features:
- War Magic Wizard: Durable Magic
## Bug Fixes:
- Conjure Celestial
- Preserve Life

# 0.7.01 Release:
## Update Notes:
- Added version info to all automations and added a setting to verify automations that are being run are up to date.  It is recommended to re-apply all automations.  Monster automation version checking will be included in a future update.
- The medkit icon in the title bar will change colors depending on automation status.  Green: Up to date, Yellow: Automation available or the version on the item is unknown, Red: Automation is out of date.
- Added support for "Limits" and "Walled Templates" for the following spells: Darkness, Summon Fey, and Fog Cloud (Thanks txm3278).
## New Content:
- Favored Foe
## Bug Fixes:
- Animating Performance
- Aura of Alacrity
- Aura of Courage
- Aura of Protection
- Aura of Purity
- Conjure Animals
- Conjure Celestial
- Conjure Elemental
- Conjure Fey
- Conjure Minor Elementals
- Conjure Woodland Beings
- Darkness
- Eldritch Smite
- Fog Cloud
- Lantern of Revealing
- Primal Companion
- Steel Defender
- Summon Drake Companion
- Summon Fey
- Summon Wildfire Spirit

# 0.5.69 Release:
## Bug Fixes:
- Eldritch Smite

# 0.5.67 Release:
## New Content:
- Feats: Guile of the Cloud Giant: Cloudy Escape, Vigor of the Hill Giant: Bulwark, Ember of the Fire Giant: Searing Ignition, Fury of the Frost Giant: Frigid Retaliation, Keenness of the Stone Giant: Stone Throw
## Bug Fixes:
- Homunculus Servant
- Fire Elemental: Fire Form
## Update Notes:
- Global setting added for Other Summons Folder. Individual item configuration will overwrite this.

# 0.5.66 Release:
## Bug Fixes:
- Strike of the Giants (Hill)

# 0.5.65 Release:
## New Content:
- Feats: Strike of the Giants (Fire), Strike of the Giants (Hill), Strike of the Giants (Stone)

# 0.5.64 Release:
## Update Notes
- Added a button to update all tokens on all scenes with automations from this module.
## New Content:
- Feats: Strike of the Giants (Frost), Strike of the Giants (Storm), Strike of the Giants (Cloud)

# 0.5.63 Release:
## Bug Fixes:
- Reaper
- Scorching Ray
- Storm Sphere

# 0.5.62 Release:
## Bug Fixes:
- Heat Metal

# 0.5.61 Release:
## Bug Fixes:
- Bulk Actor Updater

# 0.5.60 Release:
## Update Notes:
- Added a menu to the settings to bulk update actors with automations from this module.

# 0.5.59 Release:
## New Content:
- Spells: Animate Dead, Conjure Animals, Conjure Celestial, Conjure Elemental, Conjure Fey, Conjure Minor Elementals, Conjure Woodland Beings (Thanks Autumn)

# 0.5.58 Release:
## Bug Fixes:
- Active Effect Origin Fix

# 0.5.57 Release:
## Bug Fixes:
- Spirit Shroud

# 0.5.56 Release:
## New Content:
- School of Abjuration Wizard: Arcane Ward and Projected Ward

# 0.5.55 Release:
## New Content:
- Gift of the Chromatic Dragon (Thanks jlowry)
## Bug Fixes:
- Call Lightning

# 0.5.54 Release:
## Bug Fixes
- Bigby's Hand
- Danse Macabre

# 0.5.52 Release:
## New Content:
- Item: Dancing Sword
## New Monster Content:
- Scarecrow: Claw, Terrifying Glare
## Bug Fixes:
- Experimental Elixir
## Update Notes:
- Added item description note for items using configuration settings.

# 0.5.51 Release:
## New Content:
- Spell: Thunder Step
## Bug Fixes:
- Summon Wildfire Spirit: Fiery Teleportation
## Update Notes:
- Added setting for Dice So Nice compatibility under "Module Integration."

# 0.5.50 Release:
## New Content:
- Lantern of Revealing
## New Monster Content:
- Deep Gnome (Svirfneblin): Stone Camouflage, Gnome Cunning, Poisoned Dart
- Centaur: Charge
- Changeling: Unsettling Visage
## Bug Fixes:
- Aura of Purity

# 0.5.49 Release:
## Bug Fixes:
- Awakened Spellbook
- Guardian of Faith
- Holy Weapon

# 0.5.48 Release:
## New Content:
- Barbarian: Danger Sense
- Boots of Elvenkind
- Eyes of Minute Seeing
- Eyes of the Eagle
## New Monster Content:
- Bugbear: Brute, Surprise Attack
## Bug Fixes:
- On Hit Automation
- Distracting Strike
## Update Notes:
- The following items must be updated to continue to function: Blackrazor, Distracting Strike, Fire Form, Force Field, Heated Body, Malfunction, Regeneration, Shadow of Moil, Soul Thirst, Warding Bond

# 0.5.47 Release:
## New Content:
- Astral Elf: Astral Trance
## New Monster Content:
- Autognome: Malfunction
## Bug Fixes:
- Guardian of Faith

# 0.5.46 Release:
## New Content:
- Spell: Guardian of Faith
## Bug Fixes:
- Fey Step

# 0.5.45 Release:
## Bug Fixes:
- Swarm Damage

# 0.5.44 Release:
## Bug Fixes:
- Emboldening Bond

# 0.5.43 Release:
## New Content:
- Cleric: Potent Spellcasting
- Peace Domain Cleric: Emboldening Bond, Protective Bond, and Expansive Bond

# 0.5.42 Release:
## Bug Fixes:
- Fix file name for Linux

# 0.5.41 Release:
## Bug Fixes:
- Item Name Fixes for DDB

# 0.5.40 Release:
## New Content:
- Generic Action: Fall
- Astral Elf: Starlight Step
- Circle of Wildfire Druid: Enhanced Bond

# 0.5.39 Release:
## New Content:
- Aasimar Celestial Revelation (Necrotic Shroud)
- Aasimar Celestial Revelation (Radiant Consumption)
## Bug Fixes:
- Heat Metal

# 0.5.38 Release:
## New Content:
- Eldritch Blast
## Bug Fixes:
- Agonizing Blast
- Potion of Poison
- Spiritual Weapon

# 0.5.37 Release:
## New Content:
- Spiritual Weapon (Thanks Autumn)
## New Monster Content:
- Aarakocra: Dive Attack
## Update Notes:
- Added configuration option for custom names for summon spells and class features.
## Bug Fixes:
- Potion of Poison

# 0.5.36 Release:
## Bug Fixes:
- Eladrin Change Season
- Hybrid Transformation
- Weight of Sorrow

# 0.5.35 Release:
## New Content:
- Circle of Wildfire Druid: Summon Wildfire Spirit (Thanks Autumn)
## Bug Fixes:
- Maneuver: Distracting Strike
- Dread Ambusher

# 0.5.34 Release:
## Bug Fixes:
- Sanctuary

# 0.5.33 Release
## Bug Fixes:
- Chromatic Orb
- Metamagic

# 0.5.32 Release:
## Update Notes:
- Added configuration option for Turn Undead to allow custom class identifiers.

# 0.5.31 Release:
## Bug Fixes:
- Spirit Guardians

# 0.5.30 Release:
## Update Notes:
- Added configuration for Spirit Guardians.
## Bug Fixes:
- Spirit Guardians

# 0.5.29 Release:
## Bug Fixes:
- Awakened Spellbook
- Drake Companion
- Item Updater / Configuration
- Meta Magic
- Primal Companion

# 0.5.28 Release:
## New Content:
- Sorcerer Metamagic: Careful Spell, Twinned Spell, Transmuted Spell, Seeking Spell, Heightened Spell, and Empowered Spell (Thanks Autumn)
- Order of Scribes Awakened Spellbook: Replace Damage (Thanks Autumn)

# 0.5.27 Release:
## New Monster Content:
- Many Creatures: Regeneration

# 0.5.26 Release:
## Bug Fixes:
- Synthetic item roll fixes.
- Ray of Enfeeblement
- Engulf

# 0.5.25 Release:
## New Monster Content:
- Clockwork Defender: Electrified Bite
- Grell: Tentacles
- Tixie Tockworth: Force Field
- Troll: Regeneration
## Bug Fixes:
- Warding Bond
- Destructive Wave

# 0.5.24 Release:
## New Content:
- Spell: Chromatic Orb
## New Monster Content:
- Many Creatures: Pack Tactics
- Kobold Scale Sorcerer: Chromatic Bolt
## Bug Fixes:
- Bestow Curse
- Chill Touch
- Darkness
- Fog Cloud
- Hybrid Transformation
- Protection from Evil and Good
- Shadow of Moil
- Storm Sphere
- Suffering Echoes
- Terror Frenzy
- Wildhunt

# 0.5.23 Release:
## New Content:
- Warlock Invocation: Eldritch Smite

# 0.5.22 Release:
## Update Notes:
- Added configuration dialog for the following items:
- Eladrin Change Season and Divine Strike

# 0.5.21 Release:
## Bug Fixes:
- Dragon Vessel

# 0.5.20 Release:
## Update Notes:
- Added item configuration dialog (accessed via the medkit).  The following items have been updated to make use of this:
- Animating Performance, Bigby's Hand, Healing Spirit, Homunculus Servant, Hybrid Transformation, Magic Missile, Piercer, Primal Companion, Sneak Attack, Steel Defender, Summon Aberration, Summon Beast, Summon Celestial, Summon Construct, Summon Draconic Spirit, Summon Drake Companion, Summon Elemental, Summon Fey, Summon Fiend, Summon Shadowspawn, Summon Undead, and Tentacle of the Deeps
- Added the option to allow players to replace and configure their items.

# 0.5.19 Release:
## Bug Fixes:
- Scorching Ray

# 0.5.18 Release:
## Bug Fixes:
- Fixed setting check when Item Macro is not active.

# 0.5.17 Release:
## Bug Fixes:
- Manual Rolls

# 0.5.16 Release:
## Bug Fixes:
- Manual Rolls

# 0.5.15 Release:
## Update Notes:
- Added experimental manual rolls feature.

# 0.5.14 Release:
## Update Notes:
- Removed Compendium Folders as a hard dependency.  This module is still required for the monster item replacer in V10.

# 0.5.13 Release:
## Bug Fixes:
- Ancestral Protectors
- Armor Model
- Aura of Annihilation
- Bait and Switch
- Balm of Peace
- Bestow Curse
- Blink
- Chain Lightning
- Chill Touch
- Cleave
- Cloudkill
- Darkness
- Dawn
- Deadly Leap
- Dread Ambusher
- Engulf
- Fire Form
- Fog Cloud
- Form of Dread
- Gibbering
- Goading Attack
- Grim Harvest
- Hail of Thorns
- Healing Spirit
- Heat Metal
- Heated Body
- Hybrid Transformation
- Lightning Arrow
- Magic Missile
- Magical Inspiration
- Master's Amulet
- Moonbeam
- Potion of Poison
- Protection from Evil and Good
- Reaper
- Rotting Claws
- Sanctuary
- Scorching Ray
- Shadow of Moil
- Sickening Radiance
- Slam
- Spirit Guardians
- Stench
- Stony Lethargy
- Storm Sphere
- Strength of the Grave
- Terror Frenzy
- Undead Fortitude
- Vampiric Touch
- Warding Bond
- Weight of Sorrow
- Wildhunt
- Zone of Truth
## Update Notes:
- This module requires Midi-Qol version 10.0.46 or higher now.

# 0.5.12 Release:
## New Content:
- Spell: Shadow of Moil (Thanks Autumn)
## Bug Fixes:
- Heated Body
- Fire Form

# 0.5.11 Release:
## Update Notes:
- Reorganized module settings into menus.
- Reversed Magic Missile homebrew setting.

# 0.5.10 Release:
## Update Notes:
- Moved Item Macro from a required dependency to an optional dependency.

# 0.5.9 Release:
## New Content:
- Spells: Destructive Wave, Sapping Sting, and Sickening Radiance
## Bug Fixes:
- Cloudkill

# 0.5.8 Release:
## Bug Fixes:
- Moonbeam

# 0.5.7 Release:
## New Content:
- Spell: Moonbeam
- Shadar-kai: Blessing of the Raven Queen (Thanks Autumn)
- Orc: Relentless Endurance (Thanks Autumn)
## Bug Fixes:
- Vortex Warp

# 0.5.6 Release:
## New Content:
- Shadow Magic Sorcerer: Strength of the Grave (Thanks Autumn)
## Bug Fixes:
- Cleave
- Deadly Leap
- Goading Attack
- Grim Harvest
- Reaper
- Sanctuary
- Storm Sphere
- Thorn Whip
- Undead Fortitude
- Zone of Truth

# 0.5.4 Release:
## New Content:
- Beast Master Ranger: Primal Companion (Thanks Autumn)
- Thorn Whip (Thanks Autumn)
## Bug Fixes:
- Warding Bond

# 0.5.2 Release:
## New Content:
- Spells: Magic Missile and Scorching Ray

# 0.5.1 Release:
## Update Notes:
- Bug fix for for Warpgate menu changes.  This module now requires version 1.17.2.

# 0.4.19 Release:
## New Content:
- The Fathomless Warlock: Tentacle of the Deeps

# 0.4.18 Release:
## New Content:
- Barbarian: Rage
- Path of the Totem Warrior Barbarian: Totem Spirit: Bear
- Kalashtar: Dual Mind and Mental Discipline
## Bug Fixes:
- Wild Shape

# 0.4.17 Release:
## New Content:
- Druid: Wild Shape (Beta)
- Circle of the Moon Druid: Circle Forms and Primal Strike
- Item: Insignia of Claws
## Bug Fixes:
- Steel Defender
## Update Notes:
- Wild Shape may still need some more adjustments / fixes.  Make a backup of your actor before use and report any bugs.

# 0.4.16 Release:
## New Content:
- Battle Smith Artificer: Steel Defender and Arcane Jolt (Thanks Autumn)

# 0.4.15 Release:
## Bug Fixes:
- Effect Auras

# 0.4.14 Release:
## Update Notes:
- Initial support for v11.  Needs more testing before use in a live game.
- Module will continue to function on v10.

# 0.4.13 Release:
## Bug Fixes:
- Animating Performance

# 0.4.12 Release:
## Bug Fixes:
- Animating Performance
- Drow Hand Crossbow

# 0.4.11 Release:
## New Content:
- College of Creation Bard: Animating Performance (Thanks Autumn)
## Bug Fixes:
- Summon Drake Companion

# 0.4.10 Release:
## New Content:
- Drakewarden Ranger: Drake Companion: Summon (Thanks Autumn)
## Bug Fixes:
- Dread Ambusher
- Swarm Damage
## Other Notes:
- Removed the Defensive Field setting and replaced it with a generic short / long rest setting.

# 0.4.9 Release:
## Bug Fixes:
- Bigby's Hand

# 0.4.8 Release:
## New Content:
- Spell: Vortex Warp
## Bug Fixes:
- Bigby's Hand

# 0.4.7 Release:
## New Monster Content:
- Flesh Golem: Berserk

# 0.4.6 Release:
## New Content:
- Spell: Dawn

# 0.4.5 Release:
## New Content:
- Artificer Infusion: Homunculus Servant (Thanks Autumn)
## Bug Fixes:
- Danse Macabre

# 0.4.4 Release:
## New Content:
- Spell: Bigby's Hand (Thanks Autumn)

# 0.4.2 Release:
## New Content:
- Spell: Danse Macabre

# 0.4.1 Release:
## Update Notes:
- Actor updater will now list the updated items (Requires DDB Importer version 3.4.24 or higher).

# 0.4.0 Release:
## Update Notes:
- This module requires Midi-Qol version 10.0.45 or higher in preparation of Midi-Qol macro changes for v11.
- Updated required DnD5e system version to 2.2.1.
## Bug Fixes:
- Blackrazor

# 0.3.77 Release:
## Bug Fixes:
- Fog Cloud

# 0.3.76 Release:
## New Content:
- Spell: Fog Cloud
## Bug Fixes:
- Darkness

# 0.3.72 Release:
## New Content:
- Magic Item: Blackrazor
## Bug Fixes:
- Dark One's Blessing

# 0.3.71 Release:
## New Content:
- Telekinetic: Shove (Thanks Autumn)
## Bug Fixes:
- Shove, Lightning Lure, Pushing Attack Maneuver

# 0.3.70 Release:
## Bug Fixes:
- Elemental Adept

# 0.3.68:
## Bug Fixes:
- Summon Celestial

# 0.3.67:
## Bug Fixes:
- Summon Fey

# 0.3.66:
## Bug Fixes:
- Blade Flourish

# 0.3.64:
## Bug Fixes:
- Elemental Adept
- Healing Spirit

# 0.3.63:
## Bug Fixes:
- Sanctuary

# 0.3.61:
## Update Notes:
- All automations that modify damage rolls now properly take into account your critical roll settings from the 5E system.
## Bug Fixes:
- Armor Model, Divine Fury, Blade Flourish, Rite of the Dawn, Divine Strike, Divine Smite, Sneak Attack, Grave Touched, Grovelthrash, Shadow Demon Claws, Bestow Curse, Hex, Hunter's Mark, Lightning Arrow, and Spirit Shroud
## Other Notes:
- This module will not function on v11 of Foundry.  Update at your own risk.  V11 support will happen in a future update.

# 0.3.60:
## Bug Fixes:
- Sneak Attack

# 0.3.59:
## Bug Fixes:
- Hunter's Mark

# 0.3.58:
## Bug Fixes:
- Rakish Audacity

# 0.3.57:
## New Content:
- Rogue: Sneak Attack
- Swashbuckler Rogue: Rakish Audacity
## New Monster Content:
- Many Creatures: Sneak Attack
## Bug Fixes:
- Hunter's Mark

# 0.3.56:
## New Content:
- Spell: Warding Bond
## Bug Fixes:
- Piercer

# 0.3.55:
## Bug Fixes:
- Beacon of Hope
- Shield Guardian: Bound
- Reaper

# 0.3.54:
## New Content:
- Spell: Healing Spirit
## Other Notes:
- Renamed update summon actor setting.

# 0.3.53:
## New Content:
- Spell: Misty Step

# 0.3.52:
## New Content:
- Spell: Summon Draconic Spirit

# 0.3.51:
## Bug Fixes:
- Elemental Adept

# 0.3.50:
## New Monster Content:
- Fragment of Krokulmar: Psionic Revitalization and Squirming Dodge
## Bug Fixes:
- Mass Cure Wounds

# 0.3.49:
## Bug Fixes:
- Cleave

# 0.3.48:
## Bug Fixes:
- Summon Undead
- Aura Of Annihilation

# 0.3.47:
## New Monster Content:
- Bodak: Death Gaze, Sunlight Hypersensitivity, Aura of Annihilation
## Bug Fixes:
- Shove
- Sanctuary

# 0.3.46:
## New Content:
- Spell: Hail of Thorns
## Bug Fixes:
- Commanding Strike

# 0.3.45:
## New Content:
- Generic Actions: Dash, Disengage, Dodge, Grapple, Hide, Ready Action, Ready Spell, Search, Shove
## Bug Fixes:
- Twinkling Constellations

# 0.3.44:
## Bug Fixes:
- Starry Form

# 0.3.43:
## New Content:
- Circle of Stars Druid: Starry Form and Twinkling Constellations (Thanks Wolfe)

# 0.3.42:
## Bug Fixes:
- Elemental Adept

# 0.3.41:
## New Monster Content:
- Shield Guardian: Bound and Regeneration

# 0.3.40:
## Bug Fixes:
- Summon Undead

# 0.3.38:
## New Features:
- Quick Insert Summon: Added a method to summon any actor using the Quick Insert module.

# 0.3.37:
## New Content:
- Spell: Summon Undead
- School of Necromancy Wizard: Undead Thralls
## Bug Fixes:
- Crimson Rite
- Eyes of Night

# 0.3.35:
## New Content:
- Spell: Summon Shadowspawn

# 0.3.34:
## Bug Fixes:
- Shadowblade

# 0.3.33:
## Bug Fixes:
- Summon Fiend

# 0.3.32:
## New Content:
- Spell: Summon Fiend
## Bug Fixes:
- Hybrid Transformation
- Patient Defense
- Bestow Curse
- Eladrin Season

# 0.3.31:
## Bug Fixes:
- Regeneration
- Dragon Vessel
- Stormgirdle

# 0.3.30:
## Bug Fixes:
- Summon Fey

# 0.3.29:
## New Content:
- Spell: Summon Fey
## Bug Fixes:
- Summon Elemental
- Darkness

# 0.3.28:
## Bug Fixes:
- Summon Construct
- Summon Elemental

# 0.3.27:
## Bug Fixes:
- Ring of Spell Storing

# 0.3.26:
## Bug Fixes:
- Synthetic items will now auto-roll damage to prevent errors.

# 0.3.25:
## Bug Fixes:
- Sanctuary
- Summon Aberration
- Summon Beast
- Summon Celestial
- Summon Construct
- Summon Elemental

# 0.3.23:
## New Content:
- Spell: Summon Elemental
## Bug Fixes:
- Summon Aberration
- Summon Beast
- Summon Celestial
- Summon Construct
- Hybrid Transformation

# 0.3.22:
## Bug Fixes:
- Hex
- Hybrid Transformation
- Predatory Strike

# 0.3.21:
## Update Notes:
- Automatic import and updates to Tasha summon actors is now an optional setting.
- Added a way to customize the summon avatars and images.

# 0.3.20:
## New Content:
- Spells: Summon Aberration, Summon Beast, Summon Celestial, Summon Construct
## Bug Fixes:
- Maneuver: Bait and Switch
## Other Notes:
- Other Tasha's Summoning spells will be added soon.  As well as a summoning animation.

# 0.3.19:
## Bug Fixes:
- Hexblade's Curse

# 0.3.18:
## Bug Fixes:
- Hexblade's Curse

# 0.3.17:
## Bug Fixes:
- Grim Havest
- Gibbering Mouther: Aberrant Ground, Gibbering, Blinding Spittle

# 0.3.16:
## Bug Fixes:
- Bestow Curse
- Aura of Vitality

# 0.3.15:
## New Content:
- Spell: Bestow Curse

# 0.3.14:
## New Monster Content:
- Shadar-kai Soul Monger: Fey Ancestry, Soul Thirst, Weight of Ages, Shadow Dagger, and Wave of Weariness

# 0.3.13:
## New Monster Content:
- Drow House Captain: Hand Crossbow
- Drow Shadowblade: Hand Crossbow
## Bug Fixes:
- Holy Weapon
- Savage Attacks

# 0.3.12:
## Bug Fixes:
- Holy Weapon

# 0.3.11:
## New Content:
- Spell: Life Transference
- Half-Orc: Savage Attacks

# 0.3.10:
## Bug Fixes:
- Storm Sphere

# 0.3.9:
## New Content:
- The Hexblade Warlock: Hexblade's Curse
- Warlock Invocations: Maddening Hex and Relentless Hex
## Bug Fixes:
- Ray of Enfeeblement

# 0.3.7:
## Bug Fixes:
- Added missing VAE button for Aura of Vitality

# 0.3.6:
## New Features:
- Added support for Visual Active Effects:
- Added a optional setting for temporary items to have a button in VAE.
- Added a optional setting to automatically add descriptions to effects in VAE from the item description or Convenient Effect description. This will only apply if the description isn't set.
- Added a optional setting to ignore effects created by NPCs when adding automatic descriptions.

# 0.3.5:
## Bug Fixes:
- Elemental Adept
- Undead Fortitude
- Beacon of Hope
- Death Ward

# 0.3.4:
## Bug Fixes:
- Fixed movement auras not properly being removed.

# 0.3.3:
## Bug Fixes:
- Spirit Guardians

# 0.3.2:
## Bug Fixes:
- Healing Light

# 0.3.1:
## New Content:
- Spell: Zone of Truth

# 0.3.0:
## Update Notes:
- This version requires Midi-Qol version 10.0.36 or higher.
- Updating automations from this module on actors is recommended but technically not required.

# 0.2.28:
## New Content:
- Spell: Lightning Lure
- Warlock Eldritch Invocation: Grasp of Hadar

# 0.2.27:
## New Content:
- Spell: Toll the Dead
- Warlock Eldritch Invocations: Agonizing Blast and Repelling Blast

# 0.2.26:
## Bug Fixes:
- Ancestral Protectors

# 0.2.25:
## New Content:
- Spell: Hunter's Mark

# 0.2.24:
## New Content:
- Cleric: Blessed Strikes

# 0.2.23:
## New Content:
- School of Necromancy Wizard: Grim Harvest
- Dwarf: Dwarven Resilience
## Bug Fixes:
- Experimental Elixirs
- Vampiric Touch
## New Features:
- Added cast data flags to temporary items created by spells.

# 0.2.21:
## New Monster Content:
- Dream Eater: Engulfing Nightmare and Ghastly Visions
- Gibbering Mouther: Aberrant Ground, Bite, Blinding Spittle, and Gibbering
## Bug Fixes:
- Dybbuk: Tentacle
- Shadow: Strength Drain

# 0.2.20:
## New Content:
- Feat: Slasher
- Spell: Guiding Bolt

# 0.2.19:
## Bug Fixes:
- Vampiric Touch

# 0.2.18:
## New Content:
- Path of the Zealot Barbarian: Zealous Presence
- Feat: Crusher Critical Hit
## Bug Fixes:
- Paladin: Aura of Protection
- Paladin: Aura of Courage

# 0.2.17:
## New Content:
- Pallid Elf: Incisive Sense
## Bug Fixes:
- Paladin: Aura of Courage
- Artificer: Armor Model

# 0.2.16:
## New Content:
- Feat: Piercer
## Bug Fixes:
- Death Ward
- Elemental Adept

# 0.2.14:
## Bug Fixes:
- Effect Hook

# 0.2.13:
## Updated Content:
- Spike Growth
## Bug Fixes:
- Elemental Adept

# 0.2.12:
## New Content:
- Grave Domain Cleric: Path to the Grave
- Light Domain Cleric: Radiance of the Dawn
- Oath of Glory Paladin: Aura of Alacrity
## Bug Fixes:
- Spirit Shroud

# 0.2.11:
## New Features:
- Added a setting to enable the homebrew rule for exploding healing dice.
## New Content:
- Feat: Orcish Fury

# 0.2.10:
## New Features:
- Effect Auras can now run a world macro or function.

# 0.2.9:
## Bug Fixes:
- Monk: Focused Aim

# 0.2.8:
## New Content:
- Elemental Adept
## Bug Fixes:
- Beacon of Hope

# 0.2.6:
## New Content:
- The Archfey Warlock: Fey Presence and Misty Escape
- Vitriolic Sphere
## Bug Fixes:
- Hold Person
- Hypnotic Pattern
- Ray of Enfeeblement
## New Features:
- Added a setting to disable the V10 changes to Invisibility and Blinded.

# 0.2.5:
## New Content:
- Twilight Domain Cleric: Eyes of Night, Steps of Night, and Vigilant Blessing
- Oath of Glory Paladin: Peerless Athlete
- Help Action

# 0.2.3:
## New Content:
- The Genie Warlock: Elemental Gift
## New Features:
- The item replacer can now check additional compendiums (The bulk actor replacer does not include this).

# 0.2.2:
## New Content:
- Blight
- Pass Without Trace
- The Genie Warlock: Genie's Wrath

# 0.2.0:
## Bug Fixes:
- Effect Auras reworked.
## Update Notes:
- You will need to replace the following items after updating: Aura of Protection, Aura of Courage, and Aura of Purity.

# 0.1.16:
## New Content:
- Aura of Vitality
## New Monster Content:
- Shambling Mound: Slam, Engulf, and Lightning Absorption
## Bug Fixes:
- Turn Undead

# 0.1.15:
## Bug Fixes:
- Favored By The Gods

# 0.1.14:
## Bug Fixes:
- Turn Undead
- Dark One's Blessing

# 0.1.13:
## Bug Fixes:
- Storm Sphere
- Monk: Evasion

# 0.1.12:
## New Content:
- Fey Wanderer Ranger: Beguiling Twist

# 0.1.11:
## New Content:
- Paladin: Aura of Protection and Aura of Courage
## Bug Fixes:
- Aura of Purity

# 0.1.10:
## New Content:
- Aura of Purity

# 0.1.8:
## Bug Fixes:
- Eladrin: Change Season
- Ancenstral Protectors
- Crimson Rite
- Hybrid Transformation
- Ring of Spell Storing
- Stormgirdle
- Hex

# 0.1.7:
## Bug Fixes:
- Combat Maneuvers

# 0.1.6:
## New Features:
- College of Creation Bard: Mote of Potential

# 0.1.5:
## New Features:
- Eladrin: Fey Step and Change Season

# 0.1.1:
## New Features:
- Added a feature to update all of an actor's items to my automations (Requires D&D Beyond Importer)
## Update Notes:
- This update requires Midi-Qol version 10.0.35 or higher.
- All previously added items on actors from this module will need to be replaced to avoid errors.
- The CPR Macros folder is no longer needed and is safe to be deleted.

# 0.0.90:
## Bug Fixes:
- Circle of Mortality
- Beacon of Hope

# 0.0.89:
## Bug Fixes:
- Sweeping Attack

# 0.0.88:
## New Content:
- Path of the Zealot Barbarian: Divine Fury
- Grave Domain Cleric: Circle of Mortality

# 0.0.86:
## New Monster Content:
- Corpse Flower: Stench of Death and Reanimate

# 0.0.85:
## New Monster Content:
- Duergar: Enlarge, Invisibility, and Duergar Resilience
## Bug Fixes:
- Mark of Shadow Elf: Cunning Intuition
- Mark of Detection Half-Elf: Deductive Intuition

# 0.0.78:
## Bug Fixes:
- Spirit Guardians
- Thunderbolt Strike

# 0.0.77:
## New Content:
- Cleric: Divine Strike
- Tempest Domain Cleric: Thunderbolt Strike
- Plasmoid: Natural Resilience
## Bug Fixes:
- Lizardfolk: Hungry Jaws

# 0.0.76:
## New Content:
- Drow: Hand Crossbow
- Drow Inquisitor: Death Lance
## New Features:
- Feature detection on monsters will now use the sidebar actor name for detection. (You can update features on renamed unlinked actors that have been renamed now).

# 0.0.75:
## New Content:
- Order of the Mutant Blood Hunter: Mutagencraft

# 0.0.74:
## Bug Fixes:
- Cleave, Fire Form, Heated Body, Armor of Agathys, Beacon of Hope, Mass Cure Wounds, and Wither and Bloom

# 0.0.73:
## Bug Fixes:
- Beacon of Hope
- Divine Smite

# 0.0.72:
## New Content:
- Beacon of Hope
- Blessing of the Forge

# 0.0.69:
## New Content:
- Twilight Domain: Twilight Sanctuary
## Bug Fixes:
- Ancestral Protectors
- Wither and Bloom
- Compendium item fetch speed improvements (Thanks MrPrimate)

# 0.0.67:
## New Content:
- Channel Divinity: Turn Undead
## New Monster Features:
- Turn Resistance and Turn Immunity

# 0.0.65:
## New Monster Content:
- Swarm of Cranium Rats, Swarm of Sorrowfish, Sahuagin Hatching Swarm, Swarm of Bats, Swarm of Insects (Beetles, Spiders, and Wasps), Swarm of Quippers, Swarm of Ravens, Swarm of Animated Books, Swarm of Mechanical Spiders, Swarm of Campestris, and Skeletal Swarm: Swarm Damage
- Azer: Heated Body

# 0.0.63:
## New Monster Content:
- Sprite: Shortbow
## Bug Fixes:
- Heat Metal

# 0.0.62:
## New Content:
- Life Domain Cleric: Preserve Life
- Oath of Glory Paladin: Inspiring Smite

# 0.0.57:
## New Content:
- Battle Master Maneuvers: Ambush, Bait and Switch, Brace, Commander's Strike, Disarming Strike, Distracting Strike, Evasive Footwork, Feinting Attack, Goading Attack, Grappling Strike, Lunging Attack, Maneuvering Attack, Parry, Precision Attack, Pushing Attack, Quick Toss, Rally, Riposte, Sweeping Attack, Tactical Assessment, and Trip Attack
## New Monster Content:
- Adult Oblex: Aversion to Fire and Eat Memories
## Bug Fixes:
- Tidal Wave

# 0.0.55:
## New Content:
- Heat Metal

# 0.0.54:
## New Content:
- Potion of Fire Breath
- Stormgirdle (Dormant - Exalted)
## Bug Fixes:
- Fire Elemental: Touch and Fire Form

# 0.0.53:
## New Monster Content:
- Fire Snake: Heated Body
- Salamander: Heated Body and Tail

# 0.0.51:
## New Content:
- Grovelthrash (Dormant - Exalted)

# 0.0.50:
## New Content:
- Dragon's Wrath Weapon (Slumbering - Ascendant)

# 0.0.49:
## New Content:
- Dragon Vessel (Slumbering - Ascendant)
- Dragon-Touched Focus (Slumbering - Stirring)

# 0.0.48:
## New Content:
- Alchemist Artificer: Restorative Reagents
## Bug Fixes:
- Storm Sphere
- Spirit Guardians

# 0.0.47:
## New Content:
- Spirit Guardians
## Bug Fixes:
- Heart of the Storm
- Many in combat check fixes.

# 0.0.46:
## New Content:
- Storm Sphere

# 0.0.43:
## New Monster Content:
- Hezrou, Stench Kow, Troglodyte, Catoblepas, and Leucrotta: Stench
- Ghast and Shadowghast: Claws, Stench

# 0.0.42:
## New Content:
- Elixir of Health
- Oil of Sharpness
- Potion of Advantage
- Potion of Aqueous Form
- Potion of Diminution
- Potion of Giant Size
- Potion of Growth
- Potion of Heroism
- Potion of Invisibility
- Potion of Invulnerability
- Potion of Maximum Power
- Potion of Poison
- Potion of Speed
- Potion of Vitality

# 0.0.41:
## Bug Fixes:
- Experimental Elixir
- Heart of the Storm
- Healing Light
- Spirit Shroud

# 0.0.39:
## New Content:
- Path of the Ancestral Guardian: Ancestral Protectors
## Bug Fixes:
- Once per turn check fixes.

# 0.0.37:
## New Content:
- Ray of Enfeeblement
- Aasimar: Celestial Revelation (Radiant Soul)
## Bug Fixes:
- Melf’s Acid Arrow
## New Features:
- On Use Priority Queue: Automation macros from this module will execute in pre-determined priority for the purpose of compatibility between multiple macros that adjust attack and damage rolls.

# 0.0.35:
## New Monster Content:
- Fire Elemental: Fire Form and Touch
- Zombie: Undead Fortitude

# 0.0.32:
## New Monster Content:
- Gallows Speaker: Foretelling Touch and Suffering Echoes
## Bug Fixes:
- Chain Lightning

# 0.0.31:
## New Content:
- Chain Lightning
## New Monster Content:
- Homunculus: Bite
- Incubus and Succubus: Draining Kiss
- Shadow Demon: Claws
- Shadow: Strength Drain
## Updated Features:
- Improvements to automation detection function for NPCs.

# 0.0.29:
## New Monster Content:
- Elder Oblex: Eat Memories and Aversion to Fire
## New Features:
- Added an icon to items to allow you to update the item with my automation if one is available.

# 0.0.27:
## New Content:
- Warforged: Constructed Resilience
## New Monster Content:
- Dybbuk: Tentacle
- Elder Brain: Break Concentration, Mind Blast, Psionic Anchor, Psionic Inspiration, Psychic Link, Psychic Pulse, Sever Psychic Link, and Tentacle
- Intellect Devourer: Body Thief and Devour Intellect
- Mind Flayer: Mind Blast
- Ulitharid: Mind Blast

# 0.0.25:
## New Content:
- Elf: Fey Ancestry
- Mark of Shadow Elf: Deductive Intuition
- Chain Lightning Spell
- Dhampir: Vampiric Bite
- Lizardfok: Hungry Jaws
- Giff: Astral Spark
- Gnome Cunning
- Mark of Making Human: Artisan's Intuition
- Wildhunt Shifter: Shift
- Verdan: Telepathic Insight
## New Monster Content:
- Bulette: Deadly Leap
- Chasme: Proboscis
- Clay Golem: Berserk, Haste, and Slam
## Bug Fixes:
- Vampiric Touch

# 0.0.24:
## Bug Fixes:
- Detect Thoughts

# 0.0.23:
## New Content:
- Ring of Spell Storing
- DMG Cleave Mechanic

# 0.0.22:
## New Content:
- The Celestial Warlock: Healing Light and Radiant Soul
- School of Divination Wizard: Expert Divination
- Storm Sorcery Sorcerer: Heart of the Storm
- The Fiend Warlock: Dark One’s Blessing and Dark One’s Own Luck

# 0.0.21:
## New Content:
- Samurai Fighter: Fighting Spirit
- Way of Shadow Monk: Shadow Step
- Monk: Evasion, Patient Defense, Quickened Healing, and Stunning Strike
- Paladin: Divine Smite
- Gloom Stalker Ranger: Dread Ambusher
- Rogue: Evasion
- Divine Soul sorcerer: Favored by the Gods
- Warlock Invocation: One with Shadows
- The Undead Warlock: Form of Dread, Form of Dread: Fear, and Grave Touched
## Bug fixes:
- Spirit Shroud

# 0.0.20:
## New Content:
- Death Domain Cleric: Reaper
- Peace Domain Cleric: Balm of Peace
- Tempest Domain Cleric: Destructive Wrath and Wrath of the Storm
- Monk: Focused Aim and Stillness of Mind
