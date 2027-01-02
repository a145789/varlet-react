import path from 'node:path'
import type { RspressPlugin } from '@rspress/core'
import { generateVarletApiFragments } from './api-extractor'

const generatedApiDir = path.resolve(import.meta.dirname, '../.rspress/generated-api')

export function pluginVarletApi(): RspressPlugin {
  return {
    name: 'rspress-plugin-varlet-api',
    beforeBuild() {
      generateVarletApiFragments({ outDir: generatedApiDir })
    },
    builderConfig: {
      resolve: {
        alias: {
          '@varlet-api': generatedApiDir,
        },
      },
    },
  }
}
