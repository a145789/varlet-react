# AGENTS.md

`@clencat/varlet-react`: an independent, AI-agent-first **React 19 + Base UI + Tailwind CSS v4** Material Design 3 component library (Light & Dark themes).

## Priorities

1. Flat, explicit, self-contained code an agent can read in one pass. No metaprogramming or prop factories.
2. React 19 + Base UI idioms only. Clean, predictable, strongly typed APIs.
3. Cohesive Material Design 3 visuals and accessible interactions across Light & Dark themes.

## Verify (repo root)

```bash
vp run check:tokens && vp run typecheck && vp run build && vp run test && vp check
vp run build:docs   # when docs, demos, or public exports change
```

## React

- No `forwardRef` (`ref` is a prop), no `<Context.Provider>` (use `<Context value>`), no `asChild`/`cloneElement` (use Base UI `render`).
- React Compiler is on: no manual `useMemo`/`useCallback`/`React.memo`. Never `setState` synchronously in effects; derive during render or write CSS vars via ref (see `FieldDecorator`).
- DOM listeners: ref cleanup callbacks.
- Exports need explicit return types; `Props` need JSDoc with `@default`. No TS `enum`/`namespace`/parameter properties.
- Wrap `@base-ui/react` whenever a primitive exists; build custom only when it doesn't. No animation/gesture libraries (Pointer Events + CSS).

## API conventions

- Controlled pairs: `value`/`defaultValue`/`onValueChange`, `open`/`defaultOpen`/`onOpenChange`, `checked`/`defaultChecked`/`onCheckedChange`.
- Compound parts as `X.Root`/`X.Item`; `Dialog`/`Card`/`Alert`/`Cell` also offer flat props. Imperative APIs are lowercase (`dialog.open()`).
- Slots: `classNames={{ slot }}`. States: `data-*` attributes. Visuals: orthogonal `variant` + `color` enums.
- Icon slots are `ReactNode`; internal icons are inline SVG.
- React-idiomatic naming only (e.g., `value`/`open`/`checked`, `readOnly`, `maxLength`, `autoFocus`).

## Styling

- **Single Source of Truth**: `packages/varlet-react/src/styles/theme.css`. Whenever tokens change, run `node scripts/generate-tokens.mjs` to sync both `src/tokens/tokens.ts` and `src/utils/tw-merge-theme.generated.ts` (consumed by `src/utils/cn.ts`). `vp run check:tokens` verifies token rules and generated-file sync.
- **Theme cascade**:
  - Light defaults live in `@theme` (`@layer theme`). Never use `@theme inline` for themable tokens.
  - Dark overrides live in `[data-theme='dark'], .dark`.
  - Nested light resets live in `:where([data-theme='dark'], .dark) [data-theme='light']` so root consumer overrides in `@theme` or `:root` are never shadowed.
  - Every themable token must be declared in all three blocks (`@theme`, dark override, nested light reset).
  - Portaled overlays use `usePortalContainer()` to mount inside `<VarletProvider>` / `<StyleProvider>` containers so they inherit active theme and scoped `styleVars` automatically.
- **Component styles**: live in `<name>.styles.ts` via `tv`; merge classes with `cn()`. Use only tokens from `src/styles/theme.css` and canonical Tailwind scales — `vp run check:tokens` rejects raw colors, Tailwind default palette classes (e.g. `bg-blue-500`), off-scale radius/duration/ease/z/shadow, `text-var-*`/`text-md`/`text-(length:…)`, `var-elevation-*`, and reducible `[Npx]` values.
- **Color naming**: use `danger`, never `error` (except the form `errorMessage` prop). Use Tailwind `/N` opacity modifiers (e.g. `bg-primary/20`) for translucent colors.
- **CSS bundling**: only `src/styles/{theme,animations}.css` are bundled. Keyframes/utilities use Tailwind v4 `@theme` + `@utility` so consumers can use `styles.css` (zero-config default) or `theme.css` + `styles/<slug>.css` (strict per-component CSS tree-shaking). Never add per-component `.css`.
- **State layers**: hover/focus tint uses a separate `currentColor` state layer via the shared `var-state-layer` utility (`--opacity-hover: 0.12`, `--opacity-focus: 0.2`, 150ms). Runtime custom hover colors use `useHover` + a `pointer-events-none` overlay; disabled/readonly suppresses it. Never fake hover with `hover:bg-*/N` at arbitrary opacities (`/12` or `/[var(--opacity-hover)]` only); pressed stays on ripple/active overlay.

