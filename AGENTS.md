# AGENTS.md

`@clencat/varlet-react`: a React 19 + Base UI + Tailwind CSS v4 port of Vue Varlet (MD3 Light/Dark only).

Reference (read-only): `d:\work_space\fork\varlet` — source of truth for visuals, tokens, locale strings, icon names, docs copy, and demo scenarios.

## Priorities

1. Flat, explicit, self-contained code an agent can read in one pass. No metaprogramming or prop factories.
2. React 19 + Base UI idioms. Never port Vue patterns.
3. Visual and interaction parity with Vue Varlet. Only the MD2 theme is dropped.

## Verify (repo root)

```bash
vp run check:tokens && vp run check:parity && vp run typecheck && vp run build && vp run test && vp check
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
- No Vue-isms: `modelValue`, `show`, `withInstall`, `createNamespace`, ….

## Styling

Background: [docs/agents/style-parity-plan.md](docs/agents/style-parity-plan.md).

- Styles in `<name>.styles.ts` via `tv`; merge with `cn()`. Use only tokens from `src/styles/theme.css` — `vp run check:tokens` rejects raw colors, palette classes, off-scale radius/duration/ease/z/shadow, `text-var-*`/`text-md`/`text-(length:…)`, `var-elevation-*`, and reducible `[Npx]` spacing/size/text/leading classes (use the canonical Tailwind scale).
- Theme tokens must be declared in BOTH the light and dark blocks of `theme.css` (nested `<VarletProvider theme="dark">` relies on it) and mirrored in `src/tokens/tokens.ts`.
- Tokens live in `src/styles/theme.css` `@theme` (Tailwind namespaces: `--color-*`, `--radius-shape-*`, `--shadow-elevation-*`, `--ease-*`, `--text-2xs`) with dark overrides under `[data-theme='dark']`. Never use `@theme inline` for themable tokens. No per-component CSS variables; consumers customize via `@theme` overrides and `className`/`classNames`.
- Sizes/spacing/type use Tailwind's default scale by pixel value (Vue 14px → `text-sm`, 36px → `h-9`; 10px → `text-2xs`). Pair `text-*` with `leading-*` from Vue, or `leading-[inherit]` when Vue sets none.
- Every style line implementing a Vue token ends with `// vue: --token …` (see `specs/vue/<slug>.json`); `check:parity` resolves the classes and compares values.
- If Vue has no style for it, add none (no focus rings, brightness hovers, letter-spacing, extra transitions). Divergence requires an approved entry in `specs/deviations.json`.
- Use `danger`, never `error` (except the form `errorMessage` prop).
- Only `src/styles/{theme,animations}.css` are bundled. Keyframes/utilities use Tailwind v4 `@theme` + `@utility` for CSS tree-shaking (consumers can import `theme.css` + `styles/<slug>.css`); never add per-component `.css`.
- Hover/focus tint is a separate `currentColor` state layer: use the shared `var-state-layer` utility (hover `--opacity-hover` 0.12; focus `--opacity-focus` 0.2; 150ms). Runtime custom hover colors use `useHover` + a `pointer-events-none` overlay; disabled/readonly suppresses it.
- Never fake hover with `hover:bg-*/N` at another opacity (`/12` or `/[var(--opacity-hover)]` only); pressed stays on ripple/active overlay.

## Style change workflow

1. Read `specs/vue/<slug>.json` (+ Vue `.less` for structure/transitions).
2. Copy values into Tailwind classes with `// vue:` annotations; never estimate.
3. Run `check:tokens` and `check:parity`. Never raise `scripts/style-baseline.json`.

## Pitfalls

- Tailwind v4 `scale-*`/`translate-*` set `scale:`/`translate:`, not `transform:` — list them in `transition-[...]`.
- Don't use `@keyframes ... forwards` on elements whose exit depends on a class change; use transitions + double rAF.
- No `<button>` in `<button>`: use `<span role="button" tabIndex={0}>` and stop pointer/mouse/click propagation.
- Keep the JS and DTS `vp pack` configs separate; add new runtime deps to `neverBundle`.
- Tests import from `vite-plus/test`. `<VarletProvider>` already mounts all `*Host`s; don't mount duplicates.

## New component

1. `src/components/<name>/{index.ts,<name>.tsx,<name>.styles.ts,<name>.test.tsx}`; export from `src/index.ts`.
2. Demos in `apps/docs/demos/<slug>/`, pages in `apps/docs/docs/{zh,en}/components/<slug>.mdx`, sidebar for both locales in `apps/docs/rspress.config.ts`.
3. Parity: run `node scripts/extract-vue-spec.mjs <slug>`, port all Vue tokens as annotated classes, add the slug to `specs/parity-migrated.json`, and run `node scripts/check-demo-parity.mjs <slug>`.

## Git

- Conventional Commits with scope, e.g. `feat(button): ...`.
- Push `.github/workflows/*` over SSH (`git@github.com:a145789/varlet-react.git`); the `gh` token lacks `workflow` scope.
- Release only via `vp run release [patch|minor|major|<x.y.z>]`; CI publishes on tag. Never publish manually.
