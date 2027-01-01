/****************************************************************************/
/*                                2024 RULES                                */
/****************************************************************************/
/* Automations for 2024 rules only. Folder: macros/modern.                  */
/*                                                                          */
/* Lookups for 2024 items check this file first, then all.mjs.              */
/****************************************************************************/

/*===============================*/
/*            ACTIONS            */
/*===============================*/
export {genericActionsModern as 'generic-actions'} from './all/actions/genericActions.mjs';
export {holdBreathModern as 'hold-breath', suffocationOutOfAir} from './all/actions/holdBreath.mjs';
export {underwaterModern as underwater} from './all/actions/underwater.mjs';
export {attack} from './modern/actions/attack.mjs';
export {circleCast, circleCastComplete, circleCastEffect, circleCastJoin, circleCastRegion, circleCastSafeguard} from './modern/actions/circleCast.mjs';
export {influence} from './modern/actions/influence.mjs';
export {magic} from './modern/actions/magic.mjs';

/*===============================*/
/*        CLASS FEATURES         */
/*===============================*/

/*********************************/
/*           Artificer           */
/*********************************/
export {magicItemTinker as 'magic-item-tinker', magicItemTinkerCharge, magicItemTinkerDrain, magicItemTinkerTransmute} from './modern/classFeatures/artificer/magicItemTinker.mjs';
export {replicateMagicItem as 'replicate-magic-item'} from './modern/classFeatures/artificer/replicateMagicItem.mjs';
export {soulOfArtifice as 'soul-of-artifice'} from './modern/classFeatures/artificer/soulOfArtifice.mjs';
export {tinkersMagic as 'tinkers-magic'} from './modern/classFeatures/artificer/tinkersMagic.mjs';

/*         Cartographer          */
export {adventurersAtlas as 'adventurers-atlas'} from './modern/classFeatures/artificer/cartographer/adventurersAtlas.mjs';
export {guidedPrecision as 'guided-precision'} from './modern/classFeatures/artificer/cartographer/guidedPrecision.mjs';
export {ingeniousMovement as 'ingenious-movement'} from './modern/classFeatures/artificer/cartographer/ingeniousMovement.mjs';
export {mappingMagic as 'mapping-magic'} from './modern/classFeatures/artificer/cartographer/mappingMagic.mjs';
export {superiorAtlas as 'superior-atlas', superiorAtlasSafeHaven} from './modern/classFeatures/artificer/cartographer/superiorAtlas.mjs';

/*          Forge Adept          */
export {ghaalShaarat as 'ghaal-shaarat', perfectWeapon as 'perfect-weapon', runesOfWar as 'runes-of-war'} from './modern/classFeatures/artificer/forgeAdept/forgeAdept.mjs';

/*********************************/
/*           Barbarian           */
/*********************************/
export {brutalStrike as 'brutal-strike', forcefulBlow} from './modern/classFeatures/barbarian/brutalStrike.mjs';
export {indomitableMight as 'indomitable-might'} from './modern/classFeatures/barbarian/imdomitableMight.mjs';
export {improvedBrutalStrike as 'improved-brutal-strike', sunderingBlow} from './modern/classFeatures/barbarian/improvedBrutalStrike.mjs';
export {persistentRage as 'persistent-rage'} from './modern/classFeatures/barbarian/persistentRage.mjs';
export {primalKnowldege as 'primal-knowledge', primalKnowledgeEffect} from './modern/classFeatures/barbarian/primalKnowledge.mjs';
export {extendRage, keepRage} from './modern/classFeatures/barbarian/rage.mjs';

/*           Berserker           */
export {frenzy, frenzyDamage} from './modern/classFeatures/barbarian/berserker/frenzy.mjs';

/*         Muscle Wizard         */
export {cantrips, cantripsShockingGrasp, cantripsTrueStrike} from './modern/classFeatures/barbarian/muscleWizard/cantrips.mjs';
export {iCastFist as 'i-cast-fist'} from './modern/classFeatures/barbarian/muscleWizard/iCastFist.mjs';
export {spells, spellsBurningHands, spellsMagicMissile, spellsShield, spellsShieldDamaged} from './modern/classFeatures/barbarian/muscleWizard/spells.mjs';

