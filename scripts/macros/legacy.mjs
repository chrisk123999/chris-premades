/****************************************************************************/
/*                                2014 RULES                                */
/****************************************************************************/
/* Automations for 2014 rules only. Folder: macros/legacy.                  */
/*                                                                          */
/* Lookups for 2014 items check this file first, then all.mjs.              */
/****************************************************************************/

/*===============================*/
/*            ACTIONS            */
/*===============================*/
export {genericActionsLegacy as 'generic-actions'} from './all/actions/genericActions.mjs';
export {holdBreathLegacy as 'hold-breath', suffocationOutOfAirLegacy as suffocationOutOfAir} from './all/actions/holdBreath.mjs';
export {underwaterLegacy as underwater} from './all/actions/underwater.mjs';
export {disarm} from './legacy/actions/disarm.mjs';

/*===============================*/
/*        CLASS FEATURES         */
/*===============================*/

/*********************************/
/*           Artificer           */
/*********************************/
export {infuseItem as 'infuse-item'} from './legacy/classFeatures/artificer/infuseItem.mjs';
export {
    infusionArcanePropulsion as 'arcane-propulsion-armor',
    infusionArmorOfMagicalStrength as 'armor-of-magical-strength', infusionBootsOfTheWindingPath as 'boots-of-the-winding-path',
    infusionEnhancedArcaneFocus as 'enhanced-arcane-focus',
    infusionEnhancedDefense as 'enhanced-defense',
    infusionEnhancedWeapon as 'enhanced-weapon',
    infusionHelmOfAwareness as 'helm-of-awareness',
    infusionHomunculusServant as 'homunculus-servant', infusionMindSharpener as 'mind-sharpener',
    infusionRadiantWeapon as 'radiant-weapon',
    infusionRepeatingShot as 'repeating-shot',
    infusionRepulsionShield as 'repulsion-shield',
    infusionResistantArmor as 'resistant-armor',
    infusionReturningWeapon as 'returning-weapon',
    infusionSpellRefuelingRing as 'spell-refueling-ring', infusionArmorOfMagicalStrengthProne, infusionCollectAmmoWeapons, infusionCollectArmorRobes, infusionCollectArmors,
    infusionCollectArmorShield, infusionCollectFoci,
    infusionCollectShield, infusionCollectThrownWeapons, infusionCollectWeapons,
    infusionHomunculusServantDeath
} from './legacy/classFeatures/artificer/infusions.mjs';
export {rightToolForTheJob as 'the-right-tool-for-the-job'} from './legacy/classFeatures/artificer/rightToolForTheJob.mjs';
export {soulOfArtifice as 'soul-of-artifice'} from './legacy/classFeatures/artificer/soulOfArtifice.mjs';

/*           Alchemist           */
export {experimentalElixir as 'experimental-elixir', experimentalElixirDrink as 'experimental-elixir-drink'} from './legacy/classFeatures/artificer/alchemist/experimentalElixir.mjs';

/*          Artillerist          */
export {createEldritchCannon as 'create-eldritch-cannon', eldritchCannonActivation as 'eldritch-cannon-activation'} from './legacy/classFeatures/artificer/artillerist/eldritchCannon.mjs';

/*********************************/
/*           Barbarian           */
/*********************************/
export {brutalCritical as 'brutal-critical'} from './legacy/classFeatures/barbarian/brutalCritical.mjs';
export {endRage, keepRage} from './legacy/classFeatures/barbarian/rage.mjs';

/*      Ancestral Guardian       */
export {ancestralProtectors as 'ancestral-protectors', ancestralProtectorsAttack, ancestralProtectorsHinder} from './legacy/classFeatures/barbarian/ancestral/ancestralProtectors.mjs';
export {spiritShield as 'spirit-shield', spiritShieldProtect} from './legacy/classFeatures/barbarian/ancestral/spiritShield.mjs';
export {vengefulAncestors as 'vengeful-ancestors'} from './legacy/classFeatures/barbarian/ancestral/vengefulAncestors.mjs';

/*             Beast             */
export {bestialSoulJump} from './legacy/classFeatures/barbarian/beast/bestialSoul.mjs';
export {callTheHunt as 'call-the-hunt', callTheHuntDamage} from './legacy/classFeatures/barbarian/beast/callTheHunt.mjs';
export {formOfTheBeast as 'form-of-the-beast'} from './legacy/classFeatures/barbarian/beast/formOfTheBeast.mjs';
export {infectiousFury as 'infectious-fury', infectiousFuryAttack} from './legacy/classFeatures/barbarian/beast/infectiousFury.mjs';

/*           Berserker           */
export {frenzy, frenzyRageEnd} from './legacy/classFeatures/barbarian/berserker/frenzy.mjs';
export {extendIntimidatingPresence, immuneIntimidatingPresence, intimidatingPresence as 'intimidating-presence'} from './legacy/classFeatures/barbarian/berserker/intimidatingPresence.mjs';

/*             Giant             */
export {demiurgicColossus as 'demiurgic-colossus'} from './legacy/classFeatures/barbarian/giant/demiurgicColossus.mjs';
export {elementalCleaver as 'elemental-cleaver'} from './legacy/classFeatures/barbarian/giant/elementalCleaver.mjs';
export {giantRage, giantsHavoc as 'giants-havoc'} from './legacy/classFeatures/barbarian/giant/giantsHavoc.mjs';
export {mightyImpel as 'mighty-impel'} from './legacy/classFeatures/barbarian/giant/mightyImpel.mjs';

/*         Totem Warrior         */
export {bearAttack, bearAttunement as 'totemic-attunement-bear', eagleAttunement as 'totemic-attunement-eagle'} from './legacy/classFeatures/barbarian/totem/totemicAttunement.mjs';
export {tigerJump, bearTotem as 'totem-spirit-bear', eagleTotem as 'totem-spirit-eagle', tigerTotem as 'totem-spirit-tiger'} from './legacy/classFeatures/barbarian/totem/totemSpirit.mjs';

