<script>
const names = [
  "First Loop",
  "Second Loop",
  "Third Loop",
  "Fourth Loop",
  "Fifth Loop",
  "Sixth Loop",
  "Seventh Loop",
  "Eighth Loop"
];

const rewards = [
  "Achievement power is multiplied by 2.",
  "The Automator and its unlock achievement are preserved after a Loop.",
  "Eternity Milestones are preserved, and the Eternity tab remains open after a Loop.",
  "Auto Achievements are preserved and complete one achievement every 120 real-time minutes.",
  "Passively generate 1% of the Infinity Points you would gain from an Infinity reset per second.",
  "Passively generate 1% of the Eternity Points you would gain from an Eternity reset per second.",
  "Eternity Challenges are automatically completed every 120 real-time minutes.",
  "Unlock the Loop Glyph, keep the Reality tab open, and allow one equipped Glyph."
];

export default {
  name: "LoopAchievement",
  props: {
    number: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      isUnlocked: false,
      isMouseOver: false
    };
  },
  computed: {
    achievementName() {
      return names[this.number - 1];
    },
    description() {
      return `Reach ${formatInt(this.number)} Loop${this.number === 1 ? "" : "s"}.`;
    },
    reward() {
      return rewards[this.number - 1];
    }
  },
  methods: {
    update() {
      this.isUnlocked = Ouro.hasLoopAchievement(this.number);
    },
    onMouseEnter() {
      this.isMouseOver = true;
    },
    onMouseLeave() {
      this.isMouseOver = false;
    }
  }
};
</script>

<template>
  <div
    class="o-achievement c-loop-achievement"
    :class="{ 'o-achievement--unlocked': isUnlocked, 'c-loop-achievement--locked': !isUnlocked }"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <div class="c-loop-achievement__icon">
      <i class="fas fa-sync-alt" />
    </div>
    <div class="c-loop-achievement__label">
      {{ achievementName }}
    </div>
    <div
      v-if="isUnlocked"
      class="o-achievement__indicator"
    >
      <i class="fas fa-check" />
    </div>
    <div class="o-achievement__tooltip">
      <template v-if="isMouseOver">
        <div class="o-achievement__tooltip__name">
          {{ achievementName }}
        </div>
        <div class="o-achievement__tooltip__description">
          {{ description }}
        </div>
        <div class="o-achievement__tooltip__reward">
          Reward: {{ reward }}
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.c-loop-achievement {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-image: none !important;
  color: white;
}

.c-loop-achievement--locked {
  background-color: #49394f;
  border-color: #80678b;
}

.c-loop-achievement__icon {
  margin-bottom: 0.6rem;
  color: var(--color-ouro--base, #b78aff);
  font-size: 3.5rem;
  text-shadow: 0 0 1.2rem currentColor;
}

.c-loop-achievement--unlocked .c-loop-achievement__icon {
  color: white;
}

.c-loop-achievement__label {
  max-width: 100%;
  padding: 0 0.3rem;
  font-size: 1.25rem;
  font-weight: bold;
  line-height: 1.3;
  text-align: center;
}
</style>