/*          Wild Heart           */
export {aspectOfTheWilds as 'aspect-of-the-wilds'} from './modern/classFeatures/barbarian/wildHeart/aspectOfTheWilds.mjs';
export {lionAttack, powerOfTheWilds as 'power-of-the-wilds'} from './modern/classFeatures/barbarian/wildHeart/powerOfTheWilds.mjs';
export {rageOfTheWilds as 'rage-of-the-wilds', rageOfTheWildsPreCheck, rageOfTheWildsUnfavorite} from './modern/classFeatures/barbarian/wildHeart/rageOfTheWilds.mjs';

/*          World Tree           */
export {batteringRoots as 'battering-roots'} from './modern/classFeatures/barbarian/worldTree/batteringRoots.mjs';
export {branchesOfTheTree as 'branches-of-the-tree'} from './modern/classFeatures/barbarian/worldTree/branchesOfTheTree.mjs';
export {travelAlongTheTree as 'travel-along-the-tree', travelAlongTheTreePreChecks} from './modern/classFeatures/barbarian/worldTree/travelAlongTheTree.mjs';
export {lifeGivingForce, vitalityOfTheTree as 'vitality-of-the-tree'} from './modern/classFeatures/barbarian/worldTree/vitalityOfTheTree.mjs';

/*            Zealot             */
export {rageOfTheGods as 'rage-of-the-gods', rageOfTheGodsRevivification} from './modern/classFeatures/barbarian/zealot/rageOfTheGods.mjs';
export {warriorOfTheGods as 'warrior-of-the-gods'} from './modern/classFeatures/barbarian/zealot/warriorOfTheGods.mjs';

/*********************************/
/*             Bard              */
/*********************************/
export {countercharm} from './modern/classFeatures/bard/countercharm.mjs';
export {fontOfInspiration as 'font-of-inspiration'} from './modern/classFeatures/bard/fontOfInspiration.mjs';

/*             Dance             */
export {dazzlingFootwork as 'dazzling-footwork'} from './modern/classFeatures/bard/dance/dazzlingFootwork.mjs';
export {inspiringMovement as 'inspiring-movement'} from './modern/classFeatures/bard/dance/inspiringMovement.mjs';
export {leadingEvasion as 'leading-evasion'} from './modern/classFeatures/bard/dance/leadingEvasion.mjs';
export {tandemFootwork as 'tandem-footwork'} from './modern/classFeatures/bard/dance/tandemFootwork.mjs';

/*            Glamour            */
export {beguilingMagic as 'beguiling-magic'} from './modern/classFeatures/bard/glamour/beguilingMagic.mjs';
export {unbreakableMajesty as 'unbreakable-majesty'} from './modern/classFeatures/bard/glamour/unbreakableMajesty.mjs';

/*            Spirits            */
export {channeler} from './modern/classFeatures/bard/spirits/channeler.mjs';
export {empoweredChanneling as 'empowered-channeling'} from './modern/classFeatures/bard/spirits/empoweredChanneling.mjs';
export {mysticalConnection as 'mystical-connection', spiritsFromBeyond as 'spirits-from-beyond', spiritsFromBeyondControlled as 'spirits-from-beyond-controlled', spiritsFromBeyondShade as 'spirits-from-beyond-shade', spiritsFromBeyondUnleash as 'spirits-from-beyond-unleash'} from './modern/classFeatures/bard/spirits/spiritsFromBeyond.mjs';

/*********************************/
/*            Cleric             */
/*********************************/
export {channelDivinity as 'channel-divinity|class:cleric', divineSparkDamage, turnUndead} from './modern/classFeatures/cleric/channelDivinity.mjs';
export {divineIntervention as 'divine-intervention'} from './modern/classFeatures/cleric/divineIntervention.mjs';
export {divineOrder as 'divine-order', primalOrder as 'primal-order'} from './modern/classFeatures/cleric/divineOrder.mjs';
export {divineStrike as 'divine-strike'} from './modern/classFeatures/cleric/divineStrike.mjs';
export {greaterDivineIntervention as 'greater-divine-intervention', greaterDivineInterventionRest as 'greater-divine-intervention-rest'} from './modern/classFeatures/cleric/greaterDivineIntervention.mjs';
export {improvedPotentSpellcasting as 'improved-blessed-strikes'} from './modern/classFeatures/cleric/improvedPotentSpellcasting.mjs';

/*            Arcana             */
export {dispellingRecovery as 'dispelling-recovery'} from './modern/classFeatures/cleric/arcana/dispellingRecovery.mjs';
export {modifyMagicFortify, modifyMagicTenacious} from './modern/classFeatures/cleric/arcana/modifyMagic.mjs';

