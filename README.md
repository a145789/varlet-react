# varlet-react

A modern **React 19 Material Design 3** component library inspired by [Varlet UI](https://github.com/varletjs/varlet), built for maximum **AI-agent comprehension**, React-native ergonomics, and zero legacy shims.

## Highlights

- **React 19.3 Only**: Native `ref` props (zero `forwardRef`), `<Context value={...}>`, and ref cleanup callbacks.
- **Oxc Rust React Compiler 1.0**: Pre-compiled library output via `oxc-transform-react` + `@vitejs/plugin-react` (`react({ compiler: { target: '19' } })`), with zero Babel dependencies.
- **Base UI Primitives**: Accessible overlays, menus, tooltips, accordions, tabs, switches, checkboxes, radios, sliders, counters, selects, and forms built on `@base-ui/react`.
- **MD3 Light & Dark + Tailwind CSS v4**: Pure Material Design 3 semantic color roles (`default`, `primary`, `info`, `success`, `warning`, `danger`) with `@theme inline`, `@source "./"`, and `tailwind-variants`.
- **TypeScript 7 + `isolatedDeclarations`**: Fast, explicit declaration generation and full JSDoc prop contracts.
- **7 Built-in Locales**: `zhCN`, `enUS`, `zhTW`, `zhHK`, `jaJP`, `arEG`, `faIR`.
- **Unified Toolchain (`vite-plus`)**: `vp lint`, `vp fmt`, `vp check`, `vp pack`, and `vp test` (Vitest 5).
- **Rspress v2 Docs**: Single-source-of-truth demos inside a fixed mobile preview iframe with theme/language handshake sync and native `llms.txt` / `llms-full.txt` output.

## Quick Start

```bash
pnpm add varlet-react react react-dom
```

Import styles in your app entry CSS (after `@import 'tailwindcss';`):

```css
@import 'tailwindcss';
@import 'varlet-react/styles.css';
/* Optional: only needed when using <Icon name="..." /> from @varlet/icons */
@import 'varlet-react/icons.css';
```

Wrap your app with `<VarletProvider>`:

```tsx
import { Button, VarletProvider, zhCN } from 'varlet-react'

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

## MVP Components (35 Families)

- **Basic**: `Button`, `Icon`, `Fab`, `Link`, `Loading`
- **Layout**: `Space`, `Divider`, `Cell`
- **Display**: `Avatar` (`AvatarGroup`), `Badge`, `Card`, `Chip`, `Collapse`, `Image`, `Progress`, `Skeleton`
- **Navigation**: `AppBar`, `BottomNavigation`, `Tabs`
- **Form**: `Input`, `Select`, `Radio` (`RadioGroup`), `Checkbox` (`CheckboxGroup`), `Switch`, `Slider`, `Counter`, `Form` (`Field`)
- **Feedback & Overlay**: `Alert`, `Dialog` (`dialog`), `Popup`, `Overlay`, `ActionSheet` (`actionSheet`), `Snackbar` (`snackbar`), `Menu`, `Tooltip`

## Monorepo Commands

```bash
pnpm install      # Install dependencies (pnpm 12)
pnpm dev:docs     # Start Rspress v2 docs dev server
pnpm build        # Build varlet-react (ESM + .d.ts + styles)
pnpm build:docs   # Build Rspress v2 docs + llms.txt
pnpm typecheck    # TypeScript 7 strict + isolatedDeclarations check
pnpm test         # Run Vitest unit tests via vite-plus
pnpm check        # Run Oxlint + Oxfmt checks
```

See [AGENTS.md](./AGENTS.md) for the authoritative AI-agent architecture and contribution contract.

## License

MIT