/*          Wild Magic           */
export {bolsteringMagic as 'bolstering-magic'} from './legacy/classFeatures/barbarian/pathOfWildMagic/bolsteringMagic.mjs';
export {unstableBacklash as 'unstable-backlash'} from './legacy/classFeatures/barbarian/pathOfWildMagic/unstableBacklash.mjs';
export {wildSurge as 'wild-surge', wildSurgeRetribution as 'wild-surge-retribution', wildSurgeFlowers, wildSurgeManual} from './legacy/classFeatures/barbarian/pathOfWildMagic/wildSurge.mjs';

/*********************************/
/*             Bard              */
/*********************************/
export {countercharm} from './legacy/classFeatures/bard/countercharm.mjs';
export {magicalInspiration as 'magical-inspiration', magicalInspirationEffect} from './legacy/classFeatures/bard/magicalInspiration.mjs';

/*           Creation            */
export {moteOfPotential as 'mote-of-potential', moteOfPotentialEffect} from './legacy/classFeatures/bard/creation/moteOfPotential.mjs';

/*            Glamour            */
export {mantleOfInspiration as 'mantle-of-inspiration'} from './legacy/classFeatures/bard/glamour/mantleOfInspiration.mjs';

/*            Swords             */
export {bladeFlourish as 'blade-flourish'} from './legacy/classFeatures/bard/swords/bladeFlourish.mjs';
export {mastersFlourish as 'masters-flourish'} from './legacy/classFeatures/bard/swords/mastersFlourish.mjs';

/*********************************/
/*         Blood Hunter          */
/*********************************/
export {bloodCurseOfBloatedAgonyEffect as 'blood-curse-of-bloated-agony-effect', bloodCurseOfExposure as 'blood-curse-of-exposure', bloodCurseOfTheExorcist as 'blood-curse-of-the-exorcist', bloodCurseOfTheFallenPuppet as 'blood-curse-of-the-fallen-puppet', bloodCurseOfTheHowl as 'blood-curse-of-the-howl', bloodCurseTarget as 'blood-curse-target'} from './legacy/classFeatures/bloodHunter/bloodCurses.mjs';
export {brandOfCastigationBranded as 'brand-of-castigation-branded'} from './legacy/classFeatures/bloodHunter/brandOfCastigation.mjs';
export {bloodMaledict as 'blood-maledict', crimsonRite as 'crimson-rite', riteOfTheDawn as 'crimson-rite-rite-of-the-dawn', riteRevival as 'rite-revival'} from './legacy/classFeatures/bloodHunter/crimsonRite.mjs';

/*             Lycan             */
export {hybridTransformation as 'hybrid-transformation', hybridTransformationForm as 'hybrid-transformation-form'} from './legacy/classFeatures/bloodHunter/lycan/hybridTransformation.mjs';

/*            Mutant             */
export {exaltedMutation as 'exalted-mutation', mutagenNighteye as 'formulas-nighteye', mutagenReconstruction as 'formulas-reconstruction', mutagencraft as 'mutagencraft', strangeMetabolism as 'strange-metabolism'} from './legacy/classFeatures/bloodHunter/mutant/mutagens.mjs';

/*********************************/
/*            Cleric             */
/*********************************/
export {channelDivinity as 'channel-divinity|class:cleric', channelDivinityClericActivity, turnUndead} from './legacy/classFeatures/cleric/channelDivinity.mjs';
export {destroyUndead as 'sear-undead'} from './legacy/classFeatures/cleric/destroyUndead.mjs';
export {divineStrike as 'divine-strike', divineStrikeSubclassDamage} from './legacy/classFeatures/cleric/divineStrike.mjs';

/*            Arcana             */
export {arcaneAbjuration as 'channel-divinity-arcane-abjuration'} from './legacy/classFeatures/cleric/arcana/arcaneAbjuration.mjs';
export {spellBreaker as 'spell-breaker'} from './legacy/classFeatures/cleric/arcana/spellBreaker.mjs';

/*           Community           */
export {blessingOfTheHearth as 'blessing-of-the-hearth'} from './legacy/classFeatures/cleric/community/blessingOfTheHearth.mjs';
export {communityWatch as 'channel-divinity-community-watch', communityWatchEffect} from './legacy/classFeatures/cleric/community/communityWatch.mjs';
export {magnificentFeast as 'channel-divinity-magnificent-feast'} from './legacy/classFeatures/cleric/community/magnificentFeast.mjs';
export {paragonOfThePeople as 'paragon-of-the-people'} from './legacy/classFeatures/cleric/community/paragonOfThePeople.mjs';

/*             Forge             */
export {artisansBlessing as 'channel-divinity-artisans-blessing'} from './legacy/classFeatures/cleric/forge/artisansBlessing.mjs';
export {blessingOfTheForge as 'blessing-of-the-forge'} from './legacy/classFeatures/cleric/forge/blessingOfTheForge.mjs';

/*             Grave             */
export {pathToTheGrave as 'channel-divinity-path-to-the-grave'} from './legacy/classFeatures/cleric/grave/pathToTheGrave.mjs';

/*             Nature            */
export {dampenElements as 'dampen-elements'} from './legacy/classFeatures/cleric/nature/dampenElements.mjs';

/*             Peace             */
export {balmOfPeaceRegion} from './legacy/classFeatures/cleric/peace/balmOfPeace.mjs';
export {emboldeningBond as 'emboldening-bond', emboldeningBondEffect} from './legacy/classFeatures/cleric/peace/emboldeningBond.mjs';
export {expansiveBond} from './legacy/classFeatures/cleric/peace/expansiveBond.mjs';
export {protectiveBond as 'protective-bond', protectiveBondEffect} from './legacy/classFeatures/cleric/peace/protectiveBond.mjs';

/*            Tempest            */
export {destructiveWrath as 'channel-divinity-destructive-wrath'} from './legacy/classFeatures/cleric/tempest/destructiveWrath.mjs';
export {thunderboltStrike as 'thunderbolt-strike'} from './legacy/classFeatures/cleric/tempest/thunderboltStrike.mjs';
export {wrathOfTheStorm as 'wrath-of-the-storm'} from './legacy/classFeatures/cleric/tempest/wrathOfTheStorm.mjs';