/*             Grave             */
export {circleOfMortality as 'circle-of-mortality'} from './modern/classFeatures/cleric/grave/circleOfMortality.mjs';
export {divineReaper as 'divine-reaper'} from './modern/classFeatures/cleric/grave/divineReaper.mjs';
export {pathToTheGrave as 'path-to-the-grave'} from './modern/classFeatures/cleric/grave/pathToTheGrave.mjs';

/*             Light             */
export {improvedWardingFlare as 'improved-warding-flare'} from './modern/classFeatures/cleric/light/improvedWardingFlare.mjs';

/*           Trickery            */
export {improvedDuplicity as 'improved-duplicity'} from './modern/classFeatures/cleric/trickery/improvedDuplicity.mjs';
export {trickstersTransposition as 'tricksters-transposition'} from './modern/classFeatures/cleric/trickery/trickstersTransposition.mjs';

/*              War              */
export {warGodsBlessing as 'war-gods-blessing'} from './modern/classFeatures/cleric/war/warGodsBlessing.mjs';

/*********************************/
/*             Druid             */
/*********************************/
export {archdruid} from './modern/classFeatures/druid/archdruid.mjs';
export {primalStrike as 'primal-strike'} from './modern/classFeatures/druid/primalStrike.mjs';
export {wildResurgence as 'wild-resurgence'} from './modern/classFeatures/druid/wildResurgence.mjs';
export {wildShape as 'wild-shape'} from './modern/classFeatures/druid/wildShape.mjs';

/*             Land              */
export {circleOfTheLandSpells as 'circle-of-the-land-spells'} from './modern/classFeatures/druid/land/circleOfTheLandSpells.mjs';
export {landsAid as 'lands-aid'} from './modern/classFeatures/druid/land/landsAid.mjs';
export {naturalRecovery as 'natural-recovery'} from './modern/classFeatures/druid/land/naturalRecovery.mjs';
export {naturesSanctuary as 'natures-sanctuary'} from './modern/classFeatures/druid/land/naturesSanctuary.mjs';
export {naturesWard as 'natures-ward'} from './modern/classFeatures/druid/land/naturesWard.mjs';

/*             Moon              */
export {improvedCircleForms as 'improved-circle-forms'} from './modern/classFeatures/druid/moon/improvedCircleForms.mjs';
export {lunarForm as 'lunar-form'} from './modern/classFeatures/druid/moon/lunarForm.mjs';

/*              Sea              */
export {wrathOfTheSea as 'wrath-of-the-sea'} from './modern/classFeatures/druid/sea/wrathOfTheSea.mjs';

/*            Wicker             */
export {bewitchedEffigy as 'bewitched-effigy', bewitchedEffigySacrifice as 'bewitched-effigy-sacrifice'} from './modern/classFeatures/druid/wicker/bewitchedEffigy.mjs';
export {soulboundPoppet as 'soulbound-poppet', soulboundPoppetDoll as 'soulbound-poppet-doll'} from './modern/classFeatures/druid/wicker/soulboundPoppet.mjs';
export {wickerRising as 'wicker-rising'} from './modern/classFeatures/druid/wicker/wickerRising.mjs';
export {wickerToken as 'wicker-token'} from './modern/classFeatures/druid/wicker/wickerToken.mjs';
export {wickerZenith as 'wicker-zenith'} from './modern/classFeatures/druid/wicker/wickerZenith.mjs';

/*********************************/
/*            Fighter            */
/*********************************/
export {studiedAttacks as 'studied-attacks'} from './modern/classFeatures/fighter/studiedAttacks.mjs';
export {tacticalShift as 'tactical-shift'} from './modern/classFeatures/fighter/tacticalShift.mjs';

/*           Banneret            */
export {rallyingSurge as 'rallying-surge'} from './modern/classFeatures/fighter/banneret/rallyingSurge.mjs';

/*         Battle Master         */
export {demoralizingShout as 'maneuvers-demoralizing-shout'} from './modern/classFeatures/fighter/battleMaster/demoralizingShout.mjs';
export {knowYourEnemy as 'know-your-enemy'} from './modern/classFeatures/fighter/battleMaster/knowYourEnemy.mjs';
export {relentless} from './modern/classFeatures/fighter/battleMaster/relentless.mjs';
export {wardingManeuver as 'maneuvers-warding-maneuver'} from './modern/classFeatures/fighter/battleMaster/wardingManeuver.mjs';

