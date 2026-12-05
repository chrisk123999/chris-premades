# Converting your CPR v13 macros to v14 and CAT

This guide is for users who wrote their own macros for Chris's Premades (CPR) in v13 and want to update them for v14.

CPR no longer runs automations in v14. Coven's Automation Toolkit (CAT) runs them now. Every macro, whether it ships with CPR or you wrote it, has to be registered with CAT.

## 1. What changed

### Binding

In v13, a document pointed at a macro by name. An item listed CPR macro identifiers under `flags['chris-premades'].macros`, grouped by event, and midi-qol's on-use hooks ran them.

```js
// v13 item flags
flags: {
  'chris-premades': {
    info: {identifier: 'life-transference'},
    macros: {midi: {item: ['lifeTransference']}}
  }
}
```

In v14, a document points at a registered macro by source, rules and identifier, grouped by event type.

```js
// v14 item flags
flags: {
  cat: {
    macros: {
      roll: [{source: 'chris-premades', rules: '2014', identifier: 'life-transference'}]
    }
  }
}
```

CAT reads nothing under `flags['chris-premades']`, so the v13 embedded macros, bindings and identifiers on your documents do nothing in v14. Items now use `system.identifier`. Effects use `flags.cat.identifier`, and fall back to their slugified name when that flag is empty.

### Where your own macros go

CAT has three places for a macro.

#### Embedded macros

1. Open the CatKit from the header of any supported sheet.
2. Go to the Embedded Macros tab.
3. Add a macro with a name, an event, a pass, a priority and the script.

CAT stores the script in `flags.cat.embeddedMacros` on that document. Inside the script, every CAT utility is available by its bare name, such as `actorUtils.getItemByIdentifier(...)`.

> [!TIP]
> CPR ships a "CPR Embedded Macro Sample Items" compendium with working examples.

#### Custom macro compendiums

These replace v13's single "Macro Compendium" setting.