/*            Twilight           */
export {eyesOfNight as 'eyes-of-night'} from './legacy/classFeatures/cleric/twilight/eyesOfNight.mjs';
export {twilightSanctuary as 'channel-divinity-twilight-sanctuary'} from './legacy/classFeatures/cleric/twilight/twilightSanctuary.mjs';
export {twilightShroud as 'twilight-shroud', twilightShroudCover} from './legacy/classFeatures/cleric/twilight/twilightShroud.mjs';
export {vigilantBlessing as 'vigilant-blessing'} from './legacy/classFeatures/cleric/twilight/vigilantBlessing.mjs';

/*********************************/
/*             Druid             */
/*********************************/
export {wildShape as 'wild-shape', wildShapeActive} from './legacy/classFeatures/druid/wildShape.mjs';

/*            Dreams             */
export {balmOfTheSummerCourt as 'balm-of-the-summer-court'} from './legacy/classFeatures/druid/dreams/balmOfTheSummerCourt.mjs';
export {hearthOfMoonlightAndShadow as 'hearth-of-moonlight-and-shadow'} from './legacy/classFeatures/druid/dreams/hearthOfMoonlightAndShadow.mjs';

/*             Moon              */
export {combatWildShape as 'combat-wild-shape'} from './legacy/classFeatures/druid/moon/combatWildShape.mjs';
export {elementalWildShape as 'elemental-wild-shape'} from './legacy/classFeatures/druid/moon/elementalWildShape.mjs';
export {primalStrike as 'primal-strike'} from './legacy/classFeatures/druid/moon/primalStrike.mjs';

/*           Shepherd            */
export {faithfulSummons as 'faithful-summons'} from './legacy/classFeatures/druid/shepherd/faithfulSummons.mjs';
export {spiritTotem as 'spirit-totem'} from './legacy/classFeatures/druid/shepherd/spiritTotem.mjs';

/*           Wildfire            */
export {blazingRevival as 'blazing-revival'} from './legacy/classFeatures/druid/wildfire/blazingRevival.mjs';
export {cauterizingFlames as 'cauterizing-flames'} from './legacy/classFeatures/druid/wildfire/cauterizingFlames.mjs';
export {summonWildfireSpirit as 'summon-wildfire-spirit'} from './legacy/classFeatures/druid/wildfire/summonWildfireSpirit.mjs';

/*********************************/
/*            Fighter            */
/*********************************/
export {knowYourEnemy as 'know-your-enemy'} from './legacy/classFeatures/fighter/knowYourEnemy.mjs';

/*          Echo Knight          */
export {echoAvatar as 'echo-avatar', manifestEcho as 'manifest-echo', shadowMartyr as 'shadow-martyr', unleashIncarnation as 'unleash-incarnation'} from './legacy/classFeatures/fighter/echoKnight/manifestEcho.mjs';

/*          Gunslinger           */
export {adeptMarksman as 'adept-marksman', hemorrhagingCritical as 'hemorrhaging-critical', hemorrhagingCriticalEffect as 'hemorrhaging-critical-effect', viciousIntent as 'vicious-intent'} from './legacy/classFeatures/fighter/gunslinger/adeptMarksman.mjs';
export {piercingShot as 'piercing-shot-trick-shot', violentShot as 'violent-shot'} from './legacy/classFeatures/fighter/gunslinger/trickShots.mjs';

/*          Rune Knight          */
export {cloudRune as 'cloud-rune'} from './legacy/classFeatures/fighter/runeKnight/cloudRune.mjs';
export {fireRune as 'fire-rune'} from './legacy/classFeatures/fighter/runeKnight/fireRune.mjs';
export {giantsMight as 'giants-might'} from './legacy/classFeatures/fighter/runeKnight/giantsMight.mjs';
export {runicShield as 'runic-shield'} from './legacy/classFeatures/fighter/runeKnight/runicShield.mjs';
export {stormRune as 'storm-rune'} from './legacy/classFeatures/fighter/runeKnight/stormRune.mjs';

/*            Samurai            */
export {rapidStrike as 'rapid-strike'} from './legacy/classFeatures/fighter/samurai/rapidStrike.mjs';
export {strengthBeforeDeath as 'strength-before-death'} from './legacy/classFeatures/fighter/samurai/strengthBeforeDeath.mjs';

