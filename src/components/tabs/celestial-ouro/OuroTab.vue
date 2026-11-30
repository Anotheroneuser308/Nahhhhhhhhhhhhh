<script>
import CelestialQuoteHistory from "@/components/CelestialQuoteHistory";

export default {
  name: "OuroTab",
  components: {
    CelestialQuoteHistory
  },
  data() {
    return {
      title: "Ouro, Celestial of Infinity",
      loops: 0,
      multiplier: "×1",
      loopMultiplier: 2,
      canTalk: false,
      loopGlyphUnlocked: false,
      loopGlyphEquipped: false
    };
  },
  methods: {
    update() {
      this.title = Ouro.title;
      this.loops = Ouro.loops;
      this.multiplier = formatX(Ouro.multiplier);
      this.loopMultiplier = Ouro.isLoopGlyphEquipped ? 3 : 2;
      this.loopGlyphUnlocked = Ouro.hasLoopGlyph;
      this.loopGlyphEquipped = Ouro.isLoopGlyphEquipped;
      this.canTalk = Quotes.ouro.all.some(quote =>
        quote !== Quotes.ouro.initial && !quote.isUnlocked && quote.requirement);
    },
    talkToOuro() {
      const nextQuote = Quotes.ouro.all.find(quote =>
        quote !== Quotes.ouro.initial && !quote.isUnlocked && quote.requirement);
      if (nextQuote) nextQuote.show();
      this.update();
    }
  }
};
</script>

<template>
  <div class="l-ouro-celestial-tab">
    <CelestialQuoteHistory celestial="ouro" />
    <div class="c-ouro-panel">
      <h2>{{ title }}</h2>
      <div class="c-ouro-panel__stat">
        {{ formatInt(loops) }} Loops
      </div>
      <div class="c-ouro-panel__stat">
        Global multiplier: {{ multiplier }}
      </div>
      <p>
        Each Loop increases this multiplier by ×{{ loopMultiplier }}.
      </p>
      <button
        v-if="canTalk"
        class="c-ouro-talk-button"
        @click="talkToOuro"
      >
        Talk to Ouro
      </button>
      <div
        v-if="loopGlyphUnlocked"
        class="c-ouro-glyph-info"
      >
        Loop Glyph unlocked — Level 1.
        <span v-if="loopGlyphEquipped">The Loop Glyph is equipped.</span>
        <span v-else>Equip it in the Reality tab to activate its effects.</span>
      </div>
      <div class="c-ouro-effects">
        <div>Antimatter Dimensions</div>
        <div>Base Tickspeed Power</div>
        <div>Antimatter production</div>
        <div>Game speed</div>
        <div>Infinity Points, Infinities, and Infinity Power</div>
        <div>Eternity Points and Eternities</div>
        <div>Dilated Time and Tachyon Particles</div>
        <div>Reality Machines and Imaginary Machines</div>
        <div>Perk Points and Relic Shards</div>
        <div>Glyph Sacrifice</div>
        <div>Ra Memories, Memory Chunks, and Alchemy resources</div>
        <div>Lai'tela's Dark Matter, Dark Energy, and Singularities</div>
        <div>Remnants and Reality Shards</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.l-ouro-celestial-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  color: var(--color-ouro--base);
}

.c-ouro-panel {
  width: min(95%, 75rem);
  padding: 1.5rem;
  color: var(--color-ouro--base);
  background: #111;
  border: var(--var-border-width, 0.2rem) solid var(--color-ouro--base);
  border-radius: var(--var-border-radius, 0.5rem);
  font-family: Typewriter;
}

.c-ouro-panel h2 {
  margin-top: 0;
  font-size: 2.4rem;
}

.c-ouro-panel__stat {
  margin: 0.8rem 0;
  font-size: 2rem;
}

.c-ouro-talk-button {
  margin: 0.8rem 0 1.2rem;
  padding: 0.6rem 1.2rem;
  border: var(--var-border-width, 0.2rem) solid var(--color-ouro--base);
  border-radius: var(--var-border-radius, 0.5rem);
  color: var(--color-text);
  background: var(--color-base);
  font-family: Typewriter;
  cursor: pointer;
}

.c-ouro-talk-button:hover {
  color: var(--color-text-inverted);
  background: var(--color-ouro--base);
}

.c-ouro-glyph-info {
  margin: 0.8rem 0 1.2rem;
  padding: 0.8rem;
  border: 0.1rem solid var(--color-ouro--base);
  border-radius: var(--var-border-radius, 0.5rem);
}

.c-ouro-effects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
  gap: 0.5rem 2rem;
  text-align: left;
}
</style>
