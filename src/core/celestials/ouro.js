import wordShift from "../word-shift";

const titleWords = ["Infinity", "Numbers", "Magnitude", "Madness"];
const titleChangeDuration = 1400;

export const Ouro = {
  symbol: "<i class='fas fa-sync-alt'></i>",
  displayName: "Ouro",
  possessiveName: "Ouro's",

  get loops() {
    return player.celestials.ouro.loops;
  },

  hasLoopAchievement(number) {
    return this.loops >= number;
  },

  get hasLoopGlyph() {
    return this.hasLoopAchievement(8);
  },

  get isLoopGlyphEquipped() {
    return player.reality.glyphs.active.some(glyph => glyph?.type === "loop");
  },

  get savedEternities() {
    return player.celestials.ouro.savedEternities || 0;
  },

  get multiplier() {
    return new Decimal(this.isLoopGlyphEquipped ? 3 : 2).pow(this.loops);
  },

  get multiplierNumber() {
    return Math.min(this.multiplier.toNumber(), 1e300);
  },

  get isUnlocked() {
    return this.loops > 0;
  },

  get titleSuffix() {
    const state = player.celestials.ouro;
    const newWord = titleWords[state.titleIndex] || titleWords[0];
    if (state.titleChangePending) {
      state.titleChangedAt = Date.now();
      state.titleChangePending = false;
    }
    if (!state.titleChangedAt || state.previousTitleIndex === state.titleIndex) return newWord;

    const elapsed = Date.now() - state.titleChangedAt;
    if (elapsed >= titleChangeDuration) return newWord;

    const progress = Math.clamp(elapsed / titleChangeDuration, 0, 1);
    const oldWord = titleWords[state.previousTitleIndex] || newWord;
    const blendedWord = wordShift.blendWords(oldWord, newWord, progress);
    return wordShift.randomCrossWords(blendedWord, 0.85 * Math.sin(Math.PI * progress));
  },

  get title() {
    return `Ouro, Celestial of ${this.titleSuffix}`;
  },

  // Resolve Quotes lazily. This module is imported by Celestial Navigation
  // while GameDatabase is still being initialized, so importing Quotes here
  // would create a circular-initialization error.
  get quotes() {
    return Quotes.ouro;
  }
};
