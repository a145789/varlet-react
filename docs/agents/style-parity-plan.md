# Style Parity Plan v2 — Tailwind-native tokens

> Audience: an LLM coding agent working in this repo. Execute phases **in order**. Each phase has acceptance criteria; do not start the next phase until they pass. Stop at the marked checkpoints and report to the user.
>
> Vue reference (read-only): `d:\work_space\fork\varlet\packages\varlet-ui\src`.

## Context (read first)

This plan replaces v1. v1 Phases 1–5 are already merged (`3671cc3` … `2745a29`):

- `specs/vue/*.json` snapshots, `scripts/lib/`, `extract-vue-spec.mjs --json --write --all`: **kept**.
- `check-tokens.mjs` Rule 8 (forbidden utilities) and `scripts/style-baseline.json`: **kept, but rules change** (Phase B).
- `specs/deviations.json`: **kept**. `specs/parity-migrated.json`: **kept**, but its meaning changes (Phase B).
- `check-vue-parity.mjs`: token-value and token-presence rules are **replaced** by the annotation check (Phase B). The flag and transition checks stay.
- The Button commit `2745a29` mirrored `--button-*` component CSS variables into `theme.css` and `tokens.ts`. **This direction is abandoned** and gets reverted in Phase D.

### Product direction

The library is *derived from* Vue Varlet, not a port of its CSS architecture.

- **Keep:** visuals, motion and interaction identical to Vue Varlet MD3 (Light and Dark).
- **Drop:** Vue's customization architecture: per-component CSS variables (`--button-*`, `--snackbar-color`, …), `--hsl-*` channels, the `StyleProvider`-style variable bags, and the `--font-size-*` / `--shape-*` / `--duration-*` parallel scales.
- **Follow Tailwind v4 best practice:**
  - Design tokens live in `@theme`, in Tailwind namespaces, and generate utilities. Tailwind emits them only when they are used, which gives tree-shaking for free.
  - Theming means overriding `@theme` variables, globally or under `[data-theme]`.
  - Per-instance customization means `className` / `classNames`, merged with tailwind-merge. There are **no** component-level CSS variables.

### How parity stays verifiable without component variables

Vue values live only in `specs/vue/*.json`, which is dev-time data and never shipped. Components use plain Tailwind utilities. Each style line carries a trailing annotation naming the Vue tokens it implements:

```ts
normal: 'h-9 px-4 text-sm leading-[inherit]', // vue: --button-normal-height --button-normal-padding --button-normal-font-size
```

`check-vue-parity` compiles those classes with Tailwind, resolves them to concrete CSS values, and compares them with the Vue values. The agent's job is to **look up and copy**, never to choose.

## Global rules for the executor

- Vue is the source of truth for every visual value. If Vue has no style for something, add none: no focus rings, brightness hovers, letter-spacing or extra transitions, unless the user has approved an entry in `specs/deviations.json`.
- MD3 value precedence: `themes/md3-light|md3-dark/<camelSlug>.ts` > the `:root` block of `<slug>.less`. The `:root` block holds MD2 defaults; never copy them when an MD3 value exists.
- Never use `@theme inline` for a themable token. It bakes the value into utilities and breaks `[data-theme]` overrides.
- Scripts stay flat, dependency-light Node ESM, in the style of the existing `scripts/*.mjs`.
- After every phase, run the full verification from `AGENTS.md`, plus `vp run build:docs`.
- Commits: Conventional Commits with scope.

---

## Phase A — Move the design system into `@theme`

**Goal:** `theme.css` becomes a Tailwind-native theme. Components keep working unchanged, apart from mechanical renames.

### A1. Target structure of `src/styles/theme.css`

