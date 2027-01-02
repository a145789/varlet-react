import { availableParallelism } from 'node:os'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'
import type { UserConfig } from 'vite-plus'
import { varletStylesPlugin } from './build/styles-plugin'
import { varletTokensPlugin } from './build/tokens-plugin'

const neverBundle = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'react/compiler-runtime',
  '@base-ui/react',
  /^@base-ui\/react\//,
  '@varlet/icons',
  '@varlet/shared',
  'tailwind-variants',
  'tailwind-merge',
  'clsx',
]

const config: UserConfig = defineConfig({
  plugins: [react({ compiler: { target: '19' } })],
  pack: [
    {
      entry: ['src/index.ts'],
      format: ['esm'],
      outDir: 'dist',
      unbundle: true,
      root: 'src',
      report: { summary: true },
      dts: false,
      clean: true,
      fixedExtension: false,
      banner: {
        js: "'use client';",
      },
      plugins: [react({ compiler: { target: '19' } }), varletTokensPlugin(), varletStylesPlugin()],
      deps: { neverBundle },
    },
    {
      entry: ['src/index.ts'],
      format: ['esm'],
      outDir: 'dist',
      unbundle: true,
      root: 'src',
      report: { summary: true },
      dts: { dtsOnly: true },
      clean: false,
      fixedExtension: false,
      plugins: [varletTokensPlugin()],
      deps: { neverBundle },
    },
    {
      entry: ['src/vite/index.ts'],
      format: ['esm'],
      outDir: 'dist',
      unbundle: true,
      root: 'src',
      report: { summary: true },
      dts: false,
      clean: false,
      fixedExtension: false,
      deps: { neverBundle: [/^node:/, 'vite'] },
    },
    {
      entry: ['src/vite/index.ts'],
      format: ['esm'],
      outDir: 'dist',
      unbundle: true,
      root: 'src',
      report: { summary: true },
      dts: { dtsOnly: true },
      clean: false,
      fixedExtension: false,
      deps: { neverBundle: [/^node:/, 'vite'] },
    },
  ],
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/test/setup.ts'],
    globals: false,
    isolate: false,
    maxWorkers: Math.min(10, availableParallelism()),
  },
})

export default config
