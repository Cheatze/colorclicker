<script setup lang="ts">
import { computed } from 'vue'
import AutoClickerStatus from './components/AutoClickerStatus.vue'
import ClickButton from './components/ClickButton.vue'
import Rainbow from './components/Rainbow.vue'
import ScoreDisplay from './components/ScoreDisplay.vue'
import UpgradeList from './components/UpgradeList.vue'
import { AUTO_CLICKER_ID, useGameState } from './composables/useGameState'

const { state, click, buyUpgrade, resetGame } = useGameState()

const autoClickerLevel = computed(
  () => state.upgrades.find((upgrade) => upgrade.id === AUTO_CLICKER_ID)?.level ?? 0,
)

function handleReset() {
  if (window.confirm('Reset all progress?')) {
    resetGame()
  }
}
</script>

<template>
  <main class="game">
    <header class="game-header">
      <h1>Rainbow Clicker</h1>
      <p class="tagline">Click, upgrade, and grow your rainbow.</p>
    </header>

    <section class="panel">
      <h2>Click</h2>
      <div class="click-area">
        <ScoreDisplay :points="state.points" />
        <ClickButton @click="click" />
      </div>
    </section>

    <section class="panel">
      <h2>Upgrades</h2>
      <div class="auto-status">
        <AutoClickerStatus
          :level="autoClickerLevel"
          :points-per-second="state.pointsPerSecond"
        />
      </div>
      <UpgradeList
        :upgrades="state.upgrades"
        :points="state.points"
        @buy="buyUpgrade"
      />
    </section>

    <section class="panel">
      <h2>Rainbow</h2>
      <Rainbow :colors="state.rainbowColors" />
    </section>

    <footer class="game-footer">
      <button type="button" class="reset-button" @click="handleReset">
        Reset game
      </button>
    </footer>
  </main>
</template>

<style scoped>
.game {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 48px 32px;
  box-sizing: border-box;
  text-align: left;
}

.game-header {
  text-align: center;
}

.game-header h1 {
  margin: 0 0 8px;
}

.tagline {
  color: var(--text);
}

.panel {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  background: var(--bg);
}

.panel h2 {
  margin-top: 0;
}

.click-area {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auto-status {
  margin-bottom: 16px;
}

.game-footer {
  display: flex;
  justify-content: center;
  padding-bottom: 16px;
}

.reset-button {
  padding: 8px 18px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.reset-button:hover {
  border-color: var(--accent);
  color: var(--text-h);
}

.reset-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 640px) {
  .game {
    padding: 24px 16px;
  }
}
</style>
