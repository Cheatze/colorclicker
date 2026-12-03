<script setup lang="ts">
defineProps<{
  level: number
  pointsPerSecond: number
}>()
</script>

<template>
  <div class="auto-clicker">
    <span class="raindrop" aria-hidden="true"></span>
    <div class="details">
      <span class="title">Auto-clicker</span>
      <span class="stats">
        Level {{ level }} · {{ pointsPerSecond.toLocaleString() }} pts/sec
      </span>
    </div>
  </div>
</template>

<style scoped>
.auto-clicker {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border: 1px solid var(--accent-border);
  border-radius: 999px;
  background: var(--accent-bg);
}

.raindrop {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  border-radius: 0 50% 50% 50%;
  background: var(--accent);
  transform: rotate(45deg);
}

.details {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-h);
}

.stats {
  font-size: 13px;
  color: var(--text);
}

@media (max-width: 640px) {
  .auto-clicker {
    display: flex;
    width: 100%;
    border-radius: 12px;
  }
}
</style>
