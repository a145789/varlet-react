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
- **React**: `19.3.1` only (NO backward compatibility)
  - Accept `ref` directly as a regular prop. **NEVER use `forwardRef`**.
  - Use `<Context value={...}>`. **NEVER use `<Context.Provider>`**.
  - Use ref cleanup callbacks (`ref={(el) => { ...; return () => cleanup() }}`) for imperative DOM listeners.
- **React Compiler 1.0 (Oxc Rust)**: enabled natively in Rust via `oxc-transform-react` + `@vitejs/plugin-react` (`react({ compiler: { target: '19' } })`) in both library build (`vp pack`) and tests (`vp test`), with zero Babel dependencies.
  - **DO NOT manually write `useMemo`, `useCallback`, or `React.memo`** unless proven necessary for a non-React external subscription identity edge case.
  - Strictly obey Rules of React (`react/rules-of-hooks: error`, pure render, never mutate props/state/context).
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

## 5. Styling System (MD3 Only + Tailwind CSS v4)

- **MD3 Light & Dark themes only** — NO legacy MD2 theme packs; component default shapes/variants should still match Vue Varlet's visual identity in the mobile preview.
- **Border token roles**: use `outline` (`#79747E` light / `#938F99` dark) for interactive control boundaries (`Switch`, `Input`, `Select`, `Outlined` buttons/chips, etc.) and `outline-variant` (`#CBC4CF` light / `#49454F` dark) for subtle dividers and hairlines.
- **Standard Tailwind v4 text scale**: do NOT override `--text-xs`, `--text-sm`, or `--text-lg` in `@theme inline` (`text-xs = 12px`, `text-sm = 14px`, `text-base = 16px`, `text-lg = 18px`). `--text-md` is aliased to `0.875rem` (`14px`).
- **Unified 6-color semantic palette**: `default | primary | info | success | warning | danger` across all component props and Tailwind v4 MD3 tokens. Never mix `error` and `danger` (only form validation messages use `errorMessage`).
- Default target: **Tailwind CSS v4** projects (`varlet-react/styles.css` includes `@source "./";` and `@theme inline`).
- Primary themes live in `packages/varlet-react/src/styles/theme.css`:
  - `:root, [data-theme='light']` → MD3 Light CSS variables
  - `[data-theme='dark'], .dark` → MD3 Dark CSS variables
  - `@theme inline` → maps MD3 roles into Tailwind v4 tokens (`bg-primary`, `text-on-primary`, `bg-danger`, `bg-surface-container-high`, `text-on-surface-variant`, `border-outline`, etc.)
- Define component styles in `<name>.styles.ts` using `tailwind-variants` (`tv`). Merge user `className` with `cn()` (`clsx` + `tailwind-merge`).
- Only put complex animations, keyframes, and elevation shadows into plain CSS files wrapped in `@layer components`.

## 6. Transitions, Mobile Gestures & Base UI Coverage

- **Standard enter/exit transitions**: use Base UI `data-[starting-style]` / `data-[ending-style]` + Tailwind CSS transitions (zero heavy animation libraries).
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
├── <name>.css            # Optional: only keyframes/complex CSS in @layer components
└── <name>.test.tsx       # Vitest + Testing Library unit tests
```

## 8. Docs & Git Conventions

- **Docs**: Rspress v2 (`apps/docs`) with `@rspress/plugin-preview` (`iframe-fixed`) for single-source-of-truth demos + `@varlet/touch-emulator` + `<VarletProvider>` dark/lang sync, and `llms: true`.
- **Git**: Conventional Commits (`chore(repo): ...`, `feat(core): ...`, `feat(button): ...`, `docs(site): ...`), small milestone commits, `.vite-hooks` + `vp staged` pre-commit check.
- **Verification workflow** (run from repo root after any change):
  1. `pnpm typecheck`
  2. `pnpm build`
  3. `pnpm test`
  4. `vp check` (lint + format)
  5. `pnpm build:docs` (when docs or public exports change)