/*********************************/
/*           Illrigger           */
/*********************************/
export {interdictBoonAcheronsChain as 'acherons-chain'} from './legacy/classFeatures/illrigger/acheronsChain.mjs';
export {balefulInterdict as 'baleful-interdict', balefulInterdictSeal as 'baleful-interdict-seal'} from './legacy/classFeatures/illrigger/balefulInterdict.mjs';
export {bloodPrice as 'blood-price'} from './legacy/classFeatures/illrigger/bloodPrice.mjs';
export {combatMasteryBrutal as 'combat-mastery-brutal'} from './legacy/classFeatures/illrigger/brutal.mjs';
export {eyesOfTheGateBond as 'eyes-of-the-gate-bond', eyesOfTheGateBreak as 'eyes-of-the-gate-break', eyesOfTheGatePerceiving as 'eyes-of-the-gate-perceiving', eyesOfTheGate as 'interdict-boons-eyes-of-the-gate'} from './legacy/classFeatures/illrigger/eyesOfTheGate.mjs';
export {interdictBoonHellishFrenzy as 'interdict-boons-hellish-frenzy'} from './legacy/classFeatures/illrigger/hellishFrenzy.mjs';
export {combatMasteryInexorable as 'combat-mastery-inexorable'} from './legacy/classFeatures/illrigger/inexorable.mjs';
export {infernalConduit as 'infernal-conduit'} from './legacy/classFeatures/illrigger/infernalConduit.mjs';
export {infernalMajestyEffect as 'infernal-majesty-effect'} from './legacy/classFeatures/illrigger/infernalMajesty.mjs';
export {interdictBoon as 'dispaters-interdiction-by-the-throat', interdictBoon as 'interdict-boons-acherons-chain', interdictBoon as 'interdict-boons-bedevil', interdictBoon as 'interdict-boons-diss-onslaught', interdictBoon as 'interdict-boons-flash-of-brimstone', interdictBoon as 'interdict-boons-impaling-shot', interdictBoon as 'interdict-boons-soul-eater', interdictBoon as 'interdict-boons-souls-doom', interdictBoon as 'interdict-boons-styxs-apathy', interdictBoon as 'interdict-boons-unleash-hell'} from './legacy/classFeatures/illrigger/interdictBoon.mjs';
export {interdictBoonIronGaol as 'interdict-boons-iron-gaol'} from './legacy/classFeatures/illrigger/ironGaol.mjs';
export {interdictBoonLastWord as 'interdict-boons-last-word'} from './legacy/classFeatures/illrigger/lastWord.mjs';
export {combatMasteryLies as 'combat-mastery-lies'} from './legacy/classFeatures/illrigger/lies.mjs';
export {masterOfHell as 'master-of-hell', masterOfHellDarkness as 'master-of-hell-darkness'} from './legacy/classFeatures/illrigger/masterOfHell.mjs';
export {interdictBoonSoulsDoom as 'souls-doom'} from './legacy/classFeatures/illrigger/soulsDoom.mjs';
export {interdictBoonSwiftRetribution as 'interdict-boons-swift-retribution'} from './legacy/classFeatures/illrigger/swiftRetribution.mjs';
export {interdictBoonVengefulShot as 'interdict-boons-vengeful-shot'} from './legacy/classFeatures/illrigger/vengefulShot.mjs';

/*          Painkiller           */
export {deathstrike as 'deathstrike'} from './legacy/classFeatures/illrigger/painkiller/deathstrike.mjs';
export {devastator as 'devastator'} from './legacy/classFeatures/illrigger/painkiller/devastator.mjs';
export {dispatersInterdictionDispatersSupremacy as 'dispaters-interdiction-dispaters-supremacy'} from './legacy/classFeatures/illrigger/painkiller/dispatersSupremacy.mjs';
export {invokeHellPunishment as 'invoke-hell-punishment'} from './legacy/classFeatures/illrigger/painkiller/punishment.mjs';
export {dispatersInterdictionTelekineticSeal as 'dispaters-interdiction-telekinetic-seal'} from './legacy/classFeatures/illrigger/painkiller/telekineticSeal.mjs';

/*********************************/
/*             Monk              */
/*********************************/
export {dedicatedWeapon as 'dedicated-weapon'} from './legacy/classFeatures/monk/dedicatedWeapon.mjs';
export {focusedAim as 'focused-aim'} from './legacy/classFeatures/monk/focusedAim.mjs';
export {kiEmpoweredStrikes as 'empowered-strikes'} from './legacy/classFeatures/monk/kiEmpoweredStrikes.mjs';
export {tranquility} from './legacy/classFeatures/monk/wayOfTheOpenHand/tranquility.mjs';
export {stunningStrike as 'stunning-strike'} from './legacy/classFeatures/monk/stunningStrike.mjs';

/*       Ascendant Dragon        */
export {aspectOfTheWyrm as 'aspect-of-the-wyrm'} from './legacy/classFeatures/monk/ascendantDragon/aspectOfTheWyrm.mjs';
export {draconicStrike as 'draconic-strike'} from './legacy/classFeatures/monk/ascendantDragon/draconicStrike.mjs';

/*          Cobalt Soul          */
export {debilitatingBarrage as 'debilitating-barrage', debilitatingBarrageEffect} from './legacy/classFeatures/monk/cobaltSoul/debilitatingBarrage.mjs';
export {extractAspects as 'extract-aspects'} from './legacy/classFeatures/monk/cobaltSoul/extractAspects.mjs';
export {mindOfMercury as 'mind-of-mercury'} from './legacy/classFeatures/monk/cobaltSoul/mindOfMercury.mjs';
export {cloakOfShadows as 'cloak-of-shadows', cloakOfShadowsEffect as 'cloak-of-shadows-effect', shadowStep as 'shadow-step'} from './legacy/classFeatures/monk/wayOfShadow/shadowLight.mjs';

/*            Shadow             */
export {opportunist} from './legacy/classFeatures/monk/wayOfShadow/opportunist.mjs';

/*********************************/
/*            Paladin            */
/*********************************/
export {cleansingTouch as 'restoring-touch'} from './legacy/classFeatures/paladin/cleansingTouch.mjs';
export {divineSmite as 'divine-smite'} from './legacy/classFeatures/paladin/divineSmite.mjs';

/*           Devotion            */
export {holyNimbus as 'holy-nimbus'} from './legacy/classFeatures/paladin/oathOfDevotion/holyNimbus.mjs';
export {sacredWeapon as 'channel-divinity-sacred-weapon'} from './legacy/classFeatures/paladin/oathOfDevotion/sacredWeapon.mjs';

/*             Glory             */
export {inspiringSmite as 'channel-divinity-inspiring-smite'} from './legacy/classFeatures/paladin/oathOfGlory/inspiringSmite.mjs';

/*          Oathbreaker          */
export {controlUndead as 'channel-divinity-control-undead'} from './legacy/classFeatures/paladin/oathbreaker/controlUndead.mjs';
export {dreadLord as 'dread-lord', dreadLordShadow as 'dread-lord-shadow'} from './legacy/classFeatures/paladin/oathbreaker/dreadLord.mjs';

/*********************************/
/*            Ranger             */
/*********************************/
export {favoredFoe as 'favored-foe'} from './legacy/classFeatures/ranger/favoredFoe.mjs';

/*         Beast Master          */
export {exceptionalTraining as 'exceptional-training'} from './legacy/classFeatures/ranger/beastMaster/exceptionalTraining.mjs';
export {primalCompanion as 'primal-companion'} from './legacy/classFeatures/ranger/beastMaster/primalCompanion.mjs';

