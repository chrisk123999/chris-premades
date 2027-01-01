/****************************************************************************/
/*                                ALL RULES                                 */
/****************************************************************************/
/* Automations built for both 2014 and 2024 rules.                          */
/*                                                                          */
/* Rule-specific lookups fall back to this file when legacy or modern       */
/* has no match.                                                            */
/****************************************************************************/

/*===============================*/
/*            ACTIONS            */
/*===============================*/
export {checkCover as 'check-cover'} from './all/actions/checkCover.mjs';
export {fall} from './all/actions/fall.mjs';
export {genericActions as 'generic-actions'} from './all/actions/genericActions.mjs';
export {help, helpAlly} from './all/actions/help.mjs';
export {suffocationHoldingBreath} from './all/actions/holdBreath.mjs';
export {jump, longJump} from './all/actions/jump.mjs';
export {knockOut as 'knock-out', knockOut as 'knock-out|action:knock-out', knockOutPrompt as 'knock-out-prompt', knockOutEffect} from './all/actions/knockOut.mjs';
export {mount, mounted, ridden} from './all/actions/mount.mjs';
export {prone} from './all/actions/prone.mjs';
export {readyItem as ready, readySpell as 'ready-spell', readySpellHeld as 'ready-spell-held', readySpellRelease as 'ready-spell-release'} from './all/actions/readySpell.mjs';
export {stabilize, stabilized} from './all/actions/stabilize.mjs';
export {underwater} from './all/actions/underwater.mjs';

/*===============================*/
/*        CLASS FEATURES         */
/*===============================*/

/*********************************/
/*           Artificer           */
/*********************************/
export {flashOfGenius as 'flash-of-genius'} from './all/classFeatures/artificer/flashOfGenius.mjs';
export {spellStoringItem as 'spell-storing-item'} from './all/classFeatures/artificer/spellStoring.mjs';
export {fromPlanCreateArtificerPlan, fromPlanSwapArtificerPlan, infusionPrechecks, swapArtificerPlan, useArtificerPlan} from './all/classFeatures/artificer/useOrSwapPlan.mjs';

/*            Armorer            */
export {arcaneArmor as 'arcane-armor'} from './all/classFeatures/artificer/armorer/arcaneArmor.mjs';
export {armorModel as 'armor-model', perfectedArmor as 'perfected-armor'} from './all/classFeatures/artificer/armorer/armorModel.mjs';

/*         Battle Smith          */
export {steelDefenderDeflectAttack as 'steel-defender-deflect-attack', steelDefenderRepair as 'steel-defender-repair'} from './all/classFeatures/artificer/battleSmith/steelDefender.mjs';

/*********************************/
/*           Barbarian           */
/*********************************/
export {indomitableMight as 'indomitable-might'} from './all/classFeatures/barbarian/indomitableMight.mjs';
export {instinctivePounce as 'instinctive-pounce'} from './all/classFeatures/barbarian/instinctivePounce.mjs';
export {persistentRage as 'persistent-rage'} from './all/classFeatures/barbarian/persistentRage.mjs';
export {rage, raging} from './all/classFeatures/barbarian/rage.mjs';
export {relentlessRage as 'relentless-rage'} from './all/classFeatures/barbarian/relentlessRage.mjs';

/*           Berserker           */
export {mindlessRage as 'mindless-rage'} from './all/classFeatures/barbarian/berserker/mindlessRage.mjs';

/*            Zealot             */
export {divineFury as 'divine-fury', divineFuryDamage} from './all/classFeatures/barbarian/zealot/divineFury.mjs';
export {fanaticalFocus as 'fanatical-focus'} from './all/classFeatures/barbarian/zealot/fanaticalFocus.mjs';

/*********************************/
/*             Bard              */
/*********************************/
export {bardicInspiration as 'bardic-inspiration', bardicInspirationEffect} from './all/classFeatures/bard/bardicInspiration.mjs';

