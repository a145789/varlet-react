# Style Parity Hardening Plan

> Audience: an LLM coding agent working in this repo. Execute phases **in order**, one phase per PR/commit series. Each phase has acceptance criteria — do not start the next phase until they pass.
>
> Vue reference (read-only): `d:\work_space\fork\varlet\packages\varlet-ui\src`.

## Why

LLMs drift from Vue Varlet in two ways that the current `check:tokens` blacklist cannot catch:

1. **Name collisions.** Tailwind `text-xs/sm/lg` = 12/14/18px, Varlet `--font-size-xs/sm/md/lg` = 10/12/14/16px. An agent reading Vue's `--font-size-sm` writes `text-sm` and is off by 2px. Example: `button.styles.ts` uses `text-xs`/`text-sm`/`text-lg` for mini/small/large — all wrong. ~118 occurrences exist.
2. **Taste additions.** `focus-visible:ring-*`, `hover:brightness-95`, uniform `duration-200`, etc. Vue has none of these for Button (it uses `v-hover`/hover overlay and `transition: box-shadow .2s, background-color .25s`). These are legal Tailwind, so no rule fires.

Root cause: Vue values are **translated** into Tailwind classes, so the link to the source is lost and nothing can be checked mechanically.

**Strategy:** turn style work from *judgement* into *copying*.

- Mirror Vue component tokens 1:1 (same names, same values) and consume them via CSS vars.
- Snapshot the Vue spec into the repo so CI can diff against it.
- Ban the utility families that LLMs use to "improve" things, with a ratcheting baseline.
- Any intentional divergence must be registered, otherwise it is a bug.

## Global rules for the executor

- Vue is the source of truth. If Vue has no style for something, React adds none. Do not "improve", "modernize" or "add accessibility polish" unless it is registered in `specs/deviations.json` (Phase 3).
- For MD3 values, precedence is: `themes/md3-light/<camelSlug>.ts` (and `md3-dark`) > the `:root` block in `<slug>/<slug>.less`. The `:root` block in the less file holds **MD2** defaults (e.g. `--button-border-radius: 4px`); MD3 overrides it (e.g. `100px`). Never copy MD2 values.
- Keep scripts flat, dependency-free Node ESM (`.mjs`), matching the style of the existing `scripts/*.mjs`.
- After every phase run the full verification from `AGENTS.md`, plus any new scripts added so far.
- Commits: Conventional Commits with scope, e.g. `chore(scripts): ...`, `fix(button): ...`.

---

## Phase 1 — Commit a Vue spec snapshot into the repo

**Goal:** CI and agents can read Vue's spec without the fork checkout.

Steps:

1. Move the duplicated `vueDirAliases` map (currently copied in `extract-vue-spec.mjs` and `audit-parity.mjs`) into `scripts/lib/vue-dir-aliases.mjs`, and import it from both scripts.
2. Extend `scripts/extract-vue-spec.mjs`:
   - Keep the current markdown output as the default.
   - Add `--json` to print JSON instead of markdown.
   - Add `--write` to write `specs/vue/<slug>.json` for each slug.
   - Add `--all` to process every directory under `packages/varlet-react/src/components/`, mapped through the aliases.
3. JSON shape (one file per React slug):

   ```json
   {
     "slug": "button",
     "vueCommit": "<git rev-parse HEAD of the fork>",
     "sources": { "md3Light": ["themes/md3-light/button.ts"], "md3Dark": [], "less": ["button/button.less"] },
     "lessRootTokens": { "--button-border-radius": "4px" },
     "md3LightTokens": { "--button-border-radius": "100px" },
     "md3DarkTokens": { "--button-default-color": "#3b383e" },
     "transitions": [{ "selector": ".var-button", "property": "box-shadow", "duration": "0.2s", "timing": "ease" }],
     "keyframes": [{ "name": "...", "body": "..." }],
     "flags": { "ripple": true, "hoverOverlay": true, "elevation": ["var-elevation--2"] }
   }
   ```

   - `md3DarkTokens` holds the full dark map as parsed, not a diff.
   - Resolved tokens = `{ ...lessRootTokens, ...md3LightTokens }` for light and `{ ...resolvedLight, ...md3DarkTokens }` for dark. Compute these in the consumers, not in the snapshot.
   - Sort keys so diffs stay stable.
4. Run `node scripts/extract-vue-spec.mjs --all --write` and commit `specs/vue/*.json`.
5. Add `specs/vue/README.md` (short): the files are generated, never edit them by hand, regenerate with the command above after pulling the Vue fork.

Acceptance:

- `specs/vue/` has one JSON per component that has a Vue counterpart.
- Re-running the command produces no diff.
- The markdown output of `extract-vue-spec.mjs <slug>` is unchanged.

Commit: `chore(scripts): snapshot vue spec into specs/vue`

---

## Phase 2 — Harden `check-tokens.mjs`: forbidden utilities and baseline ratchet

**Goal:** stop new taste-driven or colliding utilities without failing on existing debt.

### 2a. Teach the script Tailwind v4 CSS-var shorthand

