export interface Upgrade {
  id: string
  name: string
  description: string
  baseCost: number
  costMultiplier: number
  level: number
}

export interface GameState {
  points: number
  pointsPerClick: number
  pointsPerSecond: number
  upgrades: Upgrade[]
  rainbowColors: string[]
}
