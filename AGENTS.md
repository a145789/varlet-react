# varlet-react AI Agent Development Charter

Welcome, AI Agent. This document is the authoritative contract for building and maintaining `varlet-react`.

## 1. Priority Order

1. **AI Agent Comprehension First** — flat, explicit, self-contained files; zero metaprogramming or dynamic prop factories.
2. **React 19 + Base UI Idioms** — follow native React 19 patterns and `@base-ui/react` conventions instead of porting Vue patterns.
3. **Varlet Visual & Interaction Parity** — only Vue's legacy MD2 *theme* is dropped (MD3 Light & Dark themes only); component silhouettes, variants, proportions, and mobile preview interactions should closely match Vue Varlet.

Reference repo (read-only): `d:\work_space\fork\varlet` (use for MD3 tokens, locale strings, icon names, docs copy, and demo scenarios).

## 2. Tech Stack & Non-Negotiables

- **Package manager**: `pnpm@12.31.0` (registry: `https://registry.npmmirror.com`)
- **Toolchain**: `vite-plus` (`vp` CLI for `lint`, `fmt`, `check`, `pack`, `test`, `staged`)
- **TypeScript**: `7.1.2` with `strict: true`, `isolatedDeclarations: true`, `verbatimModuleSyntax: true`, `erasableSyntaxOnly: true`
  - Every exported function/component MUST have an explicit return type (e.g. `: ReactNode`, `: string`).
  - Every exported Props interface MUST have JSDoc comments on props with `@default` tags where applicable.
  - Use `import type { ... }` for type-only imports.
  - Do NOT use TypeScript `enum`, `namespace`, or parameter properties (`erasableSyntaxOnly`).
  - **TS project layout**: shared `compilerOptions` live in `tsconfig.base.json`; root `tsconfig.json` only covers root `vite.config.ts`; `packages/varlet-react/tsconfig.json` covers `src` + `vite.config.ts`; `apps/docs/tsconfig.json` covers `demos`/`theme`/`rspress.config.ts`/`env.d.ts` and maps `varlet-react` to library `src`. Root `pnpm typecheck` runs root `tsc --noEmit` plus every workspace package's `typecheck` (`tsc --noEmit`).
- **React**: `19.3.1` only (NO backward compatibility)
  - Accept `ref` directly as a regular prop. **NEVER use `forwardRef`**.
  - Use `<Context value={...}>`. **NEVER use `<Context.Provider>`**.
  - Use ref cleanup callbacks (`ref={(el) => { ...; return () => cleanup() }}`) for imperative DOM listeners.
- **React Compiler 1.0 (Oxc Rust)**: enabled natively in Rust via `oxc-transform-react` + `@vitejs/plugin-react` (`react({ compiler: { target: '19' } })`) in both library build (`vp pack`) and tests (`vp test`), with zero Babel dependencies.
  - **DO NOT manually write `useMemo`, `useCallback`, or `React.memo`** unless proven necessary for a non-React external subscription identity edge case.
  - Strictly obey Rules of React (`react/rules-of-hooks: error`, pure render, never mutate props/state/context).
- **React Compiler & `vp pack` invariants**:
  - Do NOT call `setState` synchronously inside `useEffect` / `useLayoutEffect` (`react(set-state-in-effect)` causes React Compiler to skip optimizing the component). Derive values during render or mutate DOM CSS variables directly via ref (as in `FieldDecorator`).
  - Keep `vp pack` split into separate JS (`dts: false` + Oxc React Compiler) and DTS (`dts: { dtsOnly: true }`) configs so declaration output is never stripped.
- **RSC Compatibility**: Library entry bundle includes `'use client';` banner so Next.js / RSC consumers work out of the box.

## 3. API & Naming Conventions (Base UI Style)

- **Controlled / Uncontrolled pairs**:
  - Value components: `value` / `defaultValue` / `onValueChange`
  - Overlay / open components: `open` / `defaultOpen` / `onOpenChange`
  - Toggle / check components: `checked` / `defaultChecked` / `onCheckedChange`