Phase 5 will write `h-(--button-normal-height)` instead of `h-[var(--button-normal-height)]`. Today, Rule 4 (undefined var) and the dead-token check only match `var(--x)`. Extend both to also match the `(--x)` and `(<type>:--x)` shorthand, e.g. `/\((?:[a-z-]+:)?(--[a-z0-9-]+)\)/g`.

### 2b. New Rule 8 — forbidden utilities in `components/**/*.{ts,tsx}`

| Pattern | Why | Use instead |
| --- | --- | --- |
| `text-(xs\|sm\|base\|lg\|xl\|2xl\|3xl…)` | Tailwind sizes collide with Varlet names | `text-var-xs/sm/md/lg`, `text-md`, or `text-(length:--<comp>-*-font-size)` |
| `brightness-*`, `contrast-*`, `saturate-*`, `hue-rotate-*` | Not used by Varlet | Hover overlay / state token, matching Vue |
| `ring-*`, `ring-offset-*` (any variant prefix) | Vue has no focus rings | Nothing, or a registered deviation |
| `tracking-*` | Varlet does not set letter-spacing | Nothing |
| `backdrop-*`, `blur-*`, `drop-shadow-*` | Not in Varlet | Nothing |
| `shadow-[...]` | Bypasses elevation scale | `var-elevation-{n}` |

Before adding the hover rule, inspect how Vue implements hover (`v-hover` / `var-hover-overlay` in `packages/varlet-ui/src/hover*`) and how React implements it today (search for `hover:bg-` and any hover-overlay utility in `src/styles/`). Pick **one** canonical React mechanism that matches Vue, document it in `AGENTS.md`, then add a rule flagging `hover:bg-*/N` when `N` is not the opacity Vue uses.

Match the pattern with any variant prefix (`hover:`, `focus-visible:`, `data-[x]:` …).

### 2c. Deviation escape hatch

A Rule 8 hit is allowed when the **same source line** carries a trailing comment `// deviation: <id>` and `<id>` exists in `specs/deviations.json` (created in Phase 3; until then treat a missing file as empty). Read the raw line, because the script strips comments before matching.

### 2d. Baseline ratchet (Rule 8 only)

- File: `scripts/style-baseline.json`, shape `{ "<relPath>": { "<pattern-id>": count } }`.
- `node scripts/check-tokens.mjs` fails when any `(file, pattern)` count is higher than the baseline, or when a pair is missing from the baseline.
- When counts drop, print a hint: `baseline can be tightened, run with --update-baseline`.
- `--update-baseline` rewrites the file but **must refuse to increase** any count (exit 1 and list them). New debt cannot be baselined.
- Generate the initial baseline once and commit it.

Acceptance:

- `vp run check:tokens` passes on the current tree.
- A scratch edit adding `text-sm` or `hover:brightness-95` to any component fails with a Rule 8 message naming the replacement. Revert the edit afterwards.
- `--update-baseline` refuses to raise a count.

Commit: `chore(scripts): forbid taste utilities with baseline ratchet`

---

## Phase 3 — Parity check against the snapshot, plus a deviation registry

**Goal:** a CI-enforced diff between the React tokens/behaviour and `specs/vue`.

### 3a. `specs/deviations.json`

```json
[
  {
    "id": "focus-ring",
    "slug": "*",
    "kind": "utility",
    "key": "focus-visible:ring",
    "reason": "Keyboard accessibility; Vue has no visible focus state."
  }
]
```

- `kind` ∈ `token-value | token-missing | flag | utility | transition`.
- `reason` is required and must not be empty.
- Registering a deviation is a **product decision**. Agents may propose entries in a PR description but must not add them without explicit user approval.

### 3b. `scripts/check-vue-parity.mjs`

For every `specs/vue/<slug>.json` whose React component exists:

1. **Token values (error).** For each resolved Vue token `--<comp>-*` (light and dark), if React's `theme.css` defines the same name in the matching block, the normalized values must be equal. Normalize whitespace only. `var(--color-x)` is compared literally.
2. **Token presence (error, gated).** Only for slugs listed in `specs/parity-migrated.json` (an array of slugs, starts empty): every resolved Vue token must exist in `theme.css` (both blocks) and in `tokens.ts`.
3. **Flags (error).**
   - Vue `ripple` → the React component source uses the project's ripple implementation.
   - Vue `hoverOverlay` → it uses the canonical hover mechanism chosen in Phase 2b.
   - Vue elevation levels → the matching `var-elevation-*` classes are used.
   - Reuse the detection logic from `audit-parity.mjs`; move shared helpers into `scripts/lib/`.
4. **Transitions (warning only).** Report properties and durations present in Vue but missing in React, and vice versa.

Every failure can be suppressed by a matching entry in `deviations.json`. Output format matches `check-tokens.mjs` (`[Rule] file — message`, then exit 1).

### 3c. Dead-token exemption

In `check-tokens.mjs` Rule 6, a Tier 2 token that is not referenced in `src` is **not** an error when its name appears in any `specs/vue/*.json`. Those tokens are public customization API mirrored from Vue. `check-vue-parity` should instead print a **warning** listing mirrored-but-unreferenced tokens, because an unreferenced token means customizing it does nothing.

