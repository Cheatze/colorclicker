<script setup lang="ts">
defineProps<{ points: number }>()
</script>

<template>
  <div class="score">
    <span class="value">{{ points.toLocaleString() }}</span>
    <span class="label">points</span>
  </div>
</template>

<style scoped>
.score {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 24px;
  border-radius: 12px;
  background: var(--accent-bg);
  color: var(--text-h);
}

.value {
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
}

.label {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.7;
}
</style>