/*           Champion            */
export {survivor} from './modern/classFeatures/fighter/champion/survivor.mjs';

/*********************************/
/*             Monk              */
/*********************************/
export {deflectAttacks as 'deflect-attacks'} from './modern/classFeatures/monk/deflectAttacks.mjs';
export {empoweredStrikes as 'empowered-strikes'} from './modern/classFeatures/monk/empoweredStrikes.mjs';
export {heightenedFocus as 'heightened-focus'} from './modern/classFeatures/monk/heightenedFocus.mjs';
export {stunningStrike as 'stunning-strike'} from './modern/classFeatures/monk/stunningStrike.mjs';
export {cloakOfShadows2024 as 'cloak-of-shadows', cloakOfShadowsEffect2024 as 'cloak-of-shadows-effect', shadowStep2024 as 'shadow-step'} from './legacy/classFeatures/monk/wayOfShadow/shadowLight.mjs';

/*    Warrior of the Elements    */
export {elementalAttunement as 'elemental-attunement', elementalAttunementActive} from './modern/classFeatures/monk/warriorOfTheElements/elementalAttunement.mjs';
export {elementalEpitome as 'elemental-epitome', elementalEpitomeStride} from './modern/classFeatures/monk/warriorOfTheElements/elementalEpitome.mjs';

/*     Warrior of the Street     */
export {combo, comboEffect} from './modern/classFeatures/monk/warriorOfTheStreet/combo.mjs';

/*********************************/
/*            Paladin            */
/*********************************/

/*           Devotion            */
export {sacredWeapon as 'sacred-weapon'} from './modern/classFeatures/paladin/devotion/sacredWeapon.mjs';

/*             Glory             */
export {inspiringSmite as 'inspiring-smite'} from './legacy/classFeatures/paladin/oathOfGlory/inspiringSmite.mjs';

/*         Noble Genies          */
export {auraOfElementalShielding as 'aura-of-elemental-shielding'} from './modern/classFeatures/paladin/nobleGenies/auraOfElementalShielding.mjs';
export {elementalRebuke as 'elemental-rebuke'} from './modern/classFeatures/paladin/nobleGenies/elementalRebuke.mjs';
export {elementalStrike as 'elemental-strike'} from './modern/classFeatures/paladin/nobleGenies/elementalStrike.mjs';
export {nobleScion as 'noble-scion'} from './modern/classFeatures/paladin/nobleGenies/nobleScion.mjs';

/*********************************/
/*           Pugilist            */
/*********************************/
export {bloodiedButUnbowed as 'bloodied-but-unbowed'} from './modern/classFeatures/pugilist/bloodiedButUnbowed.mjs';
export {braceUp as 'brace-up'} from './modern/classFeatures/pugilist/braceUp.mjs';
export {digDeepEffect, pugilistExhaustionRestore} from './modern/classFeatures/pugilist/digDeep.mjs';
export {fisticuffs} from './modern/classFeatures/pugilist/fisticuffs.mjs';
export {moxieFueledFists as 'moxie-fueled-fists'} from './modern/classFeatures/pugilist/moxieFueledFists.mjs';
export {peakPhysicalCondition as 'peak-physical-condition'} from './modern/classFeatures/pugilist/peakPhysicalCondition.mjs';
export {pugnacious, shakeItOff as 'shake-it-off'} from './modern/classFeatures/pugilist/shakeItOff.mjs';

/*        Squared Circle         */
export {cleanFinish as 'clean-finish'} from './modern/classFeatures/pugilist/squaredCircle/cleanFinish.mjs';
export {groundwork} from './modern/classFeatures/pugilist/squaredCircle/groundwork.mjs';
export {meatShield as 'meat-shield'} from './modern/classFeatures/pugilist/squaredCircle/meatShield.mjs';

/*********************************/
/*            Ranger             */
/*********************************/
export {favoredEnemy as 'favored-enemy'} from './modern/classFeatures/ranger/favoredEnemy.mjs';
export {foeSlayer as 'foe-slayer'} from './modern/classFeatures/ranger/foeSlayer.mjs';
export {preciseHunter as 'precise-hunter'} from './modern/classFeatures/ranger/preciseHunter.mjs';
export {relentlessHunter as 'relentless-hunter'} from './modern/classFeatures/ranger/relentlessHunter.mjs';
export {tireless} from './modern/classFeatures/ranger/tireless.mjs';