/*          Drakewarden          */
export {drakeCompanionInfuse as 'drake-companion-infused-strikes', drakeCompanionResistance as 'drake-companion-resistance', drakeCompanionSummon as 'drake-companion-summon'} from './legacy/classFeatures/ranger/drakewarden/drakeCompanion.mjs';

/*         Gloom Stalker         */
export {dreadAmbusher as 'dread-ambusher'} from './legacy/classFeatures/ranger/gloomStalker/dreadAmbusher.mjs';

/*********************************/
/*             Rogue             */
/*********************************/

/*          Inquisitive          */
export {eyeForWeakness as 'eye-for-weakness'} from './legacy/classFeatures/rogue/inquisitive/eyeForWeakness.mjs';
export {insightfulFighting as 'insightful-fighting'} from './legacy/classFeatures/rogue/inquisitive/insightfulFighting.mjs';

/*          Mastermind           */
export {insightfulManipulator as 'insightful-manipulator'} from './legacy/classFeatures/rogue/mastermind/insightfulManipulator.mjs';

/*            Phantom            */
export {deathsFriend as 'deaths-friend'} from './legacy/classFeatures/rogue/phantom/deathsFriend.mjs';
export {wailsFromTheGrave as 'wails-from-the-grave'} from './legacy/classFeatures/rogue/phantom/wailsFromTheGrave.mjs';

/*           Soulknife           */
export {psionicEnergy as 'psionic-energy'} from './legacy/classFeatures/rogue/soulknife/psionicEnergy.mjs';

/*         Swashbuckler          */
export {rakishAudacity as 'rakish-audacity'} from './legacy/classFeatures/rogue/swashbuckler/rakishAudacity.mjs';

/*             Thief             */
export {supremeSneakLegacy as 'supreme-sneak'} from './legacy/classFeatures/rogue/thief/supremeSneak.mjs';

/*********************************/
/*           Sorcerer            */
/*********************************/
export {carefulSpell as 'careful-spell', carefulSpellEffect as 'careful-spell-effect', distantSpell as 'distant-spell', empoweredSpell as 'empowered-spell', extendedSpell as 'extended-spell', heightenedSpell as 'heightened-spell', heightenedSpellEffect as 'heightened-spell-effect', quickenedSpell as 'quickened-spell', seekingSpell as 'seeking-spell', subtleSpell as 'subtle-spell', transmutedSpell as 'transmuted-spell', twinnedSpell as 'twinned-spell', twinnedSpellCast as 'twinned-spell-cast'} from './legacy/classFeatures/sorcerer/metamagic.mjs';

/*         Aberrant Mind         */
export {psionicSorcery as 'psionic-sorcery'} from './legacy/classFeatures/sorcerer/aberrantMind/psionicSorcery.mjs';
export {psionicSpells as 'psionic-spells'} from './legacy/classFeatures/sorcerer/aberrantMind/psionicSpells.mjs';
export {revelationInFlesh as 'revelation-in-flesh'} from './legacy/classFeatures/sorcerer/aberrantMind/revelationInFlesh.mjs';
export {telepathicSpeech as 'telepathic-speech'} from './legacy/classFeatures/sorcerer/aberrantMind/telepathicSpeech.mjs';
export {warpingImplosion as 'warping-implosion'} from './legacy/classFeatures/sorcerer/aberrantMind/warpingImplosion.mjs';

/*          Divine Soul          */
export {favoredByTheGods as 'favored-by-the-gods'} from './legacy/classFeatures/sorcerer/divineSoul/favoredByTheGods.mjs';

/*         Shadow Magic          */
export {houndOfIllOmen as 'hound-of-ill-omen'} from './legacy/classFeatures/sorcerer/shadowMagic/houndOfIllOmen.mjs';
export {umbralForm as 'umbral-form', umbralFormDismiss as 'umbral-form-dismiss'} from './legacy/classFeatures/sorcerer/shadowMagic/umbralForm.mjs';

/*         Storm Sorcery         */
export {heartOfTheStorm as 'heart-of-the-storm'} from './legacy/classFeatures/sorcerer/stormSorcery/heartOfTheStorm.mjs';

/*********************************/
/*            Warlock            */
/*********************************/

/*            Archfey            */
export {feyPresence as 'fey-presence'} from './legacy/classFeatures/warlock/archfey/feyPresence.mjs';
export {mistyEscape as 'misty-escape'} from './legacy/classFeatures/warlock/archfey/mistyEscape.mjs';

/*     Eldritch Invocations      */
export {eldritchSmite as 'eldritch-smite'} from './legacy/classFeatures/warlock/invocations/eldritchSmite.mjs';
export {giftOfTheProtectors as 'gift-of-the-protectors', giftOfTheProtectorsProtected as 'gift-of-the-protectors-protected'} from './legacy/classFeatures/warlock/invocations/giftOfTheProtectors.mjs';
export {graspOfHadar as 'grasp-of-hadar'} from './legacy/classFeatures/warlock/invocations/graspOfHadar.mjs';
export {investmentOfTheChainMaster as 'investment-of-the-chain-master', investmentOfTheChainMasterResistance as 'investment-of-the-chain-master-resistance'} from './legacy/classFeatures/warlock/invocations/investmentOfTheChainMaster.mjs';
export {lanceOfLethargy as 'lance-of-lethargy'} from './legacy/classFeatures/warlock/invocations/lanceOfLethargy.mjs';
export {maddeningHex as 'maddening-hex'} from './legacy/classFeatures/warlock/invocations/maddeningHex.mjs';
export {relentlessHex as 'relentless-hex'} from './legacy/classFeatures/warlock/invocations/relentlessHex.mjs';
export {repellingBlast as 'repelling-blast'} from './legacy/classFeatures/warlock/invocations/repellingBlast.mjs';

/*          Fathomless           */
export {tentacleOfTheDeeps as 'tentacle-of-the-deeps'} from './legacy/classFeatures/warlock/fathomless/tentacleOfTheDeeps.mjs';