/*            Glamour            */
export {mantleOfInspiration as 'mantle-of-inspiration'} from './all/classFeatures/bard/glamour/mantleOfInspiration.mjs';
export {mantleOfMajesty as 'mantle-of-majesty', mantleOfMajestyCommand} from './all/classFeatures/bard/glamour/mantleOfMajesty.mjs';

/*             Lore              */
export {cuttingWords as 'cutting-words'} from './all/classFeatures/bard/lore/cuttingWords.mjs';

/*             Valor             */
export {battleMagic as 'battle-magic'} from './all/classFeatures/bard/valor/battleMagic.mjs';
export {combatInspiration as 'combat-inspiration', combatInspirationEffect} from './all/classFeatures/bard/valor/combatInspiration.mjs';

/*********************************/
/*            Cleric             */
/*********************************/

/*             Grave             */
export {circleOfMortality as 'circle-of-mortality'} from './all/classFeatures/cleric/grave/circleOfMortality.mjs';
export {keeperOfSouls as 'keeper-of-souls'} from './all/classFeatures/cleric/grave/keeperOfSouls.mjs';
export {sentinelAtDeathsDoor as 'sentinel-at-deaths-door'} from './all/classFeatures/cleric/grave/sentinelAtDeathsDoor.mjs';

/*             Life              */
export {blessedHealer as 'blessed-healer'} from './all/classFeatures/cleric/life/blessedHealer.mjs';
export {preserveLife as 'channel-divinity-preserve-life', preserveLife as 'preserve-life'} from './all/classFeatures/cleric/life/preserveLife.mjs';
export {supremeHealing as 'supreme-healing'} from './all/classFeatures/cleric/life/supremeHealing.mjs';

/*             Light             */
export {coronaOfLight as 'corona-of-light'} from './all/classFeatures/cleric/light/coronaOfLight.mjs';
export {radianceOfTheDawn as 'channel-divinity-radiance-of-the-dawn', radianceOfTheDawn as 'radiance-of-the-dawn'} from './all/classFeatures/cleric/light/radianceOfTheDawn.mjs';
export {wardingFlare as 'warding-flare'} from './all/classFeatures/cleric/light/wardingFlare.mjs';

/*           Trickery            */
export {blessingOfTheTrickster as 'blessing-of-the-trickster'} from './all/classFeatures/cleric/trickery/blessingOfTheTrickster.mjs';
export {invokeDuplicity, invokeDuplicityDistraction, invokeDuplicitySpell} from './all/classFeatures/cleric/trickery/invokeDuplicity.mjs';

/*              War              */
export {warGodsBlessing as 'channel-divinity-guided-strike', warGodsBlessing as 'channel-divinity-war-gods-blessing'} from './all/classFeatures/cleric/war/warGodsBlessing.mjs';
export {warPriest as 'war-priest'} from './all/classFeatures/cleric/war/warPriest.mjs';

/*********************************/
/*             Druid             */
/*********************************/
export {beastSpells as 'beast-spells'} from './all/classFeatures/druid/beastSpells.mjs';
export {wildShape as 'wild-shape', wildShapeChooseForms, wildShapeRevert} from './all/classFeatures/druid/wildShape.mjs';

/*             Moon              */
export {circleForms as 'circle-forms'} from './all/classFeatures/druid/moon/circleForms.mjs';

/*             Stars             */
export {cosmicOmen as 'cosmic-omen', cosmicOmenActive as 'cosmic-omen-active'} from './all/classFeatures/druid/stars/cosmicOmen.mjs';
export {starMap as 'star-map'} from './all/classFeatures/druid/stars/starMap.mjs';
export {starryForm as 'starry-form', starryFormActive as 'starry-form-active'} from './all/classFeatures/druid/stars/starryForm.mjs';

/*********************************/
/*            Fighter            */
/*********************************/
export {indomitable} from './all/classFeatures/fighter/indomitable.mjs';

