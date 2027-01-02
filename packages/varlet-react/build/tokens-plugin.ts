import path from 'node:path'
import type { Plugin } from 'vite-plus'
import { syncTokens } from './theme-model'

export function varletTokensPlugin(): Plugin {
  const packageRoot = path.resolve(import.meta.dirname, '..')
  const themeCssPath = path.join(packageRoot, 'src', 'styles', 'theme.css')

  return {
    name: 'varlet-tokens',
    buildStart() {
      this.addWatchFile(themeCssPath)
      syncTokens({ packageRoot })
    },
  }
}
