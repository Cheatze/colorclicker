<script setup lang="ts">
const emit = defineEmits<{ click: [] }>()
</script>

<template>
  <button type="button" class="click-button" @click="emit('click')">
    <span class="label">Click here!</span>
  </button>
</template>

<style scoped>
.click-button {
  align-self: center;
  width: 100%;
  max-width: 360px;
  padding: 32px 48px;
  border: 2px solid var(--accent-border);
  border-radius: 16px;
  background: var(--accent-bg);
  color: var(--text-h);
  cursor: pointer;
  font: inherit;
  transition: transform 0.1s ease, border-color 0.2s ease;
}

.click-button:hover {
  border-color: var(--accent);
}

.click-button:active {
  transform: scale(0.97);
}

.click-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.label {
  font-size: 24px;
  font-weight: 600;
}
</style>