- **Flat vs Compound vs Imperative APIs**:
  - High-frequency feedback/display components (`Dialog`, `Card`, `Alert`, `Cell`) support convenient **flat props** AND **compound subcomponents** (`Dialog.Root`, `Dialog.Popup`, etc.).
  - Imperative APIs are strictly **lowercase** (`dialog.open()`, `dialog.close()`, `snackbar.open()`) and separated from PascalCase declarative components (`<Dialog />`).
  - Parent-child list/group components (`Tabs`, `Menu`, `Select`, `RadioGroup`, `CheckboxGroup`) use **Base UI Namespace style** (`Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`).
- **Polymorphism**: use `render` prop (from `@base-ui/react`). **NEVER use `asChild` or `cloneElement`**.
- **Slot customization**: compound components accept `classNames?: { slotName?: string }` instead of exploding into dozens of `*Class` / `*Style` props.
- **State styling**: prefer `data-*` attributes (`data-open`, `data-disabled`, `data-checked`, `data-pressed`, `data-starting-style`, `data-ending-style`).
- **Orthogonal visual props**: avoid conflicting booleans (e.g., `Button` uses `variant="filled" | "tonal" | "outlined" | "text" | "elevated"` + `color="default" | "primary" | "info" | "success" | "warning" | "danger"`).
- **No Vue-isms**: no `withInstall`, no `withPropsDefaultsSetter`, no `modelValue`, no `show` prop for overlays, no `defineListenerProp` array listeners, no `createNamespace` dynamic class builders.

## 4. Icons & Assets

- Internal component icons (e.g., Dialog close button, Button loading spinner) MUST use lightweight **inline SVGs** so components never break when an icon font isn't loaded.
- External icon slots (`startIcon`, `endIcon`, `prefix`, `suffix`, etc.) MUST be typed as `ReactNode` (never locked to `string`).
- `<Icon>` wraps `@varlet/icons` font CSS (`varlet-react/icons.css`) and supports image URLs automatically.

## 5. Design Token & CSS Contract (MD3 Only + Tailwind CSS v4)

- **MD3 Light & Dark themes only** — NO legacy MD2 theme packs; component default shapes/variants should still match Vue Varlet's visual identity in the mobile preview.
- **3-tier token architecture** (`packages/varlet-react/src/styles/theme.css`, mirrored 1:1 in typed `packages/varlet-react/src/tokens/tokens.ts` and exported as `md3LightTokens` / `md3DarkTokens` / `VarletTokenName`):
  1. **Tier 1A (`:root`)** — theme-invariant global tokens (typography, icon sizes, `--shape-*`, motion curves & durations, `--z-*`, state opacities, elevation shadow opacities, fixed scrim/media overlay colors).
  2. **Tier 1B & Tier 2 (`:root, [data-theme='light']` and `[data-theme='dark'], .dark`)** — MD3 semantic `--hsl-*` / `--color-*` palette plus Vue Varlet component-scoped tokens.
  3. **Tier 3 (`@theme inline`)** — Tailwind CSS v4 bridge mapping Tier 1 tokens to utility classes.