/*             Fiend             */
export {darkOnesBlessing as 'dark-ones-blessing'} from './legacy/classFeatures/warlock/fiend/darkOnesBlessing.mjs';

/*           Hexblade            */
export {hexbladesCurse as 'hexblades-curse', hexbladesCurseSource as 'hexblades-curse-source', hexbladesCurseTarget as 'hexblades-curse-target'} from './legacy/classFeatures/warlock/hexblade/hexbladesCurse.mjs';
export {hexWarrior as 'hex-warrior'} from './legacy/classFeatures/warlock/hexblade/hexWarrior.mjs';

/*          Pact Boons           */
export {createPactWeapon as 'create-pact-weapon'} from './legacy/classFeatures/warlock/boons/createPactWeapon.mjs';

/*           Predator            */
export {formOfTheBeastWarlock as 'form-of-the-beast-warlock', formOfTheBeastWarlockEffect as 'form-of-the-beast-warlock-effect'} from './legacy/classFeatures/warlock/predator/formOfTheBeast.mjs';

/*            Undead             */
export {formOfDread as 'form-of-dread', formOfDreadActive as 'form-of-dread-active'} from './legacy/classFeatures/warlock/undead/formOfDread.mjs';
export {graveTouched as 'grave-touched'} from './legacy/classFeatures/warlock/undead/graveTouched.mjs';

/*********************************/
/*            Wizard             */
/*********************************/

/*          Abjuration           */
export {improvedAbjuration as 'improved-abjuration'} from './legacy/classFeatures/wizard/schoolOfAbjuration/improvedAbjuration.mjs';

/*         Bladesinging          */
export {bladesong as 'bladesong'} from './legacy/classFeatures/wizard/bladeSinging/bladesong.mjs';
export {songOfDefense as 'song-of-defense'} from './legacy/classFeatures/wizard/bladeSinging/songOfDefense.mjs';

/*        Chronurgy Magic        */
export {chronalShift as 'chronal-shift'} from './legacy/classFeatures/wizard/chronurgyMagic/chronalShift.mjs';

/*         Conjuration           */
export {benignTransposition as 'benign-transposition'} from './legacy/classFeatures/wizard/schoolOfConjuration/benignTransposition.mjs';
export {minorConjuration as 'minor-conjuration', minorConjuredItem} from './legacy/classFeatures/wizard/schoolOfConjuration/minorConjuration.mjs';

/*         Enchantment           */
export {hypnoticGazeEffect, hypnoticGazeExtend} from './legacy/classFeatures/wizard/schoolOfEnchantment/hypnoticGaze.mjs';

/*           Evocation           */
export {overchannel as 'overchannel'} from './legacy/classFeatures/wizard/schoolOfEvocation/overchannel.mjs';
export {sculptSpells as 'sculpt-spells'} from './legacy/classFeatures/wizard/schoolOfEvocation/sculptSpells.mjs';

/*       Graviturgy Magic        */
export {adjustDensity as 'adjust-density'} from './legacy/classFeatures/wizard/graviturgyMagic/adjustDensity.mjs';
export {gravityWell as 'gravity-well'} from './legacy/classFeatures/wizard/graviturgyMagic/gravityWell.mjs';

/*         Leyline Magic         */
export {naturalAttunement as 'natural-attunement', naturalAttunementEffect as 'natural-attunement-effect'} from './legacy/classFeatures/wizard/leylineMagic/naturalAttunement.mjs';
export {thrumOfTheLand as 'thrum-of-the-land'} from './legacy/classFeatures/wizard/leylineMagic/thrumOfTheLand.mjs';

/*          Necromancy           */
export {grimHarvest as 'grim-harvest'} from './legacy/classFeatures/wizard/schoolOfNecromancy/grimHarvest.mjs';
export {undeadThralls as 'undead-thralls'} from './legacy/classFeatures/wizard/schoolOfNecromancy/undeadThralls.mjs';

/*            Scribes            */
export {awakenedSpellbook as 'awakened-spellbook'} from './legacy/classFeatures/wizard/orderOfScribes/awakenedSpellbook.mjs';
export {manifestMind as 'manifest-mind', manifestMindCast as 'manifest-mind-cast'} from './legacy/classFeatures/wizard/orderOfScribes/manifestMind.mjs';

/*           War Magic           */
export {durableMagic as 'durable-magic'} from './legacy/classFeatures/wizard/warMagic/durableMagic.mjs';

