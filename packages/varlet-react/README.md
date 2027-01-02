# @clencat/varlet-react

A modern **React 19 Material Design 3** component library inspired by [Varlet UI](https://github.com/varletjs/varlet), built with `@base-ui/react`, Tailwind CSS v4, and Oxc React Compiler.

- **Docs**: [https://a145789.github.io/varlet-react/](https://a145789.github.io/varlet-react/)
- **Repository**: [https://github.com/a145789/varlet-react](https://github.com/a145789/varlet-react)

> **For AI Agents / LLMs**: Read `node_modules/@clencat/varlet-react/llms.txt` (`@clencat/varlet-react/llms.txt`) or [llms.txt](https://a145789.github.io/varlet-react/llms.txt) for concise setup, CSS tree-shaking manifests, theming recipes, semantic tokens, and React 19 API conventions.

## Installation

```bash
pnpm add @clencat/varlet-react react react-dom
```

## Quick Start

Import styles in your entry CSS after Tailwind CSS v4 (`styles.css` is the recommended zero-config default):

```css
@import 'tailwindcss';
@import '@clencat/varlet-react/styles.css';
/* Optional: only needed when using <Icon name="..." /> from @varlet/icons */
@import '@clencat/varlet-react/icons.css';
```

### CSS Tree-Shaking (Vite Plugin Recommended)

For automatic per-component CSS tree-shaking in Vite, add `@clencat/varlet-react/vite` to `vite.config.ts` (plugin order relative to `@tailwindcss/vite` does not matter; dev mode supports incremental scanning and CSS HMR):

```ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { varletReact } from '@clencat/varlet-react/vite'

export default defineConfig({
  plugins: [varletReact(), tailwindcss()],
})
```

Keep the CSS entry as `@import 'tailwindcss';` + `@import '@clencat/varlet-react/styles.css';`. The plugin rewrites the library import into `theme.css` plus `@source` entries only for components and imperative APIs actually imported. For fallback cases such as re-export wrappers or dynamic usage, configure `packageName`, `include` (component slugs like `'dialog'` or export names like `'Button'`), `scanDirs`, `mode: 'auto' | 'full'`, and `enabled`.

For non-Vite bundlers (Rspack, Next.js, PostCSS-only, etc.), import `theme.css` plus only the component manifests you use:

```css
@import 'tailwindcss';
@import '@clencat/varlet-react/theme.css';
@import '@clencat/varlet-react/styles/provider.css'; /* if using <VarletProvider> */
@import '@clencat/varlet-react/styles/button.css';
@import '@clencat/varlet-react/styles/dialog.css';
```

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

`<VarletProvider>` registers and mounts imperative hosts on demand via a lightweight `host-registry`: the corresponding host component mounts only the first time `dialog` / `snackbar` / `actionSheet` / `imagePreview` / `loadingBar` / `picker` is called, so unused hosts stay out of the JS main bundle and are not scanned into CSS by `styles/provider.css`.

## Highlights

- **React 19 Native**: Direct `ref` props, `<Context value={...}>`, and ref cleanup callbacks.
- **Unbundled Tree-Shakeable ESM**: Fine-grained multi-module output with `'use client';` RSC support and `sideEffects: ["**/*.css"]`.
- **Oxc React Compiler**: Pre-compiled library output with zero Babel dependencies.
- **Material Design 3 + Tailwind CSS v4**: Light & dark themes via native `@theme` CSS custom properties, automatic portal theme & `<StyleProvider>` token inheritance, automatic CSS tree-shaking via the `@clencat/varlet-react/vite` plugin (manual manifests for non-Vite bundlers), and `tailwind-variants`.
- **Typed Tokens**: `md3LightTokens`, `md3DarkTokens`, and `VarletTokenName` are generated from `theme.css` at build time, so scoped `<StyleProvider />` overrides stay in sync with the `@theme` tokens.
- **Base UI Primitives**: Accessible overlays, menus, tabs, forms, selects, sliders, and toggles powered by `@base-ui/react`.
- **7 Built-in Locales**: `zhCN`, `enUS`, `zhTW`, `zhHK`, `jaJP`, `arEG`, `faIR`.

## Acknowledgements

Design aesthetics and component taxonomy are inspired by [Varlet UI](https://github.com/varletjs/varlet).

## License

MIT
