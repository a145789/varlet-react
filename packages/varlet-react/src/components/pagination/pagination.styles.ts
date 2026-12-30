import { tv } from 'tailwind-variants'

const paginationTv = tv({
  slots: {
    root: 'inline-flex flex-wrap items-center gap-1.5 text-sm text-on-surface',
    total: 'mr-1 text-xs text-on-surface-variant',
    list: 'flex items-center gap-1 list-none m-0 p-0',
    item: 'relative inline-flex h-8 min-w-8 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-0 bg-transparent px-2 text-sm font-medium text-on-surface transition-[color,background-color,box-shadow] duration-[250ms] ease-[var(--cubic-bezier)] hover:bg-on-surface/8 disabled:cursor-not-allowed disabled:text-text-disabled disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-primary',
    active: 'bg-primary text-on-primary hover:bg-primary/90',
    ellipsis:
      'inline-flex h-8 min-w-8 select-none items-center justify-center text-sm text-on-surface-variant',
    simple: 'inline-flex items-center gap-1.5',
    simpleInput:
      'h-8 w-12 rounded-lg border border-outline bg-surface-container-low px-1.5 text-center text-sm text-on-surface outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60',
    simpleDivider: 'text-sm text-on-surface-variant',
    sizeChanger:
      'h-8 cursor-pointer rounded-lg border border-outline bg-surface-container-low px-2 text-xs text-on-surface outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60',
    jumper: 'inline-flex items-center gap-1.5 text-xs text-on-surface-variant',
    jumperInput:
      'h-8 w-12 rounded-lg border border-outline bg-surface-container-low px-1.5 text-center text-sm text-on-surface outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-60',
  },
  variants: {
    disabled: {
      true: {
        root: 'opacity-60',
      },
      false: {},
    },
  },
  defaultVariants: {
    disabled: false,
  },
})

export interface PaginationSlots {
  root: string
  total: string
  list: string
  item: string
  active: string
  ellipsis: string
  simple: string
  simpleInput: string
  simpleDivider: string
  sizeChanger: string
  jumper: string
  jumperInput: string
}

export function getPaginationStyles(disabled: boolean): PaginationSlots {
  const slots = paginationTv({ disabled })
  return {
    root: slots.root(),
    total: slots.total(),
    list: slots.list(),
    item: slots.item(),
    active: slots.active(),
    ellipsis: slots.ellipsis(),
    simple: slots.simple(),
    simpleInput: slots.simpleInput(),
    simpleDivider: slots.simpleDivider(),
    sizeChanger: slots.sizeChanger(),
    jumper: slots.jumper(),
    jumperInput: slots.jumperInput(),
  }
}
