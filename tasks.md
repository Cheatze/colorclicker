# tasks.md

Build the rainbow clicker per `AGENTS.md`. Check a box only after the acceptance criterion is verified **and** the user explicitly approves.

## Phase 0 — Foundation

- [x] Create `src/types/index.ts` with the `Upgrade` and `GameState` interfaces from `AGENTS.md`.
  - Verify: `npx vue-tsc -b` passes.
- [x] Create `src/composables/useGameState.ts` exporting a `useGameState()` that returns `reactive<GameState>` plus stub `click()` / `buyUpgrade()` actions.
  - Verify: composable typechecks and the app still mounts.
- [x] Replace the `HelloWorld` starter in `src/App.vue` with a minimal game shell (title + empty sections for click button, upgrades, rainbow).
  - Verify: `npm run dev` renders the shell without console errors.

## Phase 1 — Click Mechanic

- [x] Implement `click()` in `useGameState` to add `state.pointsPerClick` to `state.points`.
  - Verify: calling twice with `pointsPerClick = 1` yields `points === 2`.
- [x] Build `src/components/ClickButton.vue` showing current points and emitting a `click` event.
  - Verify: clicking the button emits `click`; points label reflects the `points` prop.
- [x] Wire `ClickButton` into `App.vue` (prop down, `@click` up to `useGameState.click`).
  - Verify: clicking the on-screen button increases displayed points.
- [x] Create `src/components/ScoreDisplay.vue` with a required `points: number` prop that renders the score (scoped CSS).
  - Verify: `npx vue-tsc -b` passes; the component renders the passed points.
- [x] Import `ScoreDisplay` into `App.vue` and render it with `:points="state.points"`.
  - Verify: `npm run build` passes; score updates on click.
- [x] Refactor `ClickButton.vue` to drop the `points` prop/score display (button + `click` emit only) and update `App.vue` to stop passing `points` to it.
  - Verify: `npm run build` passes; clicking still increments the `ScoreDisplay`.

## Phase 2 — Upgrades

- [ ] Define the two default upgrades in `useGameState` (raindrop auto-clicker and points-per-click).
  - Verify: `state.upgrades` has 2 entries with distinct ids and `level: 0`.
- [ ] Add a `nextCost(upgrade)` helper using `Math.floor(baseCost * costMultiplier ** level)` as a `computed`/function.
  - Verify: cost grows for `level` 0 → 1 → 2 and is never hardcoded.
- [ ] Implement `buyUpgrade(id)` with the guard `points < cost` → reject; otherwise deduct, increment `level`, recompute derived stats.
  - Verify: insufficient points leaves state unchanged; sufficient points deducts exactly the cost.
- [ ] Build `src/components/UpgradeCard.vue` (props: upgrade, cost, affordable; emits `buy`) with name, description, level, cost, and a disabled buy button when unaffordable.
  - Verify: button disabled at low points, enabled when affordable.
- [ ] Build `src/components/UpgradeList.vue` rendering one `UpgradeCard` per upgrade and re-emitting `buy`.
  - Verify: both upgrades render with correct current costs.
- [ ] Wire `UpgradeList` into `App.vue` and connect `@buy` to `useGameState.buyUpgrade`.
  - Verify: buying an upgrade updates points, level, and the next displayed cost.

## Phase 3 — Auto-clicker

- [ ] Derive `pointsPerSecond` from the auto-clicker level (and per-click upgrade bonus) in `useGameState`.
  - Verify: value updates immediately after each relevant purchase.
- [ ] Add a `setInterval` (~1000ms) tick that adds `pointsPerSecond` to `points`; store the id.
  - Verify: points increase by `pointsPerSecond` each second.
- [ ] Call `clearInterval` in `onUnmounted` (id stored in the composable).
  - Verify: no further ticks after unmount / page leaves the component.
- [ ] Add a small raindrop-themed indicator that shows the auto-clicker level and current points/sec.
  - Verify: it reflects bought auto-clicker levels.

## Phase 4 — Rainbow

- [ ] Add `state.rainbowColors: string[]` and push a new color from a predefined palette each time the points-per-click upgrade is bought.
  - Verify: level 0 has no colors; each purchase appends exactly one color.
- [ ] Build `src/components/Rainbow.vue` that renders `rainbowColors` as a row of color swatches (scoped CSS).
  - Verify: computed/prop colors appear in order.
- [ ] Wire `Rainbow` into `App.vue` bound to `state.rainbowColors`.
  - Verify: buying the per-click upgrade visually grows the rainbow.

## Phase 5 — Persistence

- [ ] Add a deep `watch` on state that saves `JSON.stringify(state)` under a stable key inside `try/catch` (swallow failures).
  - Verify: localStorage updates after a click; manually breaking `localStorage.setItem` does not crash gameplay.
- [ ] Load saved state in `onMounted`: `try/catch` the parse, validate shape, fall back to defaults on missing/corrupt data.
  - Verify: refresh restores points/levels; invalid JSON in the key falls back to defaults.
- [ ] Add a "Reset game" control that clears the storage key and restores defaults.
  - Verify: reset returns points/levels/rainbow to initial values.

## Phase 6 — Verification & Polish

- [ ] Run `npm run build` (typecheck + production build) and fix all errors.
  - Verify: command exits 0.
- [ ] Manual end-to-end pass: earn points → buy auto-clicker → buy per-click upgrade → confirm rainbow grows → reload → confirm state persists → reset.
  - Verify: every step behaves as described with no console errors.
- [ ] Review styling for scoped-CSS consistency and responsive layout of all components.
  - Verify: components use `<style scoped>`; layout holds at narrow and wide widths.