/*         Battle Master         */
export {ambush as 'ambush'} from './all/classFeatures/fighter/battleMaster/ambush.mjs';
export {baitAndSwitch as 'bait-and-switch'} from './all/classFeatures/fighter/battleMaster/baitAndSwitch.mjs';
export {commandersStrike as 'commanders-strike'} from './all/classFeatures/fighter/battleMaster/commandersStrike.mjs';
export {maneuveringAttack as 'maneuvering-attack'} from './all/classFeatures/fighter/battleMaster/maneuveringAttack.mjs';
export {brace as 'brace', riposte as 'riposte'} from './all/classFeatures/fighter/battleMaster/riposte.mjs';
export {superiorityDice as 'combat-superiority'} from './all/classFeatures/fighter/battleMaster/superiorityDice.mjs';
export {sweepingAttack as 'sweeping-attack'} from './all/classFeatures/fighter/battleMaster/sweepingAttack.mjs';

/*********************************/
/*             Monk              */
/*********************************/
export {stepOfTheWindJump} from './all/classFeatures/monk/flurryOfBlows.mjs';
export {quiveringPalm as 'quivering-palm'} from './all/classFeatures/monk/quiveringPalm.mjs';
export {slowFall as 'slow-fall'} from './all/classFeatures/monk/slowFall.mjs';

/*********************************/
/*            Paladin            */
/*********************************/
export {layOnHands as 'lay-on-hands'} from './all/classFeatures/paladin/layOnHands.mjs';

/*********************************/
/*            Ranger             */
/*********************************/

/*         Fey Wanderer          */
export {beguilingTwist as 'beguiling-twist'} from './all/classFeatures/ranger/feyWanderer/beguilingTwist.mjs';
export {dreadfulStrikes as 'dreadful-strikes'} from './all/classFeatures/ranger/feyWanderer/dreadfulStrikes.mjs';

/*         Gloom Stalker         */
export {umbralSight as 'umbral-sight'} from './all/classFeatures/ranger/gloomStalker/umbralSight.mjs';

/*********************************/
/*             Rogue             */
/*********************************/
export {sneakAttack as 'sneak-attack'} from './all/classFeatures/rogue/sneakAttack.mjs';
export {steadyAim as 'steady-aim'} from './all/classFeatures/rogue/steadyAim.mjs';

/*           Soulknife           */
export {psychicBlades as 'psychic-blades'} from './all/classFeatures/rogue/soulknife/psychicBlades.mjs';

/*********************************/
/*            Warlock            */
/*********************************/

/*     Eldritch Invocations      */
export {oneWithShadows as 'one-with-shadows'} from './all/classFeatures/warlock/invocations/oneWithShadows.mjs';

/*********************************/
/*            Wizard             */
/*********************************/
export {arcaneRecovery as 'arcane-recovery'} from './all/classFeatures/wizard/arcaneRecovery.mjs';
export {signatureSpells as 'signature-spells'} from './all/classFeatures/wizard/signatureSpells.mjs';
export {spellMastery as 'spell-mastery'} from './all/classFeatures/wizard/spellMastery.mjs';

/*          Abjuration           */
export {arcaneWard as 'arcane-ward', arcaneWardAddHP} from './all/classFeatures/wizard/abjuration/arcaneWard.mjs';
export {projectedWard as 'projected-ward'} from './all/classFeatures/wizard/abjuration/projectedWard.mjs';

/*          Divination           */
export {expertDivination as 'expert-divination'} from './all/classFeatures/wizard/divination/expertDivination.mjs';
export {portent, usePortent} from './all/classFeatures/wizard/divination/portent.mjs';

/*          Enchantment          */
export {hypnoticGazeEndDistance, hypnoticGazeSourceEffect} from './all/classFeatures/wizard/enchantment/hypnoticGaze.mjs';

