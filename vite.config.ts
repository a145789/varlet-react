import { defineConfig } from 'vite-plus'
import type { UserConfig } from 'vite-plus'

const config: UserConfig = defineConfig({
  lint: {
    plugins: ['react', 'typescript', 'unicorn'],
    rules: {
      'react/rules-of-hooks': 'error',
      'react/exhaustive-deps': 'warn',
    },
    ignorePatterns: ['**/dist/**', '**/doc_build/**', '**/.rspress/**', '**/coverage/**'],
  },
  fmt: {
    singleQuote: true,
    semi: false,
    ignorePatterns: [
      '**/dist/**',
      '**/doc_build/**',
      '**/.rspress/**',
      'pnpm-lock.yaml',
      '**/*.md',
      '**/*.mdx',
    ],
  },
  staged: {
    '*.{ts,tsx,js,mjs,css}': 'vp check --fix',
    'packages/varlet-react/src/**/*.{ts,tsx,css}': 'node scripts/check-tokens.mjs',
  },
})

export default config