```css
@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *, .dark, .dark *));

@theme {
  /* MD3 color roles — literal MD3 Light values (copy from Vue themes/md3-light/index.ts) */
  --color-primary: #6750a4;
  /* … every role currently used: surface*, on-*, *-container, outline*, inverse-*, info/success/warning/danger … */

  /* Type: only the size Tailwind lacks; all other sizes use Tailwind defaults */
  --text-2xs: 10px;
  --text-2xs--line-height: <copy Vue if defined, else omit and see A3>;

  /* Shape (MD3), non-colliding names */
  --radius-shape-xs: 4px;   /* … sm 8, md 12, lg 16, picker 20, xl 28 */

  /* Elevation (MD3), replaces @utility var-elevation-* */
  --shadow-elevation-0: …;  /* … 1..24, values copied from current elevation.css */

  /* Motion */
  --ease-standard: cubic-bezier(0.25, 0.8, 0.5, 1);
  --ease-ripple: cubic-bezier(0.68, 0.01, 0.62, 0.6);

  /* Non-namespace system tokens (still pruned when unused) */
  --z-sticky: 10; /* … nav, overlay, popover, toast */
  --opacity-hover: 0.12; --opacity-focus: 0.2; --opacity-pressed: 0.1; --opacity-disabled: 0.6;
  --shadow-key-umbra-opacity: rgb(0 0 0 / 0.2); /* … penumbra, ambient */
}

@layer base {
  [data-theme='dark'], .dark {
    color-scheme: dark;
    --color-primary: …;   /* MD3 Dark values for every --color-* above */
  }
  [data-theme='light'] {
    color-scheme: light;
    --color-primary: #6750a4; /* exact copy of the @theme light values, for light-inside-dark nesting */
  }
}
```

### A2. Removals and renames (mechanical, whole repo)

| Remove | Replace with |
| --- | --- |
| `--hsl-*` and every `hsla(var(--hsl-x), …)` | Literal color values. Opacity via Tailwind `/N` (color-mix). |
| `@theme inline { --color-x: var(--color-x) }` self-referencing bridge | Values directly in `@theme` (A1). |
| `--font-size-*`, `text-var-*`, `text-md` | Tailwind defaults by pixel value: 10 → `text-2xs`, 12 → `text-xs`, 14 → `text-sm`, 16 → `text-base`, 20 → `text-xl`, … |
| `--shape-*` | `--radius-shape-*` (class names `rounded-shape-*` stay the same). |
| `--duration-*` | Bare Tailwind durations (`duration-150/200/250/300`). |
| `--cubic-bezier`, `--ripple-cubic-bezier` | `ease-standard`, `ease-ripple`. |
| `--icon-size-*` | Spacing scale: 16 → `size-4`, 18 → `size-4.5`, 20 → `size-5`, 22 → `size-5.5`. |
| `@utility var-elevation-N` (`elevation.css`) | `shadow-elevation-N`. Delete `elevation.css` and update `index.css` and the build manifests. |
| Keyframe utilities that only set `animation` | `--animate-<name>` plus `@keyframes` inside `@theme` in `animations.css` → `animate-<name>`. Keep `@utility` only for multi-property behaviours (`var-state-layer`, `var-ripple-wave`, …). |

Watch out for the font-size swap: do **not** rename `text-sm` → `text-sm`. Today's `text-sm` in components is an unchecked Tailwind 14px that may be wrong. Leave existing `text-xs/sm/lg` as they are in Phase A; they are fixed per component in Phases D/E. Only migrate the `text-var-*` / `text-md` usages now.

### A3. Line-height rule (decide once, here)

Tailwind `text-*` also sets `line-height`, while Vue usually inherits it.

- Where Vue sets a line-height, use the matching `leading-*`.
- Where Vue does not, add `leading-[inherit]` on elements that render text.

Document this in `AGENTS.md` (Phase C).

### A4. `tokens.ts`

- If `src/tokens/tokens.ts` is not exported from `src/index.ts` and not imported at runtime, delete it and its checks.
- If it is public API, replace the hand-maintained file with one generated from `theme.css` by a build script, and note the change for release notes.
- Report which case applied.

### A5. Legacy component tokens

Leave existing component tokens (`--button-*`, `--snackbar-*`, …) in a clearly marked `/* LEGACY component tokens — removed in Phases D/E */` section (light and dark blocks), so nothing breaks yet.

### A6. Tree-shaking check

Build the docs, then confirm with a one-off scratch script (not committed) that an `@theme` variable not used by any component or demo is absent from the emitted CSS. If Tailwind does not prune a category (for example non-namespace vars like `--z-*`), report it; do not work around it.

Acceptance:

- No `--hsl-`, `--font-size-`, `--shape-`, `--duration-`, `text-var-`, `var-elevation-` or `@theme inline` remains in `packages/` or `apps/`.
- Docs render correctly in light, dark, and nested providers. Ask the user to spot-check; no screenshot tooling.
- All verification passes.

Commits: `refactor(styles): move design tokens into tailwind @theme`, plus smaller follow-up commits if useful.

---

## Phase B — Rewrite the checks for the new model

