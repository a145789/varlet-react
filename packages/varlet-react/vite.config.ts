import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset({ target: '19' })] })],
  pack: {
    entry: ['src/index.ts'],
    format: ['esm'],
    outDir: 'dist',
    dts: true,
    clean: true,
    fixedExtension: false,
    banner: {
      js: "'use client';",
    },
    plugins: [babel({ presets: [reactCompilerPreset({ target: '19' })] })],
    deps: {
      neverBundle: [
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
      ],
    },
  },
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/test/setup.ts'],
    globals: false,
  },
})