/*         Beast Master          */
export {exceptionalTraining as 'exceptional-training'} from './modern/classFeatures/ranger/beastMaster/exceptionalTraining.mjs';
export {bestialFury as 'bestial-fury', primalCompanion as 'primal-companion'} from './modern/classFeatures/ranger/beastMaster/primalCompanion.mjs';
export {shareSpells as 'share-spells'} from './modern/classFeatures/ranger/beastMaster/shareSpells.mjs';

/*         Fey Wanderer          */
export {mistyWanderer as 'misty-wanderer'} from './modern/classFeatures/ranger/feyWanderer/mistyWanderer.mjs';

/*         Gloom Stalker         */
export {dreadAmbusher as 'dread-ambusher'} from './modern/classFeatures/ranger/gloomStalker/dreadAmbusher.mjs';
export {shadowyDodge as 'shadowy-dodge'} from './modern/classFeatures/ranger/gloomStalker/shadowyDodge.mjs';
export {stalkersFlurry as 'stalkers-flurry'} from './modern/classFeatures/ranger/gloomStalker/stalkersFlurry.mjs';

/*********************************/
/*             Rogue             */
/*********************************/
export {improvedCunningStrike as 'improved-cunning-strike'} from './modern/classFeatures/rogue/improvedCunningStrike.mjs';
export {strokeOfLuck as 'stroke-of-luck'} from './modern/classFeatures/rogue/strokeOfLuck.mjs';

/*       Arcane Trickster        */
export {magicalAmbush as 'magical-ambush'} from './modern/classFeatures/rogue/arcaneTrickster/magicalAmbush.mjs';
export {spellThief as 'spell-thief'} from './modern/classFeatures/rogue/arcaneTrickster/spellThief.mjs';
export {versatileTrickster as 'versatile-trickster'} from './modern/classFeatures/rogue/arcaneTrickster/versatileTrickster.mjs';

/*           Assassin            */
export {assassinate} from './modern/classFeatures/rogue/assassin/assassinate.mjs';
export {deathStrike as 'death-strike'} from './modern/classFeatures/rogue/assassin/deathStrike.mjs';
export {envenomWeapons as 'envenom-weapons'} from './modern/classFeatures/rogue/assassin/envenomWeapons.mjs';

/*        Sanguine Thief         */
export {stealBlood as 'steal-blood'} from './modern/classFeatures/rogue/sanguineThief/stealBlood.mjs';
export {stolenPower as 'stolen-power'} from './modern/classFeatures/rogue/sanguineThief/stolenPower.mjs';

/*           Soulknife           */
export {psionicPower as 'psionic-power', psionicPower as 'psionic-power|subclass:soulknife'} from './modern/classFeatures/rogue/soulknife/psionicPower.mjs';

/*             Thief             */
export {supremeSneak as 'supreme-sneak'} from './modern/classFeatures/rogue/thief/supremeSneak.mjs';

/*********************************/
/*            Warlock            */
/*********************************/

/*            Archfey            */
export {stepsOfTheFey as 'steps-of-the-fey'} from './modern/classFeatures/warlock/archfey/stepsOfTheFey.mjs';

/*     Eldritch Invocations      */
export {agonizingBlast as 'agonizing-blast'} from './modern/classFeatures/warlock/invocations/agonizingBlast.mjs';
export {pactOfTheBlade as 'pact-of-the-blade', pactOfTheBladeAttack as 'pact-of-the-blade-attack'} from './modern/classFeatures/warlock/invocations/pactOfTheBlade.mjs';
export {pactOfTheChain as 'pact-of-the-chain'} from './modern/classFeatures/warlock/invocations/pactOfTheChain.mjs';

/*            Feline             */
export {felineForm as 'feline-form', felineFormActive as 'feline-form-active', felineFormRevert as 'feline-form-revert'} from './modern/classFeatures/warlock/feline/felineForm.mjs';

/*         Great Old One         */
export {awakenedMind as 'awakened-mind'} from './modern/classFeatures/warlock/greatOldOne/awakenedMind.mjs';
export {createThrall as 'create-thrall', thrallBonus as 'thrall-bonus'} from './modern/classFeatures/warlock/greatOldOne/createThrall.mjs';
export {psychicSpells as 'psychic-spells'} from './modern/classFeatures/warlock/greatOldOne/psychicSpells.mjs';
export {thoughtShield as 'thought-shield'} from './modern/classFeatures/warlock/greatOldOne/thoughtShield.mjs';

