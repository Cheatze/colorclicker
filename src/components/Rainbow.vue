<script setup lang="ts">
defineProps<{
  colors: string[]
}>()
</script>

<template>
  <div class="rainbow">
    <p v-if="colors.length === 0" class="empty">
      No colors yet — buy a Rainbow Boost to grow your rainbow.
    </p>
    <ul v-else class="swatches" aria-label="Collected rainbow colors">
      <li
        v-for="(color, index) in colors"
        :key="index"
        class="swatch"
        :style="{ backgroundColor: color }"
      ></li>
    </ul>
  </div>
</template>

<style scoped>
.rainbow {
  width: 100%;
}

.empty {
  opacity: 0.7;
}

.swatches {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  border-radius: 6px;
  overflow: hidden;
}

.swatch {
  width: 100%;
  height: 18px;
}

@media (max-width: 640px) {
  .swatch {
    height: 14px;
  }
}
</style>
