import { reactive } from 'vue'
import type { GameState } from '../types'

export function useGameState() {
  const state = reactive<GameState>({
    points: 0,
    pointsPerClick: 1,
    pointsPerSecond: 0,
    upgrades: [],
    rainbowColors: [],
  })

  function click() {
    state.points += state.pointsPerClick
  }

  function buyUpgrade(_id: string) {}

  return { state, click, buyUpgrade }
}