/*********************************/
/*            Wizard             */
/*********************************/
export {memorizeSpell as 'memorize-spell'} from './modern/classFeatures/wizard/memorizeSpell.mjs';

/*           Abjurer             */
export {arcaneWardSpendSlot} from './modern/classFeatures/wizard/abjurer/arcaneWard.mjs';
export {spellBreaker as 'spell-breaker'} from './modern/classFeatures/wizard/abjurer/spellBreaker.mjs';

/*           Conjurer            */
export {distantTransposition as 'distant-transposition'} from './modern/classFeatures/wizard/conjurer/distantTransposition.mjs';
export {splinteredSummons as 'splintered-summons'} from './modern/classFeatures/wizard/conjurer/splinteredSummons.mjs';

/*         Sangromancer          */
export {fullBlooded as 'full-blooded'} from './modern/classFeatures/wizard/sangromancer/fullBlooded.mjs';

/*===============================*/
/*           EQUIPMENT           */
/*===============================*/

export {deckOfIllusions2024 as 'deck-of-illusions'} from './all/equipment/deckOfIllusions.mjs';
export {ballBearings as 'ball-bearings', caltrops} from './modern/equipment/caltrops.mjs';
export {forceGauntlet as 'force-gauntlet'} from './modern/equipment/forceGauntlet.mjs';
export {manacles} from './modern/equipment/manacles.mjs';
export {manifoldTool as 'manifold-tool'} from './modern/equipment/manifoldTool.mjs';
export {oil, oilCovered as 'oil-covered'} from './modern/equipment/oil.mjs';
export {orbOfDamara as 'orb-of-damara', orbOfDamaraImmunity as 'orb-of-damara-immunity'} from './modern/equipment/orbOfDamara.mjs';
export {repeatingShot as 'repeating-shot-shortbow'} from './modern/equipment/repeatingShot.mjs';
export {wrapsOfUnarmedPower as 'wraps-of-unarmed-power-1', wrapsOfUnarmedPower as 'wraps-of-unarmed-power-2', wrapsOfUnarmedPower as 'wraps-of-unarmed-power-3'} from './modern/equipment/wrapsOfUnarmedPower.mjs';

/*===============================*/
/*             FEATS             */
/*===============================*/
export {alert} from './modern/feats/alert.mjs';
export {charger} from './modern/feats/charger.mjs';
export {charmTwister as 'charm-twister', oldBlessing, twistedHexCharm as 'twisted-hex-charm'} from './modern/feats/charmTwister.mjs';
export {fateGambler as 'fate-gambler'} from './modern/feats/fateGambler.mjs';
export {healer} from './modern/feats/healer.mjs';
export {iFoughtILived as 'i-fought-i-lived'} from './modern/feats/iFoughtILived.mjs';
export {iHidFromTheTerror as 'i-hid-from-the-terror'} from './modern/feats/iHidFromTheTerror.mjs';
export {inspiringLeader as 'inspiring-leader'} from './modern/feats/inspiringLeader.mjs';
export {iOpenedTheGate as 'i-opened-the-gate'} from './modern/feats/iOpenedTheGate.mjs';
export {lucky} from './modern/feats/lucky.mjs';
export {protectionMoved} from './modern/feats/protection.mjs';
export {sangromanticInitiate as 'sangromantic-initiate'} from './modern/feats/sangromanticInitiate.mjs';
export {tirelessReveler as 'tireless-reveler'} from './modern/feats/tirelessReveler.mjs';
export {vampiresPlaything as 'vampires-plaything'} from './modern/feats/vampiresPlaything.mjs';
export {zhentarimRuffian as 'zhentarim-ruffian'} from './modern/feats/zhentarimRuffian.mjs';

/*===============================*/
/*         MISCELLANEOUS         */
/*===============================*/
export {unarmedStrike as 'unarmed-strike'} from './modern/misc/unarmedStrike.mjs';

/*===============================*/
/*       MONSTER FEATURES        */
/*===============================*/