1. Create a Macro compendium.
2. Enable it under CAT Settings > Compendiums > Macros.
3. Add a script macro to the compendium. A new macro starts from a template, and the macro editor shows a "CAT Macro Instructions" panel with an example.
4. Make the macro return one descriptor or an array of descriptors (see [section 2](#2-descriptor-shape)).

The `source` and `identifier` you return decide whether the macro replaces a CPR macro or adds a new one:

- To replace a CPR macro, return CPR's `source`, `identifier` and `rules`. Your entry replaces every pass of that macro.
- To add a new macro, return your own `source` and `identifier`. Then pick it in the Registered Macros tab of a document's CatKit.

> [!WARNING]
> If a custom macro throws or returns nothing, CAT whispers to the GM. After three bad macros in one compendium, CAT skips the rest of that compendium.

#### A module

Register each descriptor with `cat.api.registerFnMacro(descriptor)` in a `setup` hook. To register several at once, pass an array to `cat.api.registerFnMacros([...])`.

CPR registers its own macros this way, in [`scripts/module.mjs`](https://github.com/chrisk123999/chris-premades/blob/94bbbe7f89e9883a97e323836695f3f4949a6399/scripts/module.mjs#L49-L81).

```js
Hooks.once('setup', () => {
  const validKeys = [...cat.lib.constants.triggerTypes, 'rules', 'generic', 'genericConfig', 'documents', 'category'];
  const data = [...Object.entries(all), ...Object.entries(generic), ...Object.entries(legacy), ...Object.entries(modern)];
  data.forEach(([identifier, value]) => {
    const functionData = {
      source: 'chris-premades',
      identifier
    };
    validKeys.forEach(key => {
      if (value[key] !== undefined) functionData[key] = value[key];
    });
    cat.api.registerFnMacro(functionData);
  });
});
```

The `validKeys` filter strips the CPR-only keys, such as `name`, `version` and `config`, before CAT sees the descriptor.

### Calling CAT from anywhere else

Outside embedded and custom macros, reach CAT through `globalThis.cat`. Its `cat.utils` replaces the v13 global `chrisPremades.utils`.

```js
const item = cat.utils.actorUtils.getItemByIdentifier(actor, 'rage');
```

## 2. Descriptor shape

A descriptor is the object that tells CPR or CAT which handler functions to run, and on which events and passes. The examples below are fragments, so the handler functions they name are not shown.

### v13

In v13, a macro file exported one descriptor per automation. CPR read it by the export name, and midi-qol events were nested under `midi`.

```js
export let lifeTransference = {
  name: 'Life Transference',
  version: '1.1.0',
  rules: 'legacy',            // 'legacy' or 'modern'; custom macros defaulted to 'modern'
  midi: {
    item: [{pass: 'damageRollComplete', macro: damage, priority: 50, activities: ['heal']}],
    actor: [{pass: 'rollFinished', macro: other, priority: 50}]
  },
  combat: [{pass: 'turnStart', macro: turnStart, priority: 50}],
  config: [{value: 'formula', label: '...', type: 'text', default: '1d6', category: 'homebrew'}]
};
```

### v14

In v14, CAT registers the descriptor. This example is written as a custom compendium macro, so it returns an array instead of exporting. `source`, `identifier` and `rules` identify the macro. Every event type is a top-level key, and roll passes replace the `midi` group.

```js
async function damage({workflow}) {
  // ...
}
return [
  {
    source: 'my-homebrew',      // required
    identifier: 'my-feature',   // required
    rules: 'all',               // required: '2014', '2024' or 'all'
    roll: [{pass: 'itemDamageRollComplete', macro: damage, priority: 50}],
    combat: [{pass: 'actorTurnStart', macro: turnStart, priority: 50}]
  }
];
```

- Other valid keys are listed under [Descriptor keys](#descriptor-keys).
- `name`, `version`, `config` and `scales` are not part of a registered macro. CPR's macro files carry them, and CPR passes them to its automation registry separately. CAT ignores them in a custom macro.
- Item config in v14 is an object keyed by name, not an array with a `value` field.
- CAT drops an unknown event type key without an error. `movement:` registers nothing, because the key is `move:` now.

### Descriptor keys

| Key             | Required | Type         | Purpose                                                                                                                                                                                                                                                         |
| --------------- | -------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`        | Yes      | string       | Your module or homebrew id.                                                                                                                                                                                                                                     |
| `identifier`    | Yes      | string       | The macro's identifier. Bindings and lookups match on it.                                                                                                                                                                                                       |
| `rules`         | Yes      | string       | `'2014'`, `'2024'` or `'all'`.                                                                                                                                                                                                                                  |
| `generic`       | No       | boolean      | Lists the macro in the CatKit's Generic Automations tab instead of Registered Macros.                                                                                                                                                                           |
| `documents`     | No       | string array | Generic macros only. The CatKit types that offer the macro: `item`, `activity`, `activeeffect`, `actor`, `token`, `region`, `scene` or `level`. A generic macro without this key appears in no CatKit.                                                          |
| `label`         | No       | string       | Generic macros only. The name shown in the CatKit. Accepts a localization key. Defaults to the identifier.                                                                                                                                                      |
| `category`      | No       | string       | Generic macros only. Groups the macro in the Generic Automations picker.                                                                                                                                                                                        |
| `genericConfig` | No       | object       | Generic macros only. The options the GM sets for each document, keyed by option name. Each option has a `type`, `label` and `default`, plus optional fields such as `hint`, `options` and `category`. Read values with `automationUtils.getGenericConfigValue`. |
| event type keys | No       | array        | One array of macro entries, each with `pass`, `macro` and `priority`, per event type. See [Event type keys](#event-type-keys).                                                                                                                                  |

### Event type keys

| v13 key                   | v14 key                                 |
| ------------------------- | --------------------------------------- |
| `midi.item`, `midi.actor` | `roll`                                  |
| `combat`                  | `combat`                                |
| `effect`                  | `effect`                                |
| `item`                    | `item`                                  |
| `movement`                | `move`                                  |
| `region`                  | `region`                                |
| `template`                | `region` (CAT has no template type)     |
| `check`, `save`, `skill`  | `check`, `save`, `skill`                |
| `toolCheck`               | `tool`                                  |
| `rest`                    | `rest`                                  |
| `time`                    | `time`                                  |
| `aura`                    | `aura` (see the note below)             |
| `death`                   | none                                    |
| none                      | `grapple`, `hitDie`, `summon`, `called` |

v13 aura `create` macros have no direct port. In CAT, an aura is a generic automation you add in the CatKit's Generic Automations tab, and a registered macro can add an `aura` `filter` pass to decide which tokens are inside.

## 3. Pass names

Most v14 passes need a prefix, which says where the macro sits relative to the event.

| Prefix                                                      | Fires for                                                                                       |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `activity`                                                  | the activity that was used                                                                      |
| `item`                                                      | the used item, and any activity on that item                                                    |
| `enchantment`                                               | an enchantment applied to the used item                                                         |
| `actor`                                                     | the actor's own items, activities and effects                                                   |
| `target`                                                    | each target's actor, token and regions                                                          |
| `scene`                                                     | anything on the scene                                                                           |
| `nearby`                                                    | tokens on the scene, filtered by the macro's `distance`, `dispositions` and `disabled` settings |
| `token`, `region`, `level`, `group`, `encounter`, `vehicle` | those documents                                                                                 |

A macro on an effect, item, region or summoner that reacts to its own event uses the bare pass name, such as `created` or `enter`.

v13 midi item macros could list `activities` to filter by activity. v14 has no such filter, so bind the macro to the activity itself and use the `activity` prefix.

### Roll passes (v13 midi)

v13 `midi.item` passes become `item…` or `activity…` passes, and `midi.actor` passes become `actor…` passes. `target…` and `scene…` passes keep their prefixes.

| v13 pass              | v14 pass(es), shown with the `item` prefix                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `preTargeting`        | `itemPreTargeting`                                                                                                           |
| `preItemRoll`         | `itemPreItemRoll`                                                                                                            |
| `preambleComplete`    | `itemTargeting` (edit targets), then `itemPreambleComplete`                                                                  |
| `preAttackRollConfig` | `itemAttackRollConfig`                                                                                                       |
| `postAttackRoll`      | `itemAttackRoll` (edit or re-roll), `itemAttackRollBonuses`, `itemAttackRollMissedBonuses`                                   |
| none                  | `itemBonusAC`, `itemChangeHit` (per target)                                                                                  |
| `attackRollComplete`  | `itemAttackRollComplete`                                                                                                     |
| `savesComplete`       | `itemSavesComplete`                                                                                                          |
| `damageRollComplete`  | `itemDamageRoll` (edit or re-roll), `itemDamageRollBonuses`, `itemDamageRollComplete`                                        |
| `utilityRollComplete` | `itemUtilityRoll`, `itemUtilityRollBonuses`, `itemUtilityRollComplete`                                                       |
| `applyDamage`         | `itemDamage`, `itemDamageBonuses`, `itemDamageFlatReductions`, `itemDamagePercentReductions`, `itemDamageComplete`           |
| `targetApplyDamage`   | `targetDamage`, `targetDamageBonuses`, `targetDamageFlatReductions`, `targetDamagePercentReductions`, `targetDamageComplete` |
| `sceneApplyDamage`    | `sceneDamage` … `sceneDamageComplete`                                                                                        |
| `rollFinished`        | `itemRollFinished`                                                                                                           |
| `onHit`               | `targetOnHit`                                                                                                                |
| none                  | `itemCleanup` (last pass)                                                                                                    |
| none                  | `itemOptionalBonusAttack`, `itemOptionalBonusDamage`                                                                         |

- The `…Damage…` passes run once per target and also receive `targetToken` and `ditem`.
- In the per-target damage passes, `actor` is the attacker and `target` is the creature taking damage.
- v13 `onHit` ran only for hit targets. v14 `onHit` runs for every target, so check `workflow.hitTargets` in the macro.

### Other passes

| Event                    | v13 pass                                                  | v14 pass                                                      |
| ------------------------ | --------------------------------------------------------- | ------------------------------------------------------------- |
| combat                   | `turnStart`, `turnEnd`, `everyTurn`                       | `actorTurnStart`, `actorTurnEnd`, `actorEveryTurn`            |
| combat                   | `turnStartNear`, `turnEndNear`                            | `nearbyTurnStart`, `nearbyTurnEnd`                            |
| combat                   | `combatStart`, `combatEnd`                                | `actorCombatStart`, `actorCombatEnd`                          |
| combat                   | `turnStartSource`, `turnEndSource`                        | none (see [section 5](#expiry-events))                        |
| combat                   | none                                                      | `actorPreInitiative`                                          |
| effect                   | `created`, `deleted`                                      | `created`, `deleted` (on the effect itself)                   |
| effect                   | `preCreateEffect`, `preUpdateEffect`                      | `preCreated`, `preUpdated` (synchronous)                      |
| effect                   | `actorCreated`, `sceneCreated`                            | `actorCreated`, `sceneCreated`                                |
| effect                   | none                                                      | `doCreated`, `doDeleted` (return true to block)               |
| item                     | `created`, `deleted`, `updated`, `equipped`, `unequipped` | same names, on the item itself                                |
| item                     | `actorCreated`, `actorEquipped`, …                        | same names                                                    |
| item                     | `itemMedkit`                                              | `medkit`                                                      |
| item                     | `actorMunch`                                              | `munched`                                                     |
| move                     | `moved`                                                   | `actorMoved`                                                  |
| move                     | `movedScene`                                              | `sceneMoved`                                                  |
| move                     | `movedNear`                                               | `nearbyMoved`                                                 |
| region                   | `enter`, `left`, `stay`, `passedThrough`                  | same names, on the region itself                              |
| rest                     | `short`, `long`                                           | `actorShort`, `actorLong`                                     |
| check, save, skill, tool | `situational`, `context`, `bonus`, `post`                 | `actorSituational`, `actorContext`, `actorBonus`, `actorPost` |
| check, save, skill, tool | `sceneSituational`                                        | `sceneSituational`                                            |
| save                     | `targetSituational`                                       | `actorTargetSituational`                                      |
| time                     | `timeUpdated`                                             | `actorTimeUpdated`                                            |

CAT's wiki lists every pass, with a description, under Events.

### Priority

Lower priority runs first, and the default is 50. v13 ran item macros before actor macros, but v14 sorts them all into one list. To keep the old order, give actor-side bonuses a higher number, such as 250.

## 4. Handler arguments

### v13

```js
async function damage({trigger, workflow, ditem}) {
  const item = trigger.entity;
  const castLevel = trigger.castData.castLevel;
}
```

### v14

The handler receives the trigger itself as its scope.

```js
async function damage({document, workflow, activity, item, actor, token, castData, targetToken, ditem}) {
  // document is what v13 called trigger.entity
}
```

| Key                                                 | Contents                                                                                                       |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `document`                                          | The item, activity, effect, region or actor the macro is bound to.                                             |
| `actor`, `token`, `scene`, `regions`, `level`       | The actor the event belongs to, and where its token is. `token` is a `TokenDocument`, not a placeable `Token`. |
| `castData`                                          | `castLevel` and `saveDC`. Present even when the trigger is not a spell.                                        |
| `workflow`, `activity`, `item`                      | Roll passes only.                                                                                              |
| `targetToken`, `ditem`                              | Per-target damage passes only.                                                                                 |
| `sourceToken`                                       | `target…` passes only. It is the target's token.                                                               |
| `combat`, `combatant`, `round`, `turn`, `previous…` | Combat passes only.                                                                                            |
| `options`, `updates`                                | Effect, item and region passes, when the hook provides them.                                                   |

In midi-qol for v14, `workflow.targets`, `workflow.hitTargets` and `workflow.failedSaves` are sets of token documents. Use `.count` for the number of tokens and `.documents` for an array of `TokenDocument`s. `workflow.token` is still a placeable, so pass `workflow.token.document` to CAT helpers.

To see the real scope in game, open CAT Settings > Development Tools and turn on Display Event Data. The console then prints the scope for each event. You can also put `console.log(arguments)` inside the macro.

### Return values end the pass

CAT stops a pass at the first macro that returns a truthy value. That is how `preTargeting`, `preItemRoll`, `preambleComplete`, `doCreated` and `preTeleport` cancel. In any other pass, a truthy return quietly skips every later macro.

```js
// Wrong: deleteDocument returns the document, which ends the pass
return await documentUtils.deleteDocument(effect);

// Right
await documentUtils.deleteDocument(effect);
return;
```

Return a value only when the pass expects one.

## 5. Effect data in v14

Foundry v14 changed the ActiveEffect schema.

### Changes

Changes moved to `system.changes`, and each one has a string `type` in place of the numeric `mode`.

```js
// v13
changes: [{key: 'system.attributes.ac.bonus', mode: 2, value: '2', priority: 20}]

// v14
system: {changes: [{key: 'system.attributes.ac.bonus', type: 'add', value: '2', priority: 20}]}
```

| v13 `mode` | v14 `type`  |
| ---------- | ----------- |
| 0          | `custom`    |
| 1          | `multiply`  |
| 2          | `add`       |
| 3          | `downgrade` |
| 4          | `upgrade`   |
| 5          | `override`  |

Foundry migrates old data and logs a deprecation warning when code reads `mode`.

### Duration

Duration is `{value, units}`, where `units` is `seconds`, `minutes`, `hours`, `days`, `months`, `years`, `rounds` or `turns`. `duration.seconds`, `duration.rounds` and `duration.turns` are read-only shims that log a warning, and writing `duration.seconds` throws.

```js
// v13
duration: {seconds: 60}

// v14
duration: {value: 1, units: 'minutes'}
```

### Expiry events

`duration.expiry` replaces the turn-based special durations. Foundry accepts `turnStart`, `turnEnd`, `roundStart`, `roundEnd`, `combatStart` and `combatEnd`, and the system adds `sourceStart`, `sourceEnd`, `targetStart` and `targetEnd`.

DAE no longer offers `turnStart`, `turnEnd`, `turnStartSource` or `turnEndSource` as special durations. It converts them on creation to `targetStart`, `targetEnd`, `sourceStart` and `sourceEnd`, but new code should write the expiry directly.

```js
duration: {value: null, expiry: 'sourceStart'}
```

### Other special durations

Pass any other special durations to `effectUtils.createEffects` as `specialDuration`. CAT writes the keys DAE knows to `flags.dae.specialDuration` and the rest to `flags.cat.specialDuration`.

```js
await effectUtils.createEffects(actor, [effectData], {specialDuration: ['isDamaged', 'damagedByEnemy']});
```

### Origin

The system records where an applied effect came from in `system.origin`, with `activity`, `item`, `actor`, `effect` and `message` entries. An applied effect's `origin` can point at the source effect instead of the item, so `effect.origin === item.uuid` is not a reliable check. Call `effectUtils.getOriginActivity(effect)` or `effectUtils.getOriginActivitySync(effect)` and read `.item` or `.actor` from the result.

### Attaching macros to an effect you create

v13 used `effectUtils.addMacro(effectData, 'midi.actor', ['blightDamage'])`. In v14, pass macro groups to `createEffects` or `dataUtils.buildEffectData`.

```js
await effectUtils.createEffects(target.actor, [effectData], {
  macros: [{type: 'roll', macros: [{source: 'my-homebrew', rules: 'all', identifier: 'my-effect-macro'}]}]
});
```

## 6. Utility renames

The utilities that came from CPR in v13 now come from CAT. Embedded and custom macros use the bare names, and other code uses `cat.utils.<name>`. Many functions kept their names. The table covers the most-used v13 calls.

| v13                                                                                                                         | v14                                                                   | Notes                                                          |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| `itemUtils.getConfig(item, key)`                                                                                            | `automationUtils.getConfigValue(item, key)`                           | Reads `flags.cat.config`, then the registered default.         |
| `itemUtils.getGenericFeatureConfig`                                                                                         | `automationUtils.getGenericConfigValue(doc, source, identifier, key)` |                                                                |
| `genericUtils.update`                                                                                                       | `documentUtils.update`                                                | Routes through a GM when needed.                               |
| `genericUtils.setFlag`                                                                                                      | `documentUtils.setFlag`                                               |                                                                |
| `genericUtils.remove`                                                                                                       | `documentUtils.deleteDocument`                                        |                                                                |
| `genericUtils.createEmbeddedDocuments`                                                                                      | `documentUtils.createEmbeddedDocuments`                               |                                                                |
| `genericUtils.translate`, `genericUtils.format`                                                                             | `_loc(key, data)`                                                     | Foundry v14 global.                                            |
| `genericUtils.notify(msg, type)`                                                                                            | `genericUtils.notify(msg, {type, format, localize})`                  | Options object.                                                |
| `genericUtils.getIdentifier`, `activityUtils.getIdentifier`                                                                 | `documentUtils.getIdentifier`                                         |                                                                |
| `genericUtils.getRules`                                                                                                     | `documentUtils.getRules`                                              | Returns `'2014'` or `'2024'`.                                  |
| `genericUtils.setProperty`, `duplicate`, `sleep`                                                                            | same                                                                  |                                                                |
| `effectUtils.createEffect(entity, data, options)`                                                                           | `effectUtils.createEffects(document, [data], options)`                | Takes an array.                                                |
| `effectUtils.addMacro`                                                                                                      | `createEffects(..., {macros})`                                        | See [section 5](#attaching-macros-to-an-effect-you-create).    |
| `effectUtils.getEffectByIdentifier`                                                                                         | `actorUtils.getEffectByIdentifier`                                    | Also on `documentUtils`.                                       |
| `effectUtils.getAllEffectsByIdentifier`                                                                                     | `actorUtils.getEffectByIdentifier(actor, id, {multiple: true})`       |                                                                |
| `effectUtils.getEffectByStatusID`                                                                                           | `actorUtils.getEffectByStatusID`                                      |                                                                |
| `effectUtils.getOriginItem`                                                                                                 | removed                                                               | Call `effectUtils.getOriginActivity(effect)` and read `.item`. |
| `effectUtils.getConcentrationEffect`                                                                                        | same                                                                  |                                                                |
| `itemUtils.getItemByIdentifier`                                                                                             | `actorUtils.getItemByIdentifier`                                      |                                                                |
| `activityUtils.getActivityByIdentifier`                                                                                     | `itemUtils.getActivityByIdentifier`                                   | No `{strict}` option.                                          |
| `activityUtils.withChangedDamage`                                                                                           | `activityUtils.getDamageModifiedActivityData`                         |                                                                |
| `itemUtils.convertDuration`                                                                                                 | `activityUtils.getEffectDuration(activity)`                           | Returns `{value, units, ...}`.                                 |
| `itemUtils.fixScales`                                                                                                       | `automationUtils.updateScales`                                        |                                                                |
| `compendiumUtils.getItemFromCompendium(key, name)`                                                                          | `compendiumUtils.getDocumentByIdentifier(packId, identifier)`         | Looks up by identifier.                                        |
| `socketUtils.firstOwner`, `socketUtils.gmID`                                                                                | `queryUtils.firstOwner`, `queryUtils.gmID`                            | `socketUtils` is gone.                                         |
| `combatUtils.perTurnCheck`                                                                                                  | `combatUtils.isStampedThisTurn(stamps, tokenId, combatData)`          | Different arguments. The macro stores the stamps array.        |
| `combatUtils.setTurnCheck`                                                                                                  | `combatUtils.addTurnStamp(stamps, tokenId, combatData)`               | Returns a new array to save.                                   |
| `combatUtils.inCombat`                                                                                                      | removed                                                               | Read `tokenUtils.getCombatData(token).inCombat`.               |
| `tokenUtils.findNearby(token, range, disposition, options)`                                                                 | `tokenUtils.findNearby(tokenDocument, range, {disposition, ...})`     | Disposition moved into options.                                |
| `tokenUtils.pushToken(source, target, distance)`                                                                            | `tokenUtils.slideToken(target, {sourceToken, distance})`              |                                                                |
| `actorUtils.getCRFromProf`                                                                                                  | `actorUtils.getCR(actor)`                                             |                                                                |
| `workflowUtils.getCastLevel`                                                                                                | same                                                                  | Or read `castData.castLevel` from the scope.                   |
| `workflowUtils.syntheticItemRoll`, `syntheticActivityRoll`, `completeItemUse`, `bonusDamage`, `isAttackType`, `applyDamage` | same                                                                  | Pass `TokenDocument`s.                                         |
| `dialogUtils.confirm`, `buttonDialog`, `selectTargetDialog`, `selectDocumentDialog`                                         | same                                                                  |                                                                |
| `templateUtils`                                                                                                             | `regionUtils`                                                         |                                                                |
| `macroUtils`, `spellUtils`, `thirdPartyUtils`                                                                               | none                                                                  |                                                                |

Where v13 helpers took `Token` placeables, v14 helpers take `TokenDocument`s. CAT's wiki has a page for each utility module, with signatures and examples.

## 7. Examples

### Life Transference (roll pass, damage bonus)

v13:

```js
async function damage({workflow}) {
  if (workflow.targets.size !== 1) return;
  let damageFormula = (workflowUtils.getCastLevel(workflow) + 1) + 'd8[necrotic]';
  let damageRoll = await new CONFIG.Dice.DamageRoll(damageFormula, {}, {type: 'necrotic'}).evaluate();
  damageRoll.toMessage({rollMode: 'roll', speaker: workflow.chatCard.speaker, flavor: workflow.item.name});
  await workflowUtils.applyDamage([workflow.token], damageRoll.total, 'none');
  let healing = damageRoll.total * 2;
  await workflowUtils.bonusDamage(workflow, healing + '[healing]', {damageType: 'healing'});
}
export let lifeTransference = {
  name: 'Life Transference',
  version: '1.1.0',
  midi: {
    item: [{pass: 'damageRollComplete', macro: damage, priority: 50}]
  }
};
```

v14:

```js
async function transfer({workflow}) {
  if (workflow.targets.count !== 1 || !workflow.token) return;
  const roll = await rollUtils.damageRoll((workflowUtils.getCastLevel(workflow) + 1) + 'd8', workflow.item, {type: 'necrotic'});
  await roll.toMessage({speaker: ChatMessage.implementation.getSpeaker({token: workflow.token.document}), flavor: workflow.item.name});
  await workflowUtils.applyDamage([workflow.token.document], roll.total, 'none');
  await workflowUtils.bonusDamage(workflow, String(roll.total * 2), {damageType: 'healing'});
}
export const lifeTransference = {
  name: 'Life Transference',
  version: '2.1.3',
  rules: '2014',
  roll: [
    {pass: 'itemDamageRollComplete', macro: transfer, priority: 50}
  ]
};
```

- `midi.item` became `roll`, and the pass gained the `item` prefix.
- `workflow.targets.size` became `.count`.
- `applyDamage` takes `workflow.token.document`.
- `rules` is set explicitly.
- The roll comes from `rollUtils.damageRoll`.

### Dread Ambusher (combat turn start)

v13:

```js
async function turnStart({trigger: {entity: item}}) {
  if (game.combat.round !== 1) return;
  await workflowUtils.completeItemUse(item);
}
export let dreadAmbusher = {
  name: 'Dread Ambusher',
  version: '1.3.20',
  combat: [{pass: 'turnStart', macro: turnStart, priority: 50}]
};
```

v14:

```js
async function turnStart({document: item, round}) {
  if (round !== 1) return;
  await workflowUtils.completeItemUse(item);
}
export const dreadAmbusher = {
  name: 'Dread Ambusher',
  version: '2.1.8',
  rules: '2014',
  combat: [{pass: 'actorTurnStart', macro: turnStart, priority: 50}]
};
```

- `trigger.entity` became `document`.
- The combat scope supplies `round`, so the macro no longer reads `game.combat`.
- `turnStart` became `actorTurnStart`.

### Dread Ambusher as a custom macro

In a CAT macro compendium, return the descriptor instead of exporting it. Add `source` and `identifier`, and leave out `name` and `version`.

```js
async function turnStart({document: item, round}) {
  if (round !== 1) return;
  await workflowUtils.completeItemUse(item);
}
return [
  {
    source: 'my-homebrew',
    identifier: 'my-dread-ambusher',
    rules: 'all',
    combat: [{pass: 'actorTurnStart', macro: turnStart, priority: 50}]
  }
];
```

Then open the CatKit on the item, go to Registered Macros, and pick `my-dread-ambusher`.

## 8. Troubleshooting

### Where errors show

- The CAT Troubleshooter opens from CAT's module settings.
- Its Logs section groups errors by store: macro errors, embedded macro errors, registration errors and attribute errors. Each entry shows a count and the last message.
- The same section lists recent warnings and errors as they happen.
- Each macro error also prints to the browser console with the macro's source, identifier and rules.
- A custom macro that fails to register whispers a "CAT Custom Macros" chat card to GMs. The card links to the macro.
- CAT Settings > Development Tools > Display Debug Logs prints every event, pass and macro CAT runs.
- Export Troubleshooter saves a report to share on the Coven's Discord.

### Common mistakes

| Symptom                                              | Cause                                                                                                                                                                 | Fix                                                                               |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| The macro never runs.                                | The prefix does not match where the macro is bound. `item…` and `activity…` passes only apply to the item being used, so they never fire from an effect on the actor. | Use an `actor…` pass.                                                             |
| The macro runs on every roll.                        | An `actor…` pass on an item fires for every roll the actor makes, including rolls of other items.                                                                     | Use an `item…` or `activity…` pass.                                               |
| The macro runs, but later macros in the pass do not. | The handler returned a truthy value.                                                                                                                                  | Return nothing. See [section 4](#return-values-end-the-pass).                     |
| CAT ignores an event group.                          | The key is misspelled or uses a v13 name, such as `midi` or `movement`.                                                                                               | Use the v14 key from [section 2](#event-type-keys).                               |
| Registration fails.                                  | `source`, `identifier` or `rules` is missing, or `rules` is `'legacy'` or `'modern'`.                                                                                 | Add the missing key, or set `rules` to `'2014'`, `'2024'` or `'all'`.             |
| A lookup returns `undefined`.                        | The identifier does not match exactly. CAT does not read `flags['chris-premades'].info.identifier`.                                                                   | Items use the kebab-case `system.identifier`. Effects use `flags.cat.identifier`. |
| A helper throws when given a token.                  | The macro passed a placeable `Token`. CAT helpers expect a `TokenDocument`.                                                                                           | Pass the token's document, such as `workflow.token.document`.                     |
| An effect has no duration.                           | It still sets `duration.seconds` or `duration.rounds`.                                                                                                                | Use `{value, units}`.                                                             |
| A config value is `undefined`.                       | A custom macro is not a registered automation, so it has no default.                                                                                                  | Read your own flag, or provide a fallback.                                        |
| `onHit` fires on misses.                             | v14 `onHit` runs for every target.                                                                                                                                    | Check `workflow.hitTargets`.                                                      |