/*===============================*/
/*           EQUIPMENT           */
/*===============================*/
export {allPurposeTool as 'all-purpose-tool-1', allPurposeTool as 'all-purpose-tool-2', allPurposeTool as 'all-purpose-tool-3'} from './legacy/equipment/allPurposeTool.mjs';
export {amuletOfTheLycanthrope as 'amulet-of-the-lycanthrope'} from './legacy/equipment/amuletOfTheLycanthrope.mjs';
export {crownOfDaffodils as 'crown-of-daffodils'} from './legacy/equipment/crownOfDaffodils.mjs';
export {deckOfMiscellanySetup as 'deck-of-miscellany-setup'} from './legacy/equipment/deckOfMiscellany.mjs';
export {deckOfWonder as 'deck-of-wonder', deckOfWonderDestiny as 'deck-of-wonder-destiny', deckOfWonderIsolation as 'deck-of-wonder-isolation', deckOfWonderJustice as 'deck-of-wonder-justice', deckOfWonderVulture as 'deck-of-wonder-vulture'} from './legacy/equipment/deckOfWonder.mjs';
export {dragonTouchedFocusGem as 'dragon-touched-focus-stirring-gem'} from './legacy/equipment/dragonTouchedFocusGem.mjs';
export {dragonVessel as 'dragon-vessel-ascendant', dragonVessel as 'dragon-vessel-slumbering', dragonVessel as 'dragon-vessel-stirring', dragonVessel as 'dragon-vessel-wakened'} from './legacy/equipment/dragonVessel.mjs';
export {guardianEmblem as 'guardian-emblem'} from './legacy/equipment/guardianEmblem.mjs';
export {harkonsBite as 'harkons-bite', harkonsBiteEffect as 'harkons-bite-effect'} from './legacy/equipment/harkonsBite.mjs';
export {bloodSpear as 'blood-spear', crystalBlade as 'crystal-greatsword', crystalBlade as 'crystal-longsword', crystalBlade as 'crystal-rapier', crystalBlade as 'crystal-scimitar', crystalBlade as 'crystal-shortsword', dragonsWrath as 'dragons-wrath-weapon-ascendant', dragonsWrath as 'dragons-wrath-weapon-slumbering', dragonsWrath as 'dragons-wrath-weapon-stirring', dragonsWrath as 'dragons-wrath-weapon-wakened', grovelthrash as 'grovelthrash-awakened', grovelthrash as 'grovelthrash-dormant', grovelthrash as 'grovelthrash-exalted', ruinsWake as 'ruins-wake-awakened', ruinsWake as 'ruins-wake-dormant', ruinsWake as 'ruins-wake-exalted'} from './legacy/equipment/magicWeapons.mjs';
export {pariahsShield as 'pariahs-shield'} from './legacy/equipment/pariahsShield.mjs';
export {potionOfAdvantageEffect as 'potion-of-advantage-effect'} from './legacy/equipment/potionOfAdvantage.mjs';
export {potionOfGiantSize as 'potion-of-giant-size', potionOfGiantSizeEffect as 'potion-of-giant-size-effect'} from './legacy/equipment/potionOfGiantSize.mjs';
export {stormgirdleAvatar as 'stormgirdle-avatar'} from './legacy/equipment/stormgirdle.mjs';
export {eldritchClawTattoo as 'eldritch-claw-tattoo', insigniaOfClaws as 'insignia-of-claws', wrapsOfDyamak as 'wraps-of-dyamak-awakened', wrapsOfDyamak as 'wraps-of-dyamak-dormant', wrapsOfDyamak as 'wraps-of-dyamak-exalted'} from './legacy/equipment/unarmedItems.mjs';
export {bg3Brace as 'bg3-brace', bg3GapingWounds as 'bg3-gaping-wounds', bg3WeaponAction as 'bg3-weapon-action'} from './legacy/homebrew/bg3WeaponActions.mjs';
export {dmgCleave as 'dmg-cleave'} from './legacy/homebrew/dmgCleave.mjs';

/*===============================*/
/*             FEATS             */
/*===============================*/
export {aberrantDragonmark as 'aberrant-dragonmark'} from './legacy/feats/aberrantDragonmark.mjs';
export {agentOfOrder as 'agent-of-order-stasis-strike'} from './legacy/feats/agentOfOrder.mjs';
export {cloudStrike as 'strike-of-the-giants-cloud-strike'} from './legacy/feats/cloudStrike.mjs';
export {cruel} from './legacy/feats/cruel.mjs';
export {dualWielder as 'dual-wielder'} from './legacy/feats/dualWielder.mjs';
export {graspOfAvarice as 'baleful-scion-grasp-of-avarice'} from './legacy/feats/graspOfAvarice.mjs';
export {imbueCard as 'cartomancer-hidden-ace-imbue-card'} from './legacy/feats/imbueCard.mjs';
export {martialAdept as 'martial-adept', martialAdeptPool as 'martial-adept-pool'} from './legacy/feats/martialAdept.mjs';
export {orcishFury as 'orcish-fury-extra-damage'} from './legacy/feats/orcishFury.mjs';
export {reactiveResistance as 'gift-of-the-chromatic-dragon-reactive-resistance'} from './legacy/feats/reactiveResistance.mjs';
export {remarkableRecovery as 'remarkable-recovery-regain-hit-points'} from './legacy/feats/remarkableRecovery.mjs';
export {sharpshooter} from './legacy/feats/sharpshooter.mjs';

/*===============================*/
/*       SPECIES FEATURES        */
/*===============================*/

/*           Autognome           */
export {healingMachine as 'healing-machine'} from './legacy/speciesFeatures/autognome/healingMachine.mjs';

/*           Dragonborn          */
export * from './legacy/speciesFeatures/dragonborn/breathWeapon.mjs';

/*             Eladrin           */
export {eladrinSeason as 'eladrin-season'} from './legacy/speciesFeatures/eladrin/eladrinSeason.mjs';
export {feyStep as 'fey-step|race:eladrin'} from './legacy/speciesFeatures/eladrin/feyStep.mjs';

/*             Grung             */
export {poisonousSkin as 'poisonous-skin'} from './legacy/speciesFeatures/grung/poisonousSkin.mjs';

/*           Lizardfolk          */
export {hungryJaws as 'hungry-jaws'} from './legacy/speciesFeatures/lizardfolk/hungryJaws.mjs';

