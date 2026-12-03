<script setup lang="ts">
import { computed } from 'vue'
import UpgradeCard from './UpgradeCard.vue'
import { nextCost } from '../composables/useGameState'
import type { Upgrade } from '../types'

const props = defineProps<{
  upgrades: Upgrade[]
  points: number
}>()

const emit = defineEmits<{ buy: [id: string] }>()

const cards = computed(() =>
  props.upgrades.map((upgrade) => {
    const cost = nextCost(upgrade)
    return {
      upgrade,
      cost,
      affordable: props.points >= cost,
    }
  }),
)
</script>

<template>
  <div class="upgrade-list">
    <UpgradeCard
      v-for="card in cards"
      :key="card.upgrade.id"
      :upgrade="card.upgrade"
      :cost="card.cost"
      :affordable="card.affordable"
      @buy="emit('buy', card.upgrade.id)"
    />
  </div>
</template>

<style scoped>
.upgrade-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
