import { nextTick, onMounted, onUnmounted, reactive, watch } from 'vue'
import type { GameState, Upgrade } from '../types'

export const STORAGE_KEY = 'rainbow-clicker-save'
export const AUTO_CLICKER_ID = 'auto-clicker'
export const CLICK_POWER_ID = 'click-power'

export const RAINBOW_COLORS: readonly string[] = [
  '#ff4d4d',
  '#ff9a3c',
  '#ffd93b',
  '#4ade80',
  '#38bdf8',
  '#6366f1',
  '#a855f7',
]

export function createDefaultUpgrades(): Upgrade[] {
  return [
    {
      id: AUTO_CLICKER_ID,
      name: 'Raindrop Collector',
      description: 'Gathers raindrops automatically, earning points every second.',
      baseCost: 10,
      costMultiplier: 1.15,
      level: 0,
    },
    {
      id: CLICK_POWER_ID,
      name: 'Rainbow Boost',
      description: 'Adds +1 point per click and auto-click, and grows your rainbow.',
      baseCost: 50,
      costMultiplier: 1.5,
      level: 0,
    },
  ]
}

export function nextCost(upgrade: Upgrade): number {
  return Math.floor(upgrade.baseCost * upgrade.costMultiplier ** upgrade.level)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value)
}

function isStringArray(value: unknown): value is string[] {
  return isUnknownArray(value) && value.every((item: unknown) => typeof item === 'string')
}

function readSavedState(): unknown {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw === null ? undefined : JSON.parse(raw)
  } catch {
    return undefined
  }
}

export function useGameState() {
  const state = reactive<GameState>({
    points: 0,
    pointsPerClick: 1,
    pointsPerSecond: 0,
    upgrades: createDefaultUpgrades(),
    rainbowColors: [],
  })

  function click() {
    state.points += state.pointsPerClick
  }

  let tickId: ReturnType<typeof setInterval> | undefined
  let skipNextSave = false

  function tick() {
    state.points += state.pointsPerSecond
  }

  onMounted(() => {
    loadSavedState()
    tickId = setInterval(tick, 1000)
  })

  onUnmounted(() => {
    if (tickId !== undefined) {
      clearInterval(tickId)
      tickId = undefined
    }
  })

  watch(
    state,
    (value) => {
      if (skipNextSave) {
        skipNextSave = false
        return
      }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // Storage unavailable or quota exceeded: keep the game running.
      }
    },
    { deep: true },
  )

  function recomputeStats() {
    const autoClicker = state.upgrades.find((upgrade) => upgrade.id === AUTO_CLICKER_ID)
    const clickPower = state.upgrades.find((upgrade) => upgrade.id === CLICK_POWER_ID)

    state.pointsPerClick = 1 + (clickPower?.level ?? 0)
    state.pointsPerSecond = (autoClicker?.level ?? 0) * state.pointsPerClick
  }

  function loadSavedState() {
    const parsed = readSavedState()
    if (!isRecord(parsed)) return

    const points = parsed.points
    if (isFiniteNumber(points)) {
      state.points = Math.max(0, points)
    }

    const colors = parsed.rainbowColors
    if (isStringArray(colors)) {
      state.rainbowColors.splice(0, state.rainbowColors.length, ...colors)
    }

    const upgrades = parsed.upgrades
    if (isUnknownArray(upgrades)) {
      for (const saved of upgrades) {
        if (!isRecord(saved) || typeof saved.id !== 'string') continue

        const target = state.upgrades.find((upgrade) => upgrade.id === saved.id)
        const level = saved.level
        if (target && isFiniteNumber(level)) {
          target.level = Math.max(0, Math.floor(level))
        }
      }
    }

    recomputeStats()
  }

  function buyUpgrade(id: string) {
    const upgrade = state.upgrades.find((candidate) => candidate.id === id)
    if (!upgrade) return

    const cost = nextCost(upgrade)
    if (state.points < cost) return

    state.points -= cost
    upgrade.level += 1
    recomputeStats()

    if (id === CLICK_POWER_ID) {
      const color = RAINBOW_COLORS[state.rainbowColors.length % RAINBOW_COLORS.length]
      state.rainbowColors.push(color)
    }
  }

  function resetGame() {
    skipNextSave = true

    state.points = 0
    state.pointsPerClick = 1
    state.pointsPerSecond = 0
    state.upgrades = createDefaultUpgrades()
    state.rainbowColors.splice(0, state.rainbowColors.length)
    recomputeStats()

    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage unavailable: the game state still resets.
    }

    void nextTick(() => {
      skipNextSave = false
    })
  }

  return { state, click, buyUpgrade, resetGame }
}