### B1. Vue globals snapshot

Extend `extract-vue-spec.mjs --write` to also emit `specs/vue/_globals.json`: the MD3 Light and Dark global variables (`--color-*`, `--font-size-*`, …) from Vue `themes/md3-light|md3-dark/index.ts` and the base styles. Component values like `var(--font-size-md)` can then be resolved to literals.

### B2. `scripts/lib/tw-resolve.mjs`

- Use Tailwind's compile API (`compile` from `@tailwindcss/node`; add it as a root devDependency pinned to the repo's Tailwind version) with an entry of `@import "tailwindcss"; @import "<theme.css>"; @import "<animations.css>";`.
- `build(candidates)` for every candidate collected in one run. Batch the build; never compile per class.
- Parse the output into `candidate → { property: value }`, including expanded logical properties (`padding-inline` → left and right, …).
- Resolve values to literals against the `@theme` values (light) and the dark override block (dark):
  - recursive `var()` with fallbacks;
  - simple `calc(var(--spacing) * N)`;
  - `rem` → px at 16px.

### B3. New `check-vue-parity.mjs` model (replaces the token-value and token-presence rules)

For every slug in `specs/parity-migrated.json` (the slugs already converted to the annotation model):

1. **Annotation syntax.** A trailing `// vue: --token-a --token-b@property` comment on a line of a `*.styles.ts` (or `.tsx`) file. It applies to all class string literals on that line.
2. **Property mapping by token suffix.** An explicit `@property` overrides it.

   | Suffix | Property |
   | --- | --- |
   | `-height`, `-width`, `-min-height`, `-max-width`, `-gap` | same name |
   | `-size` (not `-font-size`) | `width` + `height` |
   | `-font-size`, `-font-weight`, `-line-height`, `-opacity` | same name |
   | `-padding`, `-margin` | expand the shorthand to 4 sides; sides not set by the classes count as `0` |
   | `-border-radius` | `border-radius` |
   | `-border-color` | `border-color` |
   | `-text-color`, `-icon-color` | `color` |
   | other `-color` | `background-color` |
   | anything else | error: require an explicit `@property` |

3. **Value check (error).** Resolve the Vue value (component spec, then `_globals.json`) and the React class value to literals, then compare. Do this for light, and additionally for dark when either side is a color.
4. **Coverage (error).** Every resolved Vue token of the slug is annotated at least once, or has a deviation entry.
5. **Flags (error)** and **transitions (warning)**: keep the existing logic.
6. **Unknown token (error).** An annotation naming a token that is not in the slug's spec.

Remove from `check-vue-parity.mjs`: React `theme.css` token-value comparison, token-presence checks and the mirrored-but-unreferenced warning. Remove from `check-tokens.mjs`: the Rule 6 dead-token exemption for snapshot tokens.

### B4. `specs/deviations.json` kinds

- Kinds: `token-unported | value | flag | utility | transition`.
- `token-unported` (the React component does not implement that feature) may be added by agents, with a concrete `reason`.
- Every other kind requires explicit user approval.

### B5. `check-tokens.mjs` updates

- **Rule 4:** `var(--x)` / `(--x)` in components may reference only `@theme` variables, the runtime allowlist, or variables set locally through inline `style`. Any `--<component>-*` name is an error, except in the A5 legacy section during the migration; once Phase E is done, that section must not exist.
- **Rule 8 changes:**
  - `text-size` now forbids `text-var-*`, `text-md` and `text-(length:…)`; Tailwind default sizes are allowed.
  - Add `legacy-elevation`, which forbids `var-elevation-*`.
  - Keep the existing rules: `filter-adjust`, `ring`, `tracking`, `filter-effects`, `shadow-arbitrary`, `hover-bg-opacity`.
- **Theme structure rules (error):**
  - Every `--color-*` in `@theme` has a dark override and an identical `[data-theme='light']` entry.
  - No `@theme inline`.
  - No `--hsl-*`.
- **Baseline:** pattern ids whose meaning changed (`text-size`) or that are new may be (re)baselined **once**, in this phase's commit, via `--update-baseline --allow-rule=<id>`. Increases for every other id stay refused.

Acceptance:

- All checks pass on the tree. Button is still on the legacy model, so temporarily remove `button` from `parity-migrated.json`; Phase D re-adds it.
- Scratch edits, each reverted afterwards:
  - an annotated `h-10` where Vue says 36px fails;
  - a missing annotation fails coverage;
  - `bg-(--button-primary-color)` fails Rule 4 (outside legacy);
  - `text-var-sm` fails Rule 8.