- **CSS inheritance invariant**: Because CSS custom properties resolve `var(...)` at computed-value time and inherit into nested `<div data-theme="dark">` subtrees rendered by `<VarletProvider theme="dark">`, **EVERY** theme-dependent Tier 1 and Tier 2 token MUST be declared in BOTH `:root, [data-theme='light']` AND `[data-theme='dark'], .dark`.
- **Canonical token tables (single source of truth — never improvise outside these scales)**:
  - **Colors / Surfaces / Outlines**: `surface`, `on-surface`, `on-surface-ink`, `on-surface-variant`, `surface-container-{lowest,low,,high,highest}`, `inverse-surface`, `inverse-on-surface`, `outline` (interactive control boundaries: `#79747E` light / `#938F99` dark), `outline-variant` (subtle dividers/hairlines: `#CBC4CF` light / `#49454F` dark), `disabled`, `text-disabled`, and unified 6-color semantic palette `default | primary | info | success | warning | danger` (with `on-*`, `*-container`, `on-*-container`). Never mix `error` and `danger` (only form validation messages use `errorMessage`).
  - **Scrim, State Layers & Media Overlays**: `bg-scrim` (`rgba(0,0,0,0.6)`), `state-hover`, `state-pressed`, `media-backdrop`, `media-control-bg`, `media-control-hover-bg`, `media-control-subtle-bg`, `media-control-text`, `media-control-muted`, `media-indicator-text`.
  - **Shape Scale** (prefixed `--shape-*` to avoid colliding with Tailwind's `--radius-*`): `rounded-shape-none` (`0px`), `rounded-shape-xs` (`4px`), `rounded-shape-sm` (`8px`), `rounded-shape-md` (`12px`), `rounded-shape-lg` (`16px`), `rounded-shape-picker` (`20px`), `rounded-shape-xl` (`28px`), `rounded-shape-full` (`9999px`).
  - **Motion Scale**: easings `ease-standard` (`var(--cubic-bezier)` = `cubic-bezier(0.25, 0.8, 0.5, 1)`) and `ease-ripple` (`var(--ripple-cubic-bezier)` = `cubic-bezier(0.68, 0.01, 0.62, 0.6)`); durations `duration-150` (`--duration-fast`), `duration-200` (`--duration-normal`), `duration-250` (`--duration-standard`), `duration-300` (`--duration-slow`).
  - **Z-Index Scale**: `z-[var(--z-base)]` (`1`), `z-[var(--z-sticky)]` (`10`), `z-[var(--z-nav)]` (`40`), `z-[var(--z-overlay)]` (`50`), `z-[var(--z-popover)]` (`60`), `z-[var(--z-toast)]` (`70`). Local stacking within a component may use `z-0`, `z-10`, `z-20`.
  - **Elevation**: `var-elevation-0` .. `var-elevation-24` (from `src/styles/elevation.css`, via `formatElevation()`).
  - **Typography & Icons**: `--font-size-{xs,sm,md,lg}` (`10/12/14/16px`) and `--icon-size-{xs,sm,md,lg}` (`16/18/20/22px`). Do NOT override Tailwind's `--text-xs/sm/base/lg`, `--radius-xs/sm/md/lg/xl`, or `--ease-in/out/in-out`. `--text-md` maps to `14px`, and `--text-var-{xs,sm,md,lg}` mirror `--font-size-*`.
- **Forbidden CSS patterns** (enforced by `pnpm check:tokens`):
  - No raw `#hex`, `rgb(...)`, `rgba(...)`, `hsl(...)`, `hsla(...)` color literals in `**/*.styles.ts`.
  - No Tailwind default color palette classes (`slate|gray|zinc|neutral|stone|red|...|white|black`) in `components/**/*.{ts,tsx}`.
  - No undefined semantic Tailwind color classes or unreferenced dead Tier 2 tokens.
  - No `ease-[...]`, `ease-in`, `ease-out`, `ease-in-out`, `duration-[...]`, or durations outside `{150, 200, 250, 300}`.
  - No arbitrary MD3 radii (`rounded-[4|8|12|16|20|28px]`) or default `rounded-{sm,md,lg,xl,2xl,3xl}`.
  - No Tailwind shadows (`shadow-{sm,md,lg,xl,2xl}`), placeholder animations (`animate-{pulse,bounce,spin}`), or arbitrary numeric `z-[\d+]`.
- Default target: **Tailwind CSS v4** projects (`varlet-react/styles.css` includes `@source "./";` and `@theme inline`).
- Define component styles in `<name>.styles.ts` using `tailwind-variants` (`tv`). Merge user `className` with `cn()` (`clsx` + extended `tailwind-merge` aware of `shape-*`, `text-md`/`text-var-*`, `ease-standard`/`ease-ripple`).
- Only put complex animations, keyframes, and elevation shadows into plain CSS files wrapped in `@layer components`.
- **CSS bundling invariant**: `scripts/build-styles.mjs` only bundles `src/styles/{theme,elevation,animations}.css`. Put reusable `@keyframes` and complex animation rules in `src/styles/animations.css` wrapped in `@layer components` instead of creating unbundled per-component `.css` files.

## 6. Transitions, Mobile Gestures & Base UI Coverage

- **Standard enter/exit transitions**: use Base UI `data-[starting-style]` / `data-[ending-style]` + Tailwind CSS transitions (zero heavy animation libraries).
- **Tailwind CSS v4 transform transition trap**: Tailwind v4 emits individual `scale:` and `translate:` properties instead of `transform:`. Never pair `scale-*` / `translate-*` with `transition-[opacity,transform]` alone — either use explicit `[transform:...]` with `transition-[transform,...]` + `will-change-transform`, or list `scale` / `translate` explicitly in `transition-[...]`.
- **Exit fade-out trap**: Never put `@keyframes ... forwards` on elements whose exit relies on a CSS attribute/class override (e.g. Ripple fade-out) — use pure CSS transitions + double-rAF instead.
- **Valid HTML nesting**: Never render `<button>` inside `<button>` (e.g. closable chips inside `<Select.Trigger>` must use `<span role="button" tabIndex={0}>` stopping `pointerDown`/`mouseDown`/`click`).
- **Mobile gesture components**: use lightweight native Pointer Events + CSS Transform hooks (no Framer Motion / heavy gesture deps).
- **Wrap `@base-ui/react/*` whenever available**:
  `Button`, `Dialog`, `AlertDialog`, `Popup/Drawer`, `Menu`, `Tooltip`, `Popover`, `Select`, `AutoComplete (Combobox)`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `Slider`, `Tabs`, `Collapse (Accordion)`, `CollapseTransition (Collapsible)`, `Progress`, `Divider (Separator)`, `Form/Field`, `Input`, `OtpInput`, `Counter (NumberField)`, `SegmentedButtons (ToggleGroup)`, `Snackbar (Toast)`.
- **Build custom mobile primitives only when Base UI lacks them**:
  `Swipe`, `PullRefresh`, `FloatingPanel`, `Picker`, `DatePicker`, `TimePicker`, `Drag`, `Signature`, `ImagePreview`, `AppBar`, `BottomNavigation`, `RailNavigation`, `ActionSheet`, `IndexBar`, `List`, `Sticky`, `BackTop`, `Cell`, `Card`, `Chip`, `Paper`, `Avatar`, `Rate`, `Steps`, `Skeleton`, `Result`, `Uploader`, `Pagination`, `DataTable`, `TreeMenu`, `Countdown`, `CountTo`, `ShimmerText`, `Watermark`.
- Reuse `@varlet/icons`, `@varlet/shared`, and `@varlet/touch-emulator` directly.

## 7. Component Folder Template

```text
packages/varlet-react/src/components/<name>/
├── index.ts              # Explicit public component & type exports
├── <name>.tsx            # Component implementation (clean, flat, documented)
├── <name>.styles.ts      # tailwind-variants definitions using MD3 tokens
├── (animations in src/styles/animations.css; avoid unbundled per-component .css)
└── <name>.test.tsx       # Vitest + Testing Library unit tests
```

## 8. Docs & Git Conventions

- **Docs**: Rspress v2 (`apps/docs`) with `@rspress/plugin-preview` (`iframe-fixed`) for single-source-of-truth demos + `@varlet/touch-emulator` + `<VarletProvider>` dark/lang sync, and `llms: true`.
- **Git**: Conventional Commits (`chore(repo): ...`, `feat(core): ...`, `feat(button): ...`, `docs(site): ...`), small milestone commits, `.vite-hooks` + `vp staged` pre-commit check.
- **Pre-mounted Hosts (test hygiene)**: `<VarletProvider>` already mounts `<DialogHost />`, `<SnackbarHost />`, `<ActionSheetHost />`, `<ImagePreviewHost />`, `<LoadingBarHost />`, and `<PickerHost />`. Do NOT mount duplicate `*Host` components inside `<VarletProvider>` in unit tests.
- **GitHub Pages & SSH workflow**:
  - Push `.github/workflows/*` via SSH (`git@github.com:a145789/varlet-react.git`) because the local `gh` OAuth token has `repo` scope only (no `workflow` scope).
  - CI overrides `.npmrc` China mirror with `--registry=https://registry.npmjs.org` and builds docs with `DOCS_BASE=/varlet-react/`.
- **Demo parity check**: Run `node scripts/check-demo-parity.mjs <slug...>` before committing visual/demo alignment batches.
- **Vue MD3 spec & parity audit**: Run `node scripts/extract-vue-spec.mjs <slug...>` to inspect Vue Varlet MD3 light/dark tokens, transitions, `@keyframes`, and directive flags; run `node scripts/audit-parity.mjs` (`--json` supported) to audit visual/motion gaps across components.
- **Verification workflow** (run from repo root after any change):
  1. `pnpm check:tokens` (CSS token & Tailwind v4 contract guardrail)
  2. `pnpm typecheck`
  3. `pnpm build`
  4. `pnpm test`
  5. `vp check` (lint + format)
  6. `pnpm build:docs` (when docs or public exports change)
