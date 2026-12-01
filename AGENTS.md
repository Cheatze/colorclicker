# AGENTS.md

Vue 3 + TypeScript + Vite app being built into a rainbow-themed incremental clicker. No tests, no linter.

## Goal

- Click the button to earn points; spend points on upgrades; grow the rainbow.
- Two upgrades: a raindrop auto-clicker (passive points/sec) and a points-per-click upgrade that adds +1 to click and auto-click and adds a color to the rainbow.
- Every upgrade cost scales exponentially per purchase; all progress persists in localStorage.

## Commands

- `npm run dev` — Vite dev server with HMR.
- `npm run build` — runs `vue-tsc -b` (typecheck) then `vite build`. This is the only typecheck; run it before claiming a change works.
- `npm run preview` — serve the built `dist/`.
- No `test`, `lint`, or standalone `typecheck` script exists; typecheck only with `npx vue-tsc -b`.

Use npm (only `package-lock.json` is present).

## Component Architecture

- Entry: `index.html` -> `src/main.ts` -> `src/App.vue`.
- `src/composables/useGameState.ts` owns all state and game logic; components stay presentational.
- `src/types/` holds shared interfaces (`Upgrade`, `GameState`).
- `src/components/` split: `ClickButton.vue` (click button, emits `click`), `ScoreDisplay.vue` (score display), `Rainbow.vue` (collected colors), `UpgradeCard.vue` (one upgrade), `UpgradeList.vue` (renders all upgrades).
- Props down, events up: children read via props and emit `click` / `buy`; never mutate parent state directly.
- `src/style.css` is global (imported by `main.ts`); every SFC uses `<style scoped>`.

## TypeScript Interfaces

```ts
interface Upgrade {
  id: string
  name: string
  description: string
  baseCost: number
  costMultiplier: number
  level: number
}

interface GameState {
  points: number
  pointsPerClick: number
  pointsPerSecond: number
  upgrades: Upgrade[]
  rainbowColors: string[]
}
```

## Vue 3 Best Practices

- Composition API only via `<script setup lang="ts">`; never Options API.
- `ref()` for primitives, `reactive()` for the `GameState` object.
- `computed` for derived values (next cost, affordability, points/sec, rainbow).
- `watch` the state (deep) to autosave; `onMounted` to load saved state.
- `onUnmounted` to clear intervals and prevent leaks.
- Type everything; no `any` and no TypeScript `as` casts.

## Key Rules

- Exponential cost: `nextCost = Math.floor(baseCost * costMultiplier ** level)`; recompute from `level`, never hardcode.
- Buying: reject when `points < cost`; otherwise deduct cost, increment `level`, recompute derived stats.
- Auto-clicker ticks on `setInterval` (~1000ms); store the id and `clearInterval` it in `onUnmounted`.
- A tick adds `pointsPerSecond`; the per-click upgrade also raises auto-click output and pushes a new color.
- localStorage error handling — save: `JSON.stringify` state under a stable key in `try/catch`; swallow failures (storage unavailable, quota exceeded) so gameplay continues.
- localStorage error handling — load: `try/catch` the `JSON.parse`, validate the shape, and fall back to defaults on missing/corrupt data.
- Never let a storage read/write error throw into the game loop or UI.
- `erasableSyntaxOnly` is on: no enums, namespaces, or constructor parameter properties.
- `noUnusedLocals` / `noUnusedParameters` are on: remove unused imports/vars or the build fails.
- Project references: `tsconfig.app.json` covers `src/**`, `tsconfig.node.json` covers `vite.config.ts`.
- Only mark `tasks.md` items done after explicit approval.
