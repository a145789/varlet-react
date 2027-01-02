declare module '*.css' {
  const content: string
  export default content
}

declare module '@varlet/touch-emulator'

interface ImportMetaEnv {
  readonly SSG_MD?: boolean
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