/*           Construct           */
export {shieldGuardianBound as 'bound|npc:shield-guardian', shieldGuardianProtection as 'protection|npc:shield-guardian'} from './modern/monsters/construct/shieldGuardian/bound.mjs';
export {animatedRugOfSmotheringSmother as 'smother|npc:animated-rug-of-smothering'} from './legacy/monsters/construct/rugOfSmothering/damageTransfer.mjs';
export {shieldGuardianSpellStoring2024 as 'spell-storing|npc:shield-guardian'} from './legacy/monsters/construct/shieldGuardian/spellStoring.mjs';
/*           Elemental           */
export {fireElementalFireForm2024 as 'fire-form|npc:fire-elemental'} from './legacy/monsters/elemental/fireElemental/fireForm.mjs';
/*           Undead           */
export {vampireShapeShift as 'shape-shift|npc:vampire'} from './modern/monsters/undead/vampire/shapeShift.mjs';

/*             Fiend             */
export {incubusNightmare as 'nightmare|npc:incubus'} from './modern/monsters/fiend/incubus/nightmare.mjs';
export {incubusRestlessTouch as 'restless-touch|npc:incubus'} from './modern/monsters/fiend/incubus/restlessTouch.mjs';

/*===============================*/
/*        OTHER FEATURES         */
/*===============================*/
export {sangromancySpecialist as 'sangromancy-specialist'} from './modern/otherFeatures/transformations/sangromancySpecialist.mjs';
export {fangedBite as 'fanged-bite', strigoiBloodline as 'strigoi-bloodline', sanguineCurse as 'the-sanguine-curse'} from './modern/otherFeatures/transformations/vampire.mjs';

/*         Dark Bargain          */
export {handOfDeath as 'hand-of-death', handOfDeathClingToLife, handOfDeathDeathKnell} from './modern/otherFeatures/darkBargain/handOfDeath.mjs';

/*===============================*/
/*       SPECIES FEATURES        */
/*===============================*/

/*           Dragonborn          */
export * from './modern/speciesFeatures/dragonborn/breathWeapon.mjs';

/*             Goliath           */
export {hillsTumble as 'hills-tumble'} from './modern/speciesFeatures/goliath/hillsTumble.mjs';
export {stormsThunder as 'storms-thunder'} from './modern/speciesFeatures/goliath/stormsThunder.mjs';

/*  Grim Hollow Heritage Traits  */
export {etherealFade as 'ethereal-fade', etherealFadeEnd} from './modern/speciesFeatures/grimHollowHeritageTraits/etherealFade.mjs';
export {extremeResilience as 'extreme-resilience'} from './modern/speciesFeatures/grimHollowHeritageTraits/extremeResilience.mjs';
export {firstStrike as 'first-strike'} from './modern/speciesFeatures/grimHollowHeritageTraits/firstStrike.mjs';
export {powerNap as 'power-nap'} from './modern/speciesFeatures/grimHollowHeritageTraits/powerNap.mjs';
export {restorativeRest as 'restorative-rest'} from './modern/speciesFeatures/grimHollowHeritageTraits/restorativeRest.mjs';

/*           Mandrake            */
export {entanglingVines as 'entangling-vines'} from './modern/speciesFeatures/mandrake/entanglingVines.mjs';
export {rootMagic as 'root-magic'} from './modern/speciesFeatures/mandrake/rootMagic.mjs';

/*           Warforged           */
export {sentrysRest as 'sentrys-rest'} from './modern/speciesFeatures/warforged/sentrysRest.mjs';

/*            Wulven             */
export {naturalAttackClaws as 'natural-attack-claws'} from './modern/speciesFeatures/wulven/naturalAttack.mjs';
export {packHunter as 'pack-hunter'} from './modern/speciesFeatures/wulven/packHunter.mjs';

/*===============================*/
/*            SPELLS             */
/*===============================*/

