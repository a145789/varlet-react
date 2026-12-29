import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const stylesDir = path.join(packageRoot, 'src', 'styles')
const distDir = path.join(packageRoot, 'dist')

fs.mkdirSync(distDir, { recursive: true })

const styleFiles = ['theme.css', 'elevation.css', 'animations.css']
const concatenatedStyles = styleFiles
  .map((file) => fs.readFileSync(path.join(stylesDir, file), 'utf8').trim())
  .join('\n\n')

fs.writeFileSync(
  path.join(distDir, 'styles.css'),
  `@source "./";\n\n${concatenatedStyles}\n`,
  'utf8',
)
fs.writeFileSync(
  path.join(distDir, 'icons.css'),
  "@import '@varlet/icons/dist/css/varlet-icons.css';\n",
  'utf8',
)
