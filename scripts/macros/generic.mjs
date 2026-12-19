/****************************************************************************/
/*                              GENERIC MACROS                              */
/****************************************************************************/
/* Reusable automations that any document can use, configured per document. */
/****************************************************************************/

/*============================*/
/*         ANIMATIONS         */
/*============================*/
export {soundEffects} from './generic/soundEffects.mjs';
export {spellAnimation} from './generic/spellAnimation.mjs';
export {wallPanels, wallPermanence} from './generic/wallSpell.mjs';
export {weaponAnimation} from './generic/weaponAnimation.mjs';

/*============================*/
/*          BEHAVIOR          */
/*============================*/
export {rerollCheckWithBonus, rerollSaveWithBonus, rerollSkillWithBonus, rerollToolWithBonus} from './generic/rerollWithBonus.mjs';
export {attackBonus, checkBonus, saveBonus, skillBonus, toolBonus} from './generic/rollBonus.mjs';

/*============================*/
/*         CONDITIONS         */
/*============================*/
export {attackerSave} from './generic/attackerSave.mjs';
export {choiceRemoveCondition, conditionGainedChoiceRemoveCondition, turnEndChoiceRemoveCondition, turnStartChoiceRemoveCondition} from './generic/choiceRemoveCondition.mjs';
export {creatureConditionImmunity} from './generic/creatureConditionImmunity.mjs';
export {grapple, grappleOnHit} from './generic/grapple.mjs';
export {proneOnFail} from './generic/proneOnFail.mjs';
export {proneOnHit} from './generic/proneOnHit.mjs';
export {zeroHPOnFail} from './generic/zeroHPOnFail.mjs';

/*============================*/
/*           DAMAGE           */
/*============================*/
export {attackRider} from './generic/attackRider.mjs';
export {bladeSpell} from './generic/bladeSpell.mjs';
export {damageBonus, damageBonusToOneRoll} from './generic/damageBonus.mjs';
export {fallingAttack} from './generic/fallingAttack.mjs';
export {modifyNextDamage} from './generic/modifyNextDamage.mjs';
export {negateDamageFromEffect} from './generic/negateDamageFromEffect.mjs';
export {nextHitRider} from './generic/nextHitRider.mjs';
export {reduceDamageTaken} from './generic/reduceDamageTaken.mjs';
export {reflectOnHit} from './generic/reflectOnHit.mjs';
export {selectDamageType} from './generic/selectDamageType.mjs';
export {selfDamage} from './generic/selfDamage.mjs';

/*============================*/
/*         MECHANICS          */
/*============================*/
export {abilityDrain} from './generic/abilityDrain.mjs';
export {banish} from './generic/banish.mjs';
export {berserk} from './generic/berserk.mjs';
export {breathing} from './generic/breathing.mjs';
export {conditionAutoSave} from './generic/conditionAutoSave.mjs';
export {effectImmunity, effectImmunityEffect, effectImmunityTracker} from './generic/effectImmunity.mjs';
export {activityOnEffectExpiry, activityOnRest, damageTurnStart, damageTurnStartEffect, dieAtZeroHP, rerollSaveOnDamage, timeTrigger} from './generic/effectTriggers.mjs';
export {endIfUnaffected} from './generic/endIfUnaffected.mjs';
export {endOnIncapacitated} from './generic/endOnIncapacitated.mjs';
export {engulf, engulfEscape} from './generic/engulf.mjs';
export {environment, environmentEffect} from './generic/environment.mjs';
export {failedByAmount} from './generic/failedByAmount.mjs';
export {featAbility} from './generic/featAbility.mjs';
export {firearm} from './generic/firearm.mjs';
export {gaze, gazeEffect} from './generic/gaze.mjs';
export {grantedAction} from './generic/grantedAction.mjs';
export {grantSpells} from './generic/grantSpells.mjs';
export {grappleAttackAdvantage} from './generic/grappleAttackAdvantage.mjs';
export {grappleSizeBonus} from './generic/grappleSizeBonus.mjs';
export {hide} from './generic/hide.mjs';
export {ignoreCover} from './generic/ignoreCover.mjs';
export {immuneAutoSucceed} from './generic/immuneAutoSucceed.mjs';
export {inheritCastLevel} from './generic/inheritCastLevel.mjs';
export {itemEnchantment} from './generic/itemEnchantment.mjs';
export {jumpModifier} from './generic/jumpModifier.mjs';
export {languageChoice} from './generic/languageChoice.mjs';
export {lifesteal} from './generic/lifesteal.mjs';
export {movementBonusActivity} from './generic/movementBonusActivity.mjs';
export {moveTargets} from './generic/moveTargets.mjs';
export {packTactics} from './generic/packTactics.mjs';
export {preventDeath} from './generic/preventDeath.mjs';
export {proficiencyChoice} from './generic/proficiencyChoice.mjs';
export {reduceMaxHP} from './generic/reduceMaxHP.mjs';
export {regeneration} from './generic/regeneration.mjs';
export {requireEffect} from './generic/requireEffect.mjs';
export {requireTools} from './generic/requireTools.mjs';
export {rolledDuration} from './generic/rolledDuration.mjs';
export {rollForActivity} from './generic/rollForActivity.mjs';
export {saveToEndWhenFar} from './generic/saveToEndWhenFar.mjs';
export {skipConcentration} from './generic/skipConcentration.mjs';
export {sourceSaveDisadvantage} from './generic/sourceSaveDisadvantage.mjs';
export {spellTurning} from './generic/spellTurning.mjs';
export {suffocate} from './generic/suffocate.mjs';
export {transform} from './generic/transform.mjs';
export {unhideActivities} from './generic/unhideActivities.mjs';
export {willingFail} from './generic/willingFail.mjs';