export {aegirsBreath as 'aegirs-breath'} from './modern/spells/aegirsBreath.mjs';
export {battleFamiliar as 'battle-familiar', battleFamiliarEmpowered as 'battle-familiar-empowered'} from './modern/spells/battleFamiliar.mjs';
export {alterSelf as 'alter-self'} from './modern/spells/alterSelf.mjs';
export {antilifeShell as 'antilife-shell'} from './modern/spells/antilifeShell.mjs';
export {arcaneVigor as 'arcane-vigor'} from './modern/spells/arcaneVigor.mjs';
export {auraOfVitality as 'aura-of-vitality', auraOfVitalityTurn} from './modern/spells/auraOfVitality.mjs';
export {banishingSmite as 'banishing-smite'} from './modern/spells/banishingSmite.mjs';
export {bladeWard as 'blade-ward'} from './modern/spells/bladeWard.mjs';
export {chromaticOrb as 'chromatic-orb'} from './modern/spells/chromaticOrb.mjs';
export {commandEffect as 'command-effect'} from './modern/spells/command.mjs';
export {conjureCelestial as 'conjure-celestial'} from './modern/spells/conjureCelestial.mjs';
export {conjureElementalElement as 'conjure-elemental-element', conjureElementalFree as 'conjure-elemental-free'} from './modern/spells/conjureElemental.mjs';
export {crimsonLash as 'crimson-lash'} from './modern/spells/crimsonLash.mjs';
export {delay, delayEffect} from './modern/spells/delay.mjs';
export {dirge} from './modern/spells/dirge.mjs';
export {doomtide} from './modern/spells/doomtide.mjs';
export {eyeBurn as 'eye-burn'} from './modern/spells/eyeBurn.mjs';
export {findSteed as 'find-steed', findSteedLifeBond as 'find-steed-life-bond', otherworldlySteedFeyStep as 'otherworldly-steed-fey-step'} from './modern/spells/findSteed.mjs';
export {forestGuard as 'forest-guard'} from './modern/spells/forestGuard.mjs';
export {freyjasGrace as 'freyjas-grace'} from './modern/spells/freyjasGrace.mjs';
export {goodberry} from './modern/spells/goodberry.mjs';
export {guidance} from './modern/spells/guidance.mjs';
export {hungerOfHadar as 'hunger-of-hadar'} from './modern/spells/hungerOfHadar.mjs';
export {huntersMark as 'hunters-mark', huntersMarkAttack as 'hunters-mark-attack'} from './modern/spells/huntersMark.mjs';
export {initiative} from './modern/spells/initiative.mjs';
export {luckyCharm as 'lucky-charm', luckyCharmCaster as 'lucky-charm-caster', luckyCharmObject as 'lucky-charm-object'} from './modern/spells/luckyCharm.mjs';
export {magicWeapon as 'magic-weapon'} from './modern/spells/magicWeapon.mjs';
export {peppermintPlate as 'peppermint-plate'} from './modern/spells/peppermintPlate.mjs';
export {powerWordKill as 'power-word-kill'} from './modern/spells/powerWordKill.mjs';
export {rayOfEnfeeblement as 'ray-of-enfeeblement'} from './modern/spells/rayOfEnfeeblement.mjs';
export {resistance, resistanceEffect as 'resistance-effect'} from './modern/spells/resistance.mjs';
export {sacredFlame as 'sacred-flame'} from './modern/spells/sacredFlame.mjs';
export {sanctumOfTheShepherd as 'sanctum-of-the-shepherd', sanctumOfTheShepherdMarker as 'sanctum-of-the-shepherd-marker'} from './modern/spells/sanctumOfTheShepherd.mjs';
export {shatter} from './modern/spells/shatter.mjs';
export {shillelagh, shillelaghEnchantment as 'shillelagh-enchantment'} from './modern/spells/shillelagh.mjs';
export {shockingGrasp as 'shocking-grasp'} from './modern/spells/shockingGrasp.mjs';
export {songalsElementalSuffusion as 'songals-elemental-suffusion', songalsElementalSuffusionTurn as 'songals-elemental-suffusion-turn'} from './modern/spells/songalsElementalSuffusion.mjs';
export {spareTheDying as 'spare-the-dying'} from './modern/spells/spareTheDying.mjs';
export {spellfireFlare as 'spellfire-flare'} from './modern/spells/spellfireFlare.mjs';
export {spellfireStorm as 'spellfire-storm'} from './modern/spells/spellfireStorm.mjs';
export {sproutFoliage as 'sprout-foliage'} from './modern/spells/sproutFoliage.mjs';
export {steelWindStrike as 'steel-wind-strike'} from './modern/spells/steelWindStrike.mjs';
export {summerWinds as 'summer-winds'} from './modern/spells/summerWinds.mjs';
export {teleportModern as teleport} from './all/spells/teleport.mjs';
export {timeStop as 'time-stop', timeStopEffect as 'time-stop-effect'} from './modern/spells/timeStop.mjs';
export {wardaway, wardawayEffect as 'wardaway-effect'} from './modern/spells/wardaway.mjs';
export {wiltingSmite as 'wilting-smite'} from './modern/spells/wiltingSmite.mjs';
export {wish, wishImmunity as 'wish-immunity', wishStress as 'wish-stress'} from './modern/spells/wish.mjs';