### 3d. Wiring

- `package.json`: `"check:parity": "node scripts/check-vue-parity.mjs"`.
- `.github/workflows/ci.yml`, lint job: add a `Check Vue parity` step after `Check design tokens`. Push workflow changes over SSH, as `AGENTS.md` says.

Acceptance:

- `vp run check:parity` passes on the current tree: `parity-migrated.json` is empty, and existing value mismatches are either fixed or reported to the user as a list for triage. Do not silently register them.
- A scratch edit changing `--button-default-color` in `theme.css` fails. Revert it afterwards.

Commit: `chore(scripts): add vue parity check and deviation registry`

---

## Phase 4 — Update `AGENTS.md`

Keep it terse. Add or modify only the following.

- **Verify** block: `vp run check:tokens && vp run check:parity && vp run typecheck && ...`
- **Styling**, add:
  - "Component dimensions, spacing, radius, font size and colors come from `--<comp>-*` tokens mirrored 1:1 from Vue (`specs/vue/<slug>.json`). Consume them with `h-(--button-normal-height)`. For font size, use `text-(length:--x)`: a bare `text-(--x)` is treated as a color."
  - "Tailwind `text-xs/sm/lg` are not Varlet `xs/sm/lg` (Varlet: 10/12/14/16px). They are banned."
  - "If Vue has no style for it, add none. No focus rings, brightness hovers, letter-spacing or extra transitions. Divergence requires an approved entry in `specs/deviations.json`."
- **Style change workflow** (new, 4 lines):
  1. Read `specs/vue/<slug>.json` and the Vue `.less` before editing styles.
  2. Copy values; never estimate.
  3. Run `check:tokens` and `check:parity`.
  4. Never raise `scripts/style-baseline.json`.
- **New component** step 3: add "port all Vue tokens, add the slug to `specs/parity-migrated.json`".
- Link this file once: "Background: `docs/agents/style-parity-plan.md`".

Acceptance: `AGENTS.md` grows by at most ~20 lines; no duplicated rules.

Commit: `docs(agents): document token mirroring and parity workflow`

---

## Phase 5 — Pilot migration: Button

**Goal:** prove the pattern on one component end to end.

1. Port every resolved token from `specs/vue/button.json` into `theme.css`, in both the light and dark blocks, under a `/* button */` comment, and mirror it in `tokens.ts`. Keep the existing 2 button tokens, fixing their values if they differ.
2. Rewrite `button.styles.ts` to consume the tokens:
   - sizes: `h-(--button-mini-height) p-(--button-mini-padding) text-(length:--button-mini-font-size)`. Padding tokens are shorthands like `0 8px`, so use `p-(...)`, not `px-(...)`.
   - radius: `rounded-(--button-border-radius)`; fab: `rounded-(--button-fab-border-radius) size-(--button-fab-size)`.
   - colors: `bg-(--button-primary-color) text-(--button-primary-text-color)`, etc., instead of `bg-primary`.
   - disabled: `--button-disabled-color` / `--button-disabled-text-color`.
3. Remove `hover:brightness-95` and `focus-visible:ring-*`. Replace hover with the canonical mechanism from Phase 2b, matching Vue.
4. Transitions: match Vue (`box-shadow 200ms`, `background-color 250ms`, `border-radius 200ms`). Use the allowed duration scale. If Tailwind cannot express per-property durations cleanly, use `transition-[box-shadow,background-color,border-radius]` with `duration-250` and record the difference as a deviation proposal to the user.
5. Add `button` to `specs/parity-migrated.json`.
6. Run `--update-baseline`; Button counts must drop.
7. Tests: keep existing tests green, and update class-name assertions when they referenced removed classes.

Acceptance:

- `check:tokens`, `check:parity`, typecheck, build, test and `vp check` all pass, and `build:docs` passes.
- The Button docs page looks correct in light and dark. Ask the user to confirm visually; do not run screenshot tooling.
- The diff of `button.styles.ts` contains no raw px values that exist as Vue tokens.

Commit: `fix(button): mirror vue tokens and remove non-vue styles`

Stop after Phase 5 and report to the user: the diff size, anything that was awkward in Tailwind, and the proposed deviations. Proceed to Phase 6 only after the user approves the pattern.

---

## Phase 6 — Roll out to remaining components

- Order: components with the most Rule 8 hits in `style-baseline.json` first (run `node scripts/check-tokens.mjs --report` if you add such a flag; otherwise sort the JSON).
- One component per commit: `fix(<slug>): mirror vue tokens and remove non-vue styles`.
- Per component: repeat Phase 5 steps 1–7.
- Batch size: at most ~5 components per session. Run the full verification after each component, not only at the end.
- Done when `style-baseline.json` is `{}` and `parity-migrated.json` lists every slug that has a Vue counterpart. Delete the baseline mechanism at that point, so Rule 8 becomes a plain error.

## Out of scope

- Rendered, computed-style or screenshot comparison against the Vue docs (deferred).
- MD2 theme.
- Changing public component APIs. Token mirroring must not change props.
