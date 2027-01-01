import { tv } from '../../utils/tv'

const codeTv = tv({
  slots: {
    root: 'overflow-hidden rounded-shape-md border border-outline/60 bg-surface-container text-on-surface',
    header:
      'flex items-center justify-between gap-2 border-b border-outline/40 bg-surface-container-high px-3 py-1.5',
    language:
      'inline-flex items-center rounded-shape-xs bg-primary-container px-2 py-0.5 font-mono text-[11px] font-medium uppercase text-on-primary-container',
    headerRight: 'ml-auto flex items-center gap-1.5',
    copyButton:
      'inline-flex cursor-pointer items-center gap-1 rounded-shape-xs border-0 bg-transparent px-2 py-1 text-xs font-medium text-on-surface-variant transition-colors duration-150 hover:bg-on-surface/12 hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary',
    body: 'overflow-auto',
    pre: 'm-0 flex font-mono text-sm leading-[1.7]', // vue: --code-font-size --code-line-height
    lineNumbers:
      'shrink-0 select-none border-r border-outline/30 bg-surface-container-low px-3 py-3 text-right text-on-surface-variant/70',
    lineNumber: 'block',
    code: 'block flex-1 p-3 font-mono',
  },
  variants: {
    wordWrap: {
      true: {
        code: 'whitespace-pre-wrap break-words',
      },
      false: {
        code: 'whitespace-pre',
      },
    },
    copied: {
      true: {
        copyButton: 'text-success hover:text-success',
      },
      false: {},
    },
  },
  defaultVariants: {
    wordWrap: false,
    copied: false,
  },
})

export interface CodeSlots {
  root: string
  header: string
  language: string
  headerRight: string
  copyButton: string
  body: string
  pre: string
  lineNumbers: string
  lineNumber: string
  code: string
}

export function getCodeStyles(wordWrap: boolean, copied: boolean): CodeSlots {
  const slots = codeTv({ wordWrap, copied })
  return {
    root: slots.root(),
    header: slots.header(),
    language: slots.language(),
    headerRight: slots.headerRight(),
    copyButton: slots.copyButton(),
    body: slots.body(),
    pre: slots.pre(),
    lineNumbers: slots.lineNumbers(),
    lineNumber: slots.lineNumber(),
    code: slots.code(),
  }
}