/*===============================*/
/*            SPELLS             */
/*===============================*/
export {deckOfIllusions2014 as 'deck-of-illusions'} from './all/equipment/deckOfIllusions.mjs';
export {teleport} from './all/spells/teleport.mjs';
export {breakConcentrationPsychicLink as 'break-concentration|npc:elder-brain', psychicLink as 'psychic-link|npc:elder-brain', psychicPulse as 'psychic-pulse|npc:elder-brain', severPsychicLink as 'sever-psychic-link|npc:elder-brain'} from './legacy/monsters/aberration/elderBrain/psychicLink.mjs';
export {psionicRevitalization as 'psionic-revitalization|npc:fragment-of-krokulmar'} from './legacy/monsters/aberration/fragmentOfKrokulmar/psionicRevitalization.mjs';
export {devourIntellect as 'devour-intellect|npc:intellect-devourer'} from './legacy/monsters/aberration/intellectDevourer/devourIntellect.mjs';
export {shieldGuardianBound as 'bound|npc:shield-guardian'} from './legacy/monsters/construct/shieldGuardian/bound.mjs';
export {shieldGuardianShield as 'shield|npc:shield-guardian'} from './legacy/monsters/construct/shieldGuardian/shield.mjs';
export {shieldGuardianSpellStoring as 'spell-storing|npc:shield-guardian'} from './legacy/monsters/construct/shieldGuardian/spellStoring.mjs';
export {rugOfSmotheringDamageTransfer as 'damage-transfer|npc:rug-of-smothering'} from './legacy/monsters/construct/rugOfSmothering/damageTransfer.mjs';
export {salamanderTail as 'tail|npc:salamander'} from './legacy/monsters/elemental/salamander/tail.mjs';
export {earthElementalMyrmidonThunderousStrike as 'thunderous-strike|npc:earth-elemental-myrmidon'} from './legacy/monsters/elemental/earthElementalMyrmidon/thunderousStrike.mjs';
export {fireElementalFireForm as 'fire-form|npc:fire-elemental'} from './legacy/monsters/elemental/fireElemental/fireForm.mjs';
export {armyArcana as 'army-arcana|npc:hobgoblin-devastator'} from './legacy/monsters/fey/hobgoblinDevastator/armyArcana.mjs';
export {shamblingMoundSlam as 'slam|npc:shambling-mound'} from './legacy/monsters/plant/shamblingMound/slam.mjs';
export {evokerWizardSculptedExplosion as 'sculpted-explosion|npc:evoker-wizard'} from './legacy/monsters/humanoid/evokerWizard/sculptedExplosion.mjs';
export {soulThirst as 'soul-thirst|npc:shadar-kai-soul-monger'} from './legacy/monsters/humanoid/shadarKaiSoulMonger/soulThirst.mjs';
export {waveOfWeariness as 'wave-of-weariness|npc:shadar-kai-soul-monger'} from './legacy/monsters/humanoid/shadarKaiSoulMonger/waveOfWeariness.mjs';
export {adultOblexEatMemories as 'eat-memories|npc:adult-oblex', adultOblexEatMemories as 'eat-memories|npc:elder-oblex'} from './legacy/monsters/ooze/oblex/eatMemories.mjs';
export {sufferingEchoes as 'suffering-echoes|npc:gallows-speaker'} from './legacy/monsters/undead/gallowsSpeaker/sufferingEchoes.mjs';
export {ghastTurningDefiance as 'turning-defiance|npc:ghast'} from './legacy/monsters/undead/ghast/turningDefiance.mjs';
export {nightwalkerFingerOfDoom as 'finger-of-doom|npc:nightwalker'} from './legacy/monsters/undead/nightwalker/fingerOfDoom.mjs';
export {absorbElements as 'absorb-elements'} from './legacy/spells/absorbElements.mjs';
export {animateObjects as 'animate-objects'} from './legacy/spells/animateObjects.mjs';
export {antagonize} from './legacy/spells/antagonize.mjs';
export {bigbysHand as 'bigbys-hand', bigbysHandInterposed as 'bigbys-hand-interposed'} from './legacy/spells/bigbysHand.mjs';
export {boomingBladeMoved as 'booming-blade-moved'} from './legacy/spells/boomingBlade.mjs';
export {vengefulBladeAura as 'vengeful-blade-aura'} from './legacy/spells/vengefulBlade.mjs';
export {chaosBolt as 'chaos-bolt'} from './legacy/spells/chaosBolt.mjs';
export {chillTouch as 'chill-touch', chillTouchUndead as 'chill-touch-undead'} from './legacy/spells/chillTouch.mjs';
export {crownOfStars as 'crown-of-stars'} from './legacy/spells/crownOfStars.mjs';
export {dawn} from './legacy/spells/dawn.mjs';
export {findGreaterSteed as 'find-greater-steed', findSteed as 'find-steed', findSteedActive as 'find-steed-active', findSteedDismiss as 'find-steed-dismiss'} from './legacy/spells/findSteed.mjs';
export {flockOfFamiliars as 'flock-of-familiars'} from './legacy/spells/flockOfFamiliars.mjs';
export {healingSpiritHeal as 'healing-spirit-heal'} from './legacy/spells/healingSpirit.mjs';
export {holyWeapon as 'holy-weapon'} from './legacy/spells/holyWeapon.mjs';
export {hungerOfHadar as 'hunger-of-hadar'} from './legacy/spells/hungerOfHadar.mjs';
export {huntersMark as 'hunters-mark', huntersMarkAttack as 'hunters-mark-attack'} from './legacy/spells/huntersMark.mjs';
export {lifeTransference as 'life-transference'} from './legacy/spells/lifeTransference.mjs';
export {lightningLure as 'lightning-lure'} from './legacy/spells/lightningLure.mjs';
export {maximiliansEarthenGrasp as 'maximilians-earthen-grasp'} from './legacy/spells/maximiliansEarthenGrasp.mjs';
export {rayOfEnfeeblement as 'ray-of-enfeeblement', rayOfEnfeeblementEnfeebled as 'ray-of-enfeeblement-enfeebled'} from './legacy/spells/rayOfEnfeeblement.mjs';
export {shadowBlade as 'shadow-blade', shadowBladeSword as 'shadow-blade-sword'} from './legacy/spells/shadowBlade.mjs';
export {shockingGrasp as 'shocking-grasp'} from './legacy/spells/shockingGrasp.mjs';
export {sickeningRadiance as 'sickening-radiance', sickeningRadianceSickened} from './legacy/spells/sickeningRadiance.mjs';
export {spiritOfDeathHaunt as 'spirit-of-death-haunt', spiritOfDeathHaunted as 'spirit-of-death-haunted', spiritOfDeathScythe as 'spirit-of-death-scythe'} from './legacy/spells/spiritOfDeath.mjs';
export {stormSphere as 'storm-sphere'} from './legacy/spells/stormSphere.mjs';
export {tashasCausticBrew as 'tashas-caustic-brew'} from './legacy/spells/tashasCausticBrew.mjs';
export {tashasOtherworldlyGuise as 'tashas-otherworldly-guise'} from './legacy/spells/tashasOtherworldlyGuise.mjs';
export {witherAndBloom as 'wither-and-bloom'} from './legacy/spells/witherAndBloom.mjs';