/*============================*/
/*          MOVEMENT          */
/*============================*/
export {pullOnFail, pullOnHit, pushOnFail, pushOnHit} from './generic/forcedMovement.mjs';
export {movementAnimation} from './generic/movementAnimation.mjs';
export {moveRegion} from './generic/moveRegion.mjs';
export {teleport} from './generic/teleport.mjs';

/*============================*/
/*           ROLLS            */
/*============================*/
export {attackDisadvantage} from './generic/attackDisadvantage.mjs';
export {contestedCheck} from './generic/contestedCheck.mjs';
export {contextAdvantage} from './generic/contextAdvantage.mjs';
export {heroicInspiration} from './generic/heroicInspiration.mjs';
export {hitDice} from './generic/hitDice.mjs';
export {checkModifier, saveModifier, skillModifier, toolModifier} from './generic/rollModifier.mjs';
export {sunlightSensitivity} from './generic/sunlightSensitivity.mjs';

/*============================*/
/*          SUMMONS           */
/*============================*/
export {summonModifier} from './generic/summonModifier.mjs';
export {touchDelivery, touchDeliveryEffect} from './generic/touchDelivery.mjs';

/*============================*/
/*         TARGETING          */
/*============================*/
export {additionalTargets} from './generic/additionalTargets.mjs';
export {alliesOfSource, auraDesignation, grappledBySource, notDesignatedBySource, spellSummonOfOwner, summonerOfSource} from './generic/auraFilters.mjs';
export {extraAttack} from './generic/extraAttack.mjs';
export {multiSingleTarget} from './generic/multiSingleTarget.mjs';
export {redirectAttack} from './generic/redirectAttack.mjs';
export {targetCreatureTypes} from './generic/targetCreatureTypes.mjs';

/*============================*/
/*            USES            */
/*============================*/
export {itemRecovery} from './generic/itemRecovery.mjs';
export {restoreUses} from './generic/restoreUses.mjs';
export {specialItemUse} from './generic/specialItemUse.mjs';
export {spellSlotRecovery} from './generic/spellSlotRecovery.mjs';
export {storedItem} from './generic/storedItem.mjs';
export {useOnDeath} from './generic/useOnDeath.mjs';
export {useOnEvent} from './generic/useOnEvent.mjs';

/*============================*/
/*          UTILITY           */
/*============================*/
export {actionDismissal} from './generic/actionDismissal.mjs';
export {attackWithWeapon} from './generic/attackWithWeapon.mjs';
export {castAsBonusAction} from './generic/castAsBonusAction.mjs';
export {chooseAutomationVariant} from './generic/chooseAutomationVariant.mjs';
export {defensiveReaction} from './generic/defensiveReaction.mjs';
export {forceHit} from './generic/forceHit.mjs';
export {removeDDBIExtras} from './generic/removeDDBIExtras.mjs';
export {removeRegion} from './generic/removeRegion.mjs';
export {scalingPicker} from './generic/scalingPicker.mjs';
export {senseCreatures} from './generic/senseCreatures.mjs';
export {skillAbility} from './generic/skillAbility.mjs';
export {uniqueEffect} from './generic/uniqueEffect.mjs';
