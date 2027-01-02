# varlet-react

A modern **React 19 Material Design 3** component library inspired by [Varlet UI](https://github.com/varletjs/varlet), built for maximum **AI-agent comprehension**, React-native ergonomics, and zero legacy shims.

- **Docs**: [https://a145789.github.io/varlet-react/](https://a145789.github.io/varlet-react/)
- **Repository**: [https://github.com/a145789/varlet-react](https://github.com/a145789/varlet-react)

> **For AI Agents / LLMs**: Read `node_modules/@clencat/varlet-react/llms.txt` (`@clencat/varlet-react/llms.txt`) or [llms.txt](https://a145789.github.io/varlet-react/llms.txt) for concise setup, CSS tree-shaking manifests, theming recipes, semantic tokens, and React 19 API conventions.

## Highlights

- **React 19.3 Only**: Native `ref` props (zero `forwardRef`), `<Context value={...}>`, and ref cleanup callbacks.
- **Oxc Rust React Compiler 1.0**: Pre-compiled library output via `oxc-transform-react` + `@vitejs/plugin-react` (`react({ compiler: { target: '19' } })`), with zero Babel dependencies.
- **Base UI Primitives**: Accessible overlays, menus, tooltips, accordions, collapsibles, tabs, switches, checkboxes, radios, sliders, counters, selects, autocomplete, OTP field, toggle groups, and forms built on `@base-ui/react`.
- **MD3 Light & Dark + Tailwind CSS v4**: Pure Material Design 3 semantic color roles (`default`, `primary`, `info`, `success`, `warning`, `danger`) with native `@theme`, automatic portal theme inheritance, automatic per-component CSS tree-shaking via the `@clencat/varlet-react/vite` plugin (manual manifests for non-Vite bundlers), and `tailwind-variants`.
- **TypeScript 7 + `isolatedDeclarations`**: Fast, explicit declaration generation and full JSDoc prop contracts.
- **7 Built-in Locales**: `zhCN`, `enUS`, `zhTW`, `zhHK`, `jaJP`, `arEG`, `faIR`.
- **Unified Toolchain (`vite-plus`)**: `vp lint`, `vp fmt`, `vp check`, `vp pack`, and `vp test` (Vitest 5).
- **Rspress v2 Docs**: Single-source-of-truth demos inside a fixed mobile preview iframe with theme/language handshake sync and native `llms.txt` / `llms-full.txt` output.

## Quick Start

```bash
pnpm add @clencat/varlet-react react react-dom
```

Import styles in your app entry CSS (after `@import 'tailwindcss';`). `styles.css` is the recommended zero-config default:

```css
@import 'tailwindcss';
@import '@clencat/varlet-react/styles.css';
/* Optional: only needed when using <Icon name="..." /> from @varlet/icons */
@import '@clencat/varlet-react/icons.css';
```

For automatic CSS tree-shaking in Vite, add the `@clencat/varlet-react/vite` plugin to `vite.config.ts` (plugin order relative to `@tailwindcss/vite` does not matter; dev mode supports incremental scanning and CSS HMR):

```ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { varletReact } from '@clencat/varlet-react/vite'

export default defineConfig({
  plugins: [varletReact(), tailwindcss()],
})
```

The plugin rewrites `@clencat/varlet-react/styles.css` into `theme.css` plus `@source` entries only for components and imperative APIs actually imported. Fallback options: `packageName`, `include` (component slugs like `'dialog'` or export names like `'Button'`), `scanDirs`, `mode: 'auto' | 'full'`, and `enabled`. For non-Vite bundlers (Rspack, Next.js, PostCSS-only, etc.), manually import `theme.css` + `styles/<slug>.css`.

Wrap your app with `<VarletProvider>`:

```tsx
import { Button, VarletProvider, zhCN } from '@clencat/varlet-react'

export function App() {
  return (
    <VarletProvider theme="system" locale={zhCN}>
      <Button variant="filled" color="primary">
        Hello Varlet React
      </Button>
    </VarletProvider>
  )
}
```

`<VarletProvider>` registers and mounts imperative hosts on demand via a lightweight `host-registry` the first time `dialog` / `snackbar` / `actionSheet` / `imagePreview` / `loadingBar` / `picker` is called; unused hosts stay out of the JS main bundle and are not scanned into CSS by `styles/provider.css`.

## Components (75 Public Families + 4 Hooks)

- **Basic & Styling**: `StyleProvider`, `Button`, `ButtonGroup`, `Fab`, `Breadcrumbs` (`Breadcrumb`), `Link`, `Cell`, `Icon`, `Image`, `Avatar` (`AvatarGroup`), `Loading`, `Chip`, `Badge`, `Ellipsis`, `ShimmerText`, `Paper`
- **Display & Layout**: `Space`, `Layout` (`Row`, `Col`), `Sticky`, `Divider`, `Card`, `Skeleton`, `Collapse`, `CollapseTransition`, `Progress`, `List`, `Swipe` (`SwipeItem`), `Steps` (`Step`), `ImagePreview` (`imagePreview`), `Result`, `Table`, `DataTable`, `Pagination`, `Watermark`, `Code`
- **Navigation**: `Tabs`, `IndexBar` (`IndexAnchor`), `AppBar`, `BottomNavigation`, `RailNavigation` (`RailNavigationItem`), `TreeMenu`
- **Feedback, Motion & Pickers**: `Alert`, `Drag`, `Snackbar` (`snackbar`), `ActionSheet` (`actionSheet`), `FloatingPanel`, `Dialog` (`dialog`), `PullRefresh`, `Overlay`, `Popup`, `Menu`, `MenuSelect` (`MenuOption`), `Tooltip`, `BackTop`, `LoadingBar` (`loadingBar`), `CountTo`, `Countdown`, `Picker` (`picker`), `DatePicker`, `TimePicker`, `Signature`
- **Form**: `Form` (`Field`), `Input`, `DateInput`, `OtpInput`, `AutoComplete`, `Select`, `SegmentedButtons` (`SegmentedButton`), `Radio` (`RadioGroup`), `Checkbox` (`CheckboxGroup`), `Counter`, `Switch`, `Slider`, `Rate`, `Uploader`
- **Hooks**: `useRipple`, `useInView` (Lazy), `useHover`, `useControllableState`

*(Internal shared decorator `FieldDecorator` powers `Input`, `Select`, `DateInput`, and `AutoComplete`.)*

## Monorepo Commands

```bash
vp install          # Install dependencies (pnpm 12 under the hood)
vp run dev:docs     # Start Rspress v2 docs dev server
vp run build        # Build varlet-react (ESM + .d.ts + styles)
vp run build:docs   # Build Rspress v2 docs + llms.txt
vp run check:tokens # Validate design tokens and generated token sync
vp run typecheck    # TypeScript 7 strict + isolatedDeclarations check
vp run test         # Run Vitest unit tests via vite-plus
vp check            # Run Oxlint + Oxfmt checks
```

See [AGENTS.md](./AGENTS.md) for the authoritative AI-agent architecture and contribution contract.

## Acknowledgements

Design aesthetics and component taxonomy are inspired by [Varlet UI](https://github.com/varletjs/varlet).

## License

MIT
