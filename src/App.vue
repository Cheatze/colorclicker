<script setup lang="ts">
import ClickButton from './components/ClickButton.vue'
import ScoreDisplay from './components/ScoreDisplay.vue'
import { useGameState } from './composables/useGameState'

const { state, click } = useGameState()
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
      <p class="placeholder">Upgrades coming soon.</p>
    </section>

    <section class="panel">
      <h2>Rainbow</h2>
      <p class="placeholder">Your rainbow will appear here.</p>
    </section>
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

.placeholder {
  opacity: 0.7;
}

@media (max-width: 640px) {
  .game {
    padding: 24px 16px;
  }
}
</style>
