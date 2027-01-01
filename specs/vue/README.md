# Vue spec snapshots

These JSON files are generated from the Vue Varlet reference checkout. Do not edit them by hand.

After pulling the Vue reference fork, regenerate every snapshot with:

```bash
node scripts/extract-vue-spec.mjs --all --write
```

Each file pins the Vue commit in `vueCommit`. Resolved light and dark token maps are left to consumers.
