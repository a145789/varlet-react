# Vue spec snapshots

These JSON files are generated from the Vue Varlet reference checkout. Do not edit them by hand.

After pulling the Vue reference fork, regenerate every snapshot with:

```bash
node scripts/extract-vue-spec.mjs --all --write
```

Each component file pins the Vue commit in `vueCommit`. Resolved light and dark token maps are left to consumers.

Every `--write` run (including `--all --write` and single-slug runs) also emits `_globals.json`, which holds the Vue-wide variables that component snapshots reference but do not define:

- `lessRootTokens`: the `:root` block of Vue `styles/common.less` (base MD2 defaults).
- `md3LightTokens`: the inline global entries of Vue `themes/md3-light/index.ts`.
- `md3DarkTokens`: the inline global entries of Vue `themes/md3-dark/index.ts`.
- `sources`: the Vue files each section was read from.

In component snapshots, values such as `var(--font-size-md)` or `hsla(var(--hsl-primary), 1)` are stored verbatim. Resolve them against `_globals.json` (component tokens first, then the matching section of `_globals.json`). The `--hsl-*` channels are kept because they are needed to resolve `hsla(var(--hsl-*), 1)` to literals. `_globals.json` is not merged into component snapshots and is not printed by `--json`; `node scripts/extract-vue-spec.mjs --all --write` regenerates it along with the component snapshots.
