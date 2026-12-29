import { defineConfig } from 'vite-plus'

export default defineConfig({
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
  },
})