/*===============================*/
/*           EQUIPMENT           */
/*===============================*/
export {arcaneGrimoire as 'arcane-grimoire-1', arcaneGrimoire as 'arcane-grimoire-2', arcaneGrimoire as 'arcane-grimoire-3'} from './all/equipment/arcaneGrimoire.mjs';
export {blackrazor as 'blackrazor', blackrazorDevoured as 'blackrazor-devoured'} from './all/equipment/blackrazor.mjs';
export {capOfWaterBreathing as 'cap-of-water-breathing'} from './all/equipment/capOfWaterBreathing.mjs';
export {charlatansDie as 'charlatans-die'} from './all/equipment/charlatansDie.mjs';
export {climbersKit as 'climbers-kit', climbersKitAnchored as 'climbers-kit-anchored'} from './all/equipment/climbersKit.mjs';
export {
    dancingSword as 'dancing-greatsword',
    dancingSword as 'dancing-longsword',
    dancingSword as 'dancing-rapier',
    dancingSword as 'dancing-scimitar',
    dancingSword as 'dancing-shortsword',
    dancingSword as 'dancing-sword'
} from './all/equipment/dancingSword.mjs';
export {gauntletsOfEldritchFerocity as 'gauntlets-of-eldritch-ferocity'} from './all/equipment/gauntletsOfEldritchFerocity.mjs';
export {grinningSinner as 'grinning-sinner'} from './all/equipment/grinningSinner.mjs';
export {javelinOfLightning as 'javelin-of-lightning'} from './all/equipment/javelinOfLightning.mjs';
export {lanternOfRevealing as 'lantern-of-revealing'} from './all/equipment/lanternOfRevealing.mjs';
export {lightSourceBullseye as 'bullseye-lantern', lightSourceSelf as 'candle', lightSource as 'hooded-lantern', lightSource as 'lamp', lightSourceBullseye as 'lantern-bullseye', lightSource as 'lantern-hooded', lightSourceEffect as 'light-source-effect', lightSourceSelf as torch} from './all/equipment/lightSource.mjs';
export {mastersAmulet as 'masters-amulet'} from './all/equipment/mastersAmulet.mjs';
export {meatHookshot as 'meat-hookshot'} from './all/equipment/meatHookshot.mjs';
export {mindSharpener as 'mind-sharpener'} from './all/equipment/mindSharpener.mjs';
export {mysteryKey as 'mystery-key'} from './all/equipment/mysteryKey.mjs';
export {oilOfSharpness as 'oil-of-sharpness'} from './all/equipment/oilOfSharpness.mjs';
export {potionOfFireBreath as 'potion-of-fire-breath', potionOfFireBreathAttack as 'potion-of-fire-breath-attack'} from './all/equipment/potionOfFireBreath.mjs';
export {potionOfDiminution as 'potion-of-diminution', potionOfGrowth as 'potion-of-growth'} from './all/equipment/potionOfGrowth.mjs';
export {potionOfPoison as 'potion-of-poison', potionOfPoisonEffect as 'potion-of-poison-effect'} from './all/equipment/potionOfPoison.mjs';
export {potionOfVitality as 'potion-of-vitality', potionOfVitalityEffect as 'potion-of-vitality-effect'} from './all/equipment/potionOfVitality.mjs';
export {repulsionShield as 'repulsion-shield'} from './all/equipment/repulsionShield.mjs';
export {ringOfSpellStoring as 'ring-of-spell-storing'} from './all/equipment/ringOfSpellStoring.mjs';
export {robeOfUsefulItemsSetup as 'robe-of-useful-items-setup'} from './all/equipment/robeOfUsefulItems.mjs';
export {silverEagleMusket as 'silver-eagle-musket'} from './all/equipment/silverEagleMusket.mjs';
export {thunderbuss as 'thunderbuss'} from './all/equipment/thunderbuss.mjs';
export {wingsOfFlying as 'wings-of-flying', wingsOfFlyingRecharge as 'wings-of-flying-recharge'} from './all/equipment/wingsOfFlying.mjs';

/*===============================*/
/*             FEATS             */
/*===============================*/
export {crusher} from './all/feats/crusher.mjs';
export {heavyArmorMaster as 'heavy-armor-master'} from './all/feats/heavyArmorMaster.mjs';
export {piercer} from './all/feats/piercer.mjs';
export {preciseStrike as 'precise-strike'} from './all/feats/preciseStrike.mjs';
export {savageAttacker as 'savage-attacker'} from './all/feats/savageAttacker.mjs';
export {tavernBrawler as 'tavern-brawler'} from './all/feats/tavernBrawler.mjs';

