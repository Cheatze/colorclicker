<script setup lang="ts">
import type { Upgrade } from '../types'

defineProps<{
  upgrade: Upgrade
  cost: number
  affordable: boolean
}>()

const emit = defineEmits<{ buy: [] }>()
</script>

<template>
  <article class="upgrade-card" :class="{ 'is-locked': !affordable }">
    <div class="upgrade-info">
      <h3 class="name">{{ upgrade.name }}</h3>
      <p class="description">{{ upgrade.description }}</p>
      <p class="level">Level {{ upgrade.level }}</p>
    </div>

    <button
      type="button"
      class="buy-button"
      :disabled="!affordable"
      @click="emit('buy')"
    >
      Buy · {{ cost.toLocaleString() }}
    </button>
  </article>
</template>

<style scoped>
.upgrade-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg);
}

.upgrade-card.is-locked {
  opacity: 0.7;
}

.upgrade-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.name {
  margin: 0;
  font-family: var(--heading);
  font-size: 20px;
  font-weight: 500;
  color: var(--text-h);
}

.description {
  color: var(--text);
}

.level {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.7;
}

.buy-button {
  flex-shrink: 0;
  padding: 12px 20px;
  border: 2px solid var(--accent-border);
  border-radius: 10px;
  background: var(--accent-bg);
  color: var(--text-h);
  cursor: pointer;
  font: inherit;
  font-weight: 600;
  transition: border-color 0.2s ease, transform 0.1s ease;
}

.buy-button:hover:not(:disabled) {
  border-color: var(--accent);
}

.buy-button:active:not(:disabled) {
  transform: scale(0.97);
}

.buy-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.buy-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

@media (max-width: 640px) {
  .upgrade-card {
    flex-direction: column;
    align-items: stretch;
  }

  .buy-button {
    width: 100%;
  }
}
</style>
