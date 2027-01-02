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

### CSS Tree-Shaking (Optional)

For strict per-component CSS tree-shaking, replace `@clencat/varlet-react/styles.css` with `@clencat/varlet-react/theme.css` plus only the component manifests you import:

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

## Highlights

- **React 19 Native**: Direct `ref` props, `<Context value={...}>`, and ref cleanup callbacks.
- **Unbundled Tree-Shakeable ESM**: Fine-grained multi-module output with `'use client';` RSC support and `sideEffects: ["**/*.css"]`.
- **Oxc React Compiler**: Pre-compiled library output with zero Babel dependencies.
- **Material Design 3 + Tailwind CSS v4**: Light & dark themes via native `@theme` CSS custom properties, automatic portal theme & `<StyleProvider>` token inheritance, and `tailwind-variants`.
- **Typed Tokens**: `md3LightTokens`, `md3DarkTokens`, and `VarletTokenName` are generated from `theme.css` at build time, so scoped `<StyleProvider />` overrides stay in sync with the `@theme` tokens.
- **Base UI Primitives**: Accessible overlays, menus, tabs, forms, selects, sliders, and toggles powered by `@base-ui/react`.
- **7 Built-in Locales**: `zhCN`, `enUS`, `zhTW`, `zhHK`, `jaJP`, `arEG`, `faIR`.

## Acknowledgements

Design aesthetics and component taxonomy are inspired by [Varlet UI](https://github.com/varletjs/varlet).

## License

MIT