/*===============================*/
/*        FIGHTING STYLES        */
/*===============================*/
export {dueling, dueling as 'fighting-style-dueling'} from './all/fightingStyles/dueling.mjs';
export {greatWeaponFighting as 'fighting-style-great-weapon-fighting', greatWeaponFighting as 'great-weapon-fighting'} from './all/fightingStyles/greatWeaponFighting.mjs';
export {interception as 'fighting-style-interception', interception} from './all/fightingStyles/interception.mjs';
export {protection} from './all/fightingStyles/protection.mjs';
export {unarmedFighting} from './all/fightingStyles/unarmedFighting.mjs';

/*===============================*/
/*       SPECIES FEATURES        */
/*===============================*/

/*           Plasmoid            */
export {amorphous} from './all/speciesFeatures/plasmoid/amorphous.mjs';

/*            Dhampir            */
export {vampiricBite as 'vampiric-bite', vampiricBite as 'vampiric-bite|race:dhampir'} from './all/speciesFeatures/dhampir/vampiricBite.mjs';

/*            Shifter            */
export {shiftingRevert as 'shifting-revert'} from './all/speciesFeatures/shifter/shifting.mjs';

/*===============================*/
/*            SPELLS             */
/*===============================*/
export {acidArrow as 'acid-arrow'} from './all/spells/acidArrow.mjs';
export {animateDead as 'animate-dead', animateDeadEffectDeleted as 'animate-dead-effect-deleted', animateDeadPlace as 'animate-dead-place', animateDeadReassert as 'animate-dead-reassert', animateDeadRecall as 'animate-dead-recall', animateDeadSummon as 'animate-dead-summon'} from './all/spells/animateDead.mjs';
export {armsOfHadar as 'arms-of-hadar'} from './all/spells/armsOfHadar.mjs';
export {banishment} from './all/spells/banishment.mjs';
export {beaconOfHope as 'beacon-of-hope'} from './all/spells/beaconOfHope.mjs';
export {bestowCurse as 'bestow-curse', bestowCurseAttack as 'bestow-curse-attack'} from './all/spells/bestowCurse.mjs';
export {blight} from './all/spells/blight.mjs';
export {blink, blinkAway} from './all/spells/blink.mjs';
export {callLightning as 'call-lightning'} from './all/spells/callLightning.mjs';
export {chainLightning as 'chain-lightning'} from './all/spells/chainLightning.mjs';
export {charmPerson as 'charm-person'} from './all/spells/charmPerson.mjs';
export {cloudkill} from './all/spells/cloudkill.mjs';
export {compelledDuel as 'compelled-duel', compelledDuelSource as 'compelled-duel-source', compelledDuelTarget as 'compelled-duel-target'} from './all/spells/compelledDuel.mjs';
export {darkness as 'darkness'} from './all/spells/darkness.mjs';
export {deathWard as 'death-ward'} from './all/spells/deathWard.mjs';
export {disintegrate} from './all/spells/disintegrate.mjs';
export {dragonsBreath as 'dragons-breath'} from './all/spells/dragonsBreath.mjs';
export {enlargeReduce as 'enlarge-reduce', enlargeReduceEffect as 'enlarge-reduce-effect'} from './all/spells/enlargeReduce.mjs';
export {findFamiliar as 'find-familiar', findFamiliarPocket as 'find-familiar-pocket', wildCompanion as 'wild-companion'} from './all/spells/findFamiliar.mjs';
export {fireShield as 'fire-shield'} from './all/spells/fireShield.mjs';
export {fireStorm as 'fire-storm'} from './all/spells/fireStorm.mjs';
export {fogCloud as 'fog-cloud'} from './all/spells/fogCloud.mjs';
export {globeOfInvulnerability as 'globe-of-invulnerability'} from './all/spells/globeOfInvulnerability.mjs';
export {guardianOfFaith as 'guardian-of-faith'} from './all/spells/guardianOfFaith.mjs';
export {gustOfWind as 'gust-of-wind'} from './all/spells/gustOfWind.mjs';
export {hailOfThorns as 'hail-of-thorns'} from './all/spells/hailOfThorns.mjs';
export {hasteEffect as 'haste-effect', hasteLethargy as 'haste-lethargy'} from './all/spells/haste.mjs';
export {heatMetal as 'heat-metal'} from './all/spells/heatMetal.mjs';
export {heroism, heroismEffect as 'heroism-effect'} from './all/spells/heroism.mjs';
export {hex, hexAttack as 'hex-attack'} from './all/spells/hex.mjs';
export {iceKnife as 'ice-knife'} from './all/spells/iceKnife.mjs';
export {iceStorm as 'ice-storm'} from './all/spells/iceStorm.mjs';
export {lightningArrow as 'lightning-arrow'} from './all/spells/lightningArrow.mjs';
export {mirrorImage as 'mirror-image'} from './all/spells/mirrorImage.mjs';
export {moonbeam as 'moonbeam', moonbeamShapechanger as 'moonbeam-shapechanger'} from './all/spells/moonbeam.mjs';
export {prismaticWall as 'prismatic-wall'} from './all/spells/prismaticWall.mjs';
export {protectionFromEvilAndGood as 'protection-from-evil-and-good'} from './all/spells/protectionFromEvilAndGood.mjs';
export {sanctuary} from './all/spells/sanctuary.mjs';
export {sleetStorm as 'sleet-storm'} from './all/spells/sleetStorm.mjs';
export {spiritualWeapon as 'spiritual-weapon'} from './all/spells/spiritualWeapon.mjs';
export {summonCelestialMace as 'summon-celestial-mace'} from './all/spells/summonCelestial.mjs';
export {summonDraconicSpirit as 'summon-draconic-spirit'} from './all/spells/summonDraconicSpirit.mjs';
export {summonFeyFeyStep as 'fey-step|spell:summon-fey', summonFey as 'summon-fey'} from './all/spells/summonFey.mjs';
export {summonFiend as 'summon-fiend'} from './all/spells/summonFiend.mjs';
export {summonUndeadRottingClaw as 'summon-undead-rotting-claw'} from './all/spells/summonUndead.mjs';
export {tollTheDead as 'toll-the-dead'} from './all/spells/tollTheDead.mjs';
export {wallOfDeath as 'wall-of-death'} from './all/spells/wallOfDeath.mjs';
export {wallOfFire as 'wall-of-fire'} from './all/spells/wallOfFire.mjs';
export {wallOfForce as 'wall-of-force'} from './all/spells/wallOfForce.mjs';
export {wallOfGloom as 'wall-of-gloom'} from './all/spells/wallOfGloom.mjs';
export {wallOfIce as 'wall-of-ice'} from './all/spells/wallOfIce.mjs';
export {wallOfLight as 'wall-of-light'} from './all/spells/wallOfLight.mjs';
export {wallOfSand as 'wall-of-sand'} from './all/spells/wallOfSand.mjs';
export {wallOfSnow as 'wall-of-snow'} from './all/spells/wallOfSnow.mjs';
export {wallOfStone as 'wall-of-stone'} from './all/spells/wallOfStone.mjs';
export {wallOfThorns as 'wall-of-thorns'} from './all/spells/wallOfThorns.mjs';
export {wallOfWater as 'wall-of-water'} from './all/spells/wallOfWater.mjs';
export {wardingBond as 'warding-bond', wardingBondSource as 'warding-bond-source', wardingBondTarget as 'warding-bond-target'} from './all/spells/wardingBond.mjs';
export {windWall as 'wind-wall'} from './all/spells/windWall.mjs';

/*===============================*/
/*         INTEGRATIONS          */
/*===============================*/
export {spotlightOmnisearchSummon as 'spotlight-omnisearch-summon'} from '../integrations/spotlightOmnisearch.mjs';