### Semantic Token Cheat Sheet

| Category | Tailwind Utilities / CSS Vars | Values / Notes |
| --- | --- | --- |
| **Surfaces** | `bg-surface`, `bg-surface-container-{lowest,low,,high,highest}`, `bg-inverse-surface` | 7 MD3 surface roles (`default` color role uses `surface-container-high`) |
| **Ink / Text** | `text-on-surface`, `text-on-surface-ink`, `text-on-surface-variant`, `text-inverse-on-surface`, `text-text-disabled` | 5 ink roles: body, strong titles/controls, secondary text, inverse surfaces, disabled ink |
| **Semantic Accents** | `{bg,text,border}-{primary,info,success,warning,danger}` | 20 roles: 5 palettes × `{base, on-*, *-container, on-*-container}` |
| **Outlines & States** | `border-outline`, `border-outline-variant`, `bg-disabled`, `bg-state-hover`, `bg-state-pressed`, `bg-scrim` | 6 roles: control borders, subtle dividers, disabled fills, interaction states, backdrops |
| **Media Overlay** | `bg-media-{backdrop,control-bg,control-hover-bg,control-subtle-bg}`, `text-media-{control-text,control-muted,indicator-text}` | 7 roles for dark media viewers & carousel controls |
| **Shape** | `rounded-shape-{none,xs,sm,md,lg,picker,2xl,xl,full}` | `0`, `4`, `8`, `12`, `16`, `20`, `24`, `28`, `9999` px |
| **Elevation** | `shadow-elevation-0` .. `shadow-elevation-24` | Or `formatElevation(level)` helper |
| **Motion** | `ease-standard`, `ease-material-standard`, `ease-ripple`, `ease-snappy`; `duration-{150,200,250,300}` | Canonical Tailwind durations; curves from `@theme` |
| **Type & Icons** | `text-2xs` (10px), `text-xs` (12px), `text-sm` (14px), `text-base` (16px); icons `size-4` (16px) / `size-4.5` (18px) / `size-5` (20px) / `size-5.5` (22px) | Pair `text-*` with explicit `leading-*` or `leading-[inherit]` when needed |
| **Z-Index** | `z-[var(--z-base)]` (1), `sticky` (10), `nav` (40), `overlay` (50), `popover` (60), `toast` (70) | Non-namespace system tokens consumed via `var(...)` |
| **Opacity** | `--opacity-disabled` (0.6), `--opacity-hover` (0.12), `--opacity-focus` (0.2), `--opacity-pressed` (0.1) | Shared interaction & disabled opacities |

## Pitfalls

- Tailwind v4 `scale-*`/`translate-*` set `scale:`/`translate:`, not `transform:` — list them in `transition-[...]`.
- Don't use `@keyframes ... forwards` on elements whose exit depends on a class change; use transitions + double rAF.
- No `<button>` in `<button>`: use `<span role="button" tabIndex={0}>` and stop pointer/mouse/click propagation.
- Keep the JS and DTS `vp pack` configs separate; add new runtime deps to `neverBundle`.
- Tests import from `vite-plus/test`. `<VarletProvider>` already mounts all `*Host`s; don't mount duplicates.

## New component

1. `src/components/<name>/{index.ts,<name>.tsx,<name>.styles.ts,<name>.test.tsx}`; export from `src/index.ts`.
2. If theme tokens are added or modified, update `src/styles/theme.css` and run `node scripts/generate-tokens.mjs`.
3. Demos in `apps/docs/demos/<slug>/`, pages in `apps/docs/docs/{zh,en}/components/<slug>.mdx`, sidebar for both locales in `apps/docs/rspress.config.ts`.
4. Verify with `vp run check:tokens && vp run typecheck && vp run build && vp run test && vp check && vp run build:docs`.

## Git

- Conventional Commits with scope, e.g. `feat(button): ...`.
- Push `.github/workflows/*` over SSH (`git@github.com:a145789/varlet-react.git`); the `gh` token lacks `workflow` scope.
- Release only via `vp run release [patch|minor|major|<x.y.z>]`; CI publishes on tag. Never publish manually.