Commit: `chore(scripts): verify vue parity via annotated tailwind classes`

---

## Phase C — Update `AGENTS.md`

Replace the component-token bullet, the `text-(length:--x)` note and the "Style change workflow" added by v1 with the text below. Keep everything else. Net growth ≤ 10 lines.

```md
## Styling

- Tokens live in `src/styles/theme.css` `@theme` (Tailwind namespaces: `--color-*`, `--radius-shape-*`, `--shadow-elevation-*`, `--ease-*`, `--text-2xs`) with dark overrides under `[data-theme='dark']`. Never use `@theme inline` for themable tokens. No per-component CSS variables; consumers customize via `@theme` overrides and `className`/`classNames`.
- Sizes/spacing/type use Tailwind's default scale by pixel value (Vue 14px → `text-sm`, 36px → `h-9`; 10px → `text-2xs`). Pair `text-*` with `leading-*` from Vue, or `leading-[inherit]` when Vue sets none.
- Every style line implementing a Vue token ends with `// vue: --token …` (see `specs/vue/<slug>.json`); `check:parity` resolves the classes and compares values.
- If Vue has no style for it, add none (no focus rings, brightness hovers, letter-spacing, extra transitions). Divergence requires an approved entry in `specs/deviations.json`.

## Style change workflow

1. Read `specs/vue/<slug>.json` (+ Vue `.less` for structure/transitions).
2. Copy values into Tailwind classes with `// vue:` annotations; never estimate.
3. Run `check:tokens` and `check:parity`. Never raise `scripts/style-baseline.json`.
```

Also update the **New component** step 3 to: "port all Vue tokens as annotated classes, add the slug to `specs/parity-migrated.json`", and point the Background link to this file.

Commit: `docs(agents): switch to tailwind-native token model`

---

## Phase D — Pilot: revert and redo Button

1. Delete every `--button-*` token from `theme.css` (light and dark) and `tokens.ts` (if it still exists).
2. Rewrite `button.styles.ts` with Tailwind utilities copied from `specs/vue/button.json`, every line annotated:
   - sizes: `h-5 px-2 text-2xs`, `h-7 px-3 text-xs`, `h-9 px-4 text-sm`, `h-11 px-5.5 text-base`, plus the A3 line-height rule;
   - radius: `rounded-full` for MD3's `100px` (annotate `--button-border-radius`; the resolver must treat ≥ the element height as equivalent, otherwise register a `value` deviation proposal); fab: `rounded-shape-lg size-14`;
   - colors: semantic utilities matching the Vue values, e.g. `bg-surface-container-low text-primary` for default, `bg-primary text-on-primary` for primary;
   - keep `var-state-layer`, the transition and the other non-token styles from the current file, since they already match Vue.
3. Add `button` back to `specs/parity-migrated.json`. Fill `token-unported` deviations only for features the React Button truly lacks.
4. Update tests that asserted `--button-*` classes.
5. `--update-baseline` (counts may only drop).

Acceptance:

- All verification passes.
- `grep -- "--button-" packages/varlet-react/src` finds nothing except `// vue:` annotations.
- Button looks identical to before in light and dark. Ask the user to confirm.

Commit: `refactor(button): replace component css vars with annotated tailwind classes`

**⏸ Checkpoint.** Report to the user:

- the diff size;
- resolver edge cases hit (radius, padding shorthands, line-height);
- proposed deviations.

Continue only after approval.

---

## Phase E — Roll out

- Order: components with the most baseline entries first, then components still holding legacy tokens.
- One component per commit: `refactor(<slug>): annotate vue parity with tailwind classes`. Per component, repeat Phase D steps 1–5, including deleting its legacy tokens.
- Each commit also fixes that component's `text-xs/sm/lg` usages to the Vue-correct size.
- Batch at most ~5 components per session, and run the full verification after each one.
- Done when:
  - the A5 legacy section is gone;
  - `style-baseline.json` is `{}`;
  - `parity-migrated.json` lists every slug with a Vue counterpart.
- Then delete the baseline mechanism, so Rule 8 becomes a plain error, and remove the legacy exception from Rule 4.

## Out of scope

- Rendered, computed-style or screenshot comparison against the Vue docs.
- MD2 theme.
- Public component prop changes.
