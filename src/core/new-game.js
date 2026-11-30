import * as ADNotations from "@antimatter-dimensions/notations";

export const NG = {
  startNewGame() {
    GameEnd.creditsClosed = false;
    GameEnd.creditsEverClosed = false;
    player.isGameEnd = false;
    // We set this ASAP so that the AD tab is immediately recreated without END formatting, and any lag which could
    // happen is instead hidden by the overlay from the credits rollback
    player.celestials.pelle.doomed = false;

    // This is where we "confirm" a speedrun as completed and store all its information into the previous run prop
    // before resetting everything.
    const speedrun = player.speedrun;
    if (speedrun.isActive) {
      player.speedrun.previousRuns[player.records.fullGameCompletions + 1] = {
        isSegmented: speedrun.isSegmented,
        usedSTD: speedrun.usedSTD,
        startDate: speedrun.startDate,
        name: speedrun.name,
        offlineTimeUsed: speedrun.offlineTimeUsed,
        records: [...speedrun.records],
        achievementTimes: JSON.parse(JSON.stringify(speedrun.achievementTimes)),
        seedSelection: speedrun.seedSelection,
        initialSeed: speedrun.initialSeed,
      };

      // For the sake of keeping a bounded savefile size, we only keep a queue of the last 100 full runs. The earliest
      // this will feasibly become an issue from nonstop speedruns is around 2030; I guess we can revisit it at that
      // point if we really need to, but I suspect this limit should be high enough
      const prevRunIndices = Object.keys(speedrun.previousRuns).map(k => Number(k));
      if (prevRunIndices.length > 100) player.speedrun.previousRuns[prevRunIndices.min()] = undefined;
    }

    // A completed run starts the next Loop. An equipped Loop Glyph grants one additional Loop.
    const nextLoops = player.celestials.ouro.loops + 1 + (Ouro.isLoopGlyphEquipped ? 1 : 0);
    if (nextLoops >= 3) {
      player.celestials.ouro.savedEternities = Math.max(
        player.celestials.ouro.savedEternities || 0,
        Currency.eternities.value.toNumber()
      );
    }
    const previousTitleIndex = player.celestials.ouro.titleIndex;
    player.celestials.ouro.loops = nextLoops;
    player.celestials.ouro.previousTitleIndex = previousTitleIndex;
    player.celestials.ouro.titleIndex = Math.min(nextLoops - 1, 3);
    player.celestials.ouro.titleChangedAt = 0;
    player.celestials.ouro.titleChangePending = player.celestials.ouro.titleIndex !== previousTitleIndex;

    // Modify beaten-game quantities before doing a carryover reset
    player.records.fullGameCompletions++;
    GlyphAppearanceHandler.unlockSet();
    this.restartWithCarryover();
    if (nextLoops === 1) setTimeout(() => Quotes.ouro.initial.show(), 3000);

    // The ending animation ends at 12.5, although the value continues to increase after that. We set it to a bit above
    // 12.5 when we start the rollback animation to hide some of the unavoidable lag from all the reset functions
    GameEnd.removeAdditionalEnd = true;
    GameEnd.additionalEnd = 15;
    // Without the delay, this causes the saving (and its notification) to occur during the credits rollback
    setTimeout(() => GameStorage.save(), 10000);
  },

  // Reset the game, but carry over some post-completion stats. We also call this when starting a speedrun, so make sure
  // any stats which are updated due to completion happen in startNewGame() instead of in here
  restartWithCarryover() {
    const backUpOptions = JSON.stringify(player.options);
    // This can't be JSONed as it contains sets
    const secretUnlocks = player.secretUnlocks;
    // We don't backup the whole player.reality.automator object because it contains "state",
    // which could lead to some edge cases where it starts when it shouldn't (ie before it's unlocked)
    // It's easier to do something like this to avoid it entirely.
    const automatorConstants = JSON.stringify(player.reality.automator.constants);
    const automatorConstantSort = JSON.stringify(player.reality.automator.constantSortOrder);
    const automatorScripts = JSON.stringify(player.reality.automator.scripts);
    const fullCompletions = player.records.fullGameCompletions;
    const fullTimePlayed = player.records.previousRunRealTime + player.records.realTimePlayed;
    const glyphCosmetics = JSON.stringify(player.reality.glyphs.cosmetics);
    const speedrunRecords = JSON.stringify(player.speedrun.previousRuns);
    const hasSpeedrun = player.speedrun.isUnlocked;
    const ouroState = JSON.stringify(player.celestials.ouro);
    const presets = JSON.stringify(player.timestudy.presets);
    const autoAchieve = player.reality.autoAchieve;
    const achTimer = player.reality.achTimer;
    const autoEC = player.reality.autoEC;
    const lastAutoEC = player.reality.lastAutoEC;
    const companions = JSON.stringify(Glyphs.allGlyphs.filter(g => g.type === "companion"));
    Modal.hideAll();
    Quote.clearAll();
    GameStorage.hardReset();
    player.options = JSON.parse(backUpOptions);
    // We need to force this one to be true because otherwise the player will be unable to select their glyphs
    // until they can auto-reality
    player.options.confirmations.glyphSelection = true;
    player.secretUnlocks = secretUnlocks;
    player.reality.automator.constants = JSON.parse(automatorConstants);
    player.reality.automator.constantSortOrder = JSON.parse(automatorConstantSort);
    player.reality.automator.scripts = JSON.parse(automatorScripts);
    player.records.fullGameCompletions = fullCompletions;
    player.records.previousRunRealTime = fullTimePlayed;
    ui.view.newUI = player.options.newUI;
    ui.view.news = player.options.news.enabled;
    player.reality.glyphs.cosmetics = JSON.parse(glyphCosmetics);
    player.speedrun.previousRuns = JSON.parse(speedrunRecords);
    player.speedrun.isUnlocked = hasSpeedrun;
    player.celestials.ouro = JSON.parse(ouroState);
    Achievements._power.invalidate();
    player.timestudy.presets = JSON.parse(presets);

    if (Ouro.hasLoopAchievement(2)) {
      player.reality.automator.forceUnlock = true;
      Achievement(142).unlock(true);
    }
    if (Ouro.hasLoopAchievement(4)) {
      player.reality.autoAchieve = autoAchieve;
      player.reality.achTimer = achTimer;
    }
    if (Ouro.hasLoopAchievement(7)) {
      player.reality.autoEC = autoEC;
      player.reality.lastAutoEC = lastAutoEC;
    }
    if (Ouro.hasLoopGlyph) {
      Glyphs.addToInventory({
        id: undefined,
        idx: null,
        type: "loop",
        strength: 1,
        level: 1,
        rawLevel: 1,
        effects: (1 << 28) | (1 << 29) | (1 << 30) | (1 << 31)
      });
    }

    JSON.parse(companions).forEach(g => {
      Glyphs.addToInventory(g);
    });
    if (Ouro.hasLoopAchievement(8)) {
      Tab.reality.show(true, Tab.reality.glyphs);
    } else if (Ouro.hasLoopAchievement(3)) {
      Tab.eternity.show(true, Tab.eternity.milestones);
    }
    Themes.find(Theme.currentName()).set();
    Notations.all.find(n => n.name === player.options.notation).setAsCurrent();
    ADNotations.Settings.exponentCommas.min = 10 ** player.options.notationDigits.comma;
    ADNotations.Settings.exponentCommas.max = 10 ** player.options.notationDigits.notation;
    player.lastUpdate = Date.now();
  }
};
