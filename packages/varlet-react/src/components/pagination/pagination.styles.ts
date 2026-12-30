import { tv } from 'tailwind-variants'

const paginationTv = tv({
  slots: {
    root: 'inline-flex w-fit flex-wrap items-center gap-3 text-sm text-[var(--pagination-text-color)]',
    total: 'whitespace-nowrap text-sm text-[var(--pagination-text-color)]',
    list: 'm-0 flex list-none items-center gap-3 p-0',
    item: 'relative inline-flex h-8 min-w-8 cursor-pointer items-center justify-center overflow-hidden rounded-[4px] border-0 bg-surface-container px-2 text-sm font-normal text-[var(--pagination-text-color)] transition-[color,background-color,box-shadow] duration-[250ms] ease-[var(--cubic-bezier)] select-none hover:bg-on-surface/8 focus-visible:outline-2 focus-visible:outline-primary',
    simpleItem: 'rounded-full bg-transparent shadow-none hover:bg-on-surface/8',
    active: 'bg-primary text-on-primary hover:bg-primary',
    disabledItem:
      'cursor-not-allowed bg-transparent text-text-disabled shadow-none hover:bg-transparent',
    disabledActive:
      'cursor-not-allowed bg-disabled text-text-disabled shadow-none hover:bg-disabled',
    ellipsis:
      'inline-flex h-8 min-w-8 select-none items-center justify-center text-sm text-[var(--pagination-text-color)]',
    simple: 'inline-flex items-center gap-2',
    simpleInput:
      'h-7 w-8 rounded-none border-0 border-b border-outline bg-transparent px-0 text-center text-sm text-[var(--pagination-text-color)] outline-none focus:border-b-2 focus:border-primary disabled:cursor-not-allowed disabled:border-outline-variant disabled:text-text-disabled',
    simpleDivider: 'whitespace-nowrap text-sm text-[var(--pagination-text-color)]',
    sizeChangerWrapper: 'relative inline-flex items-center text-[var(--pagination-text-color)]',
    sizeChanger:
      'h-8 cursor-pointer appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-none border-0 bg-transparent pr-5 pl-1 text-sm text-[var(--pagination-text-color)] outline-none [&::picker-icon]:hidden disabled:cursor-not-allowed disabled:text-text-disabled',
    sizeChangerIcon: 'pointer-events-none absolute top-1/2 right-0 -translate-y-1/2',
    jumper:
      'inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-[var(--pagination-text-color)]',
    jumperInput:
      'h-7 w-8 rounded-none border-0 border-b border-outline bg-transparent px-0 text-center text-sm text-[var(--pagination-text-color)] outline-none focus:border-b-2 focus:border-primary disabled:cursor-not-allowed disabled:border-outline-variant disabled:text-text-disabled',
  },
  variants: {
    disabled: {
      true: {
        total: 'text-text-disabled',
        sizeChangerWrapper: 'text-text-disabled',
        jumper: 'text-text-disabled',
        simpleDivider: 'text-text-disabled',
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
  simpleItem: string
  active: string
  disabledItem: string
  disabledActive: string
  ellipsis: string
  simple: string
  simpleInput: string
  simpleDivider: string
  sizeChangerWrapper: string
  sizeChanger: string
  sizeChangerIcon: string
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
    simpleItem: slots.simpleItem(),
    active: slots.active(),
    disabledItem: slots.disabledItem(),
    disabledActive: slots.disabledActive(),
    ellipsis: slots.ellipsis(),
    simple: slots.simple(),
    simpleInput: slots.simpleInput(),
    simpleDivider: slots.simpleDivider(),
    sizeChangerWrapper: slots.sizeChangerWrapper(),
    sizeChanger: slots.sizeChanger(),
    sizeChangerIcon: slots.sizeChangerIcon(),
    jumper: slots.jumper(),
    jumperInput: slots.jumperInput(),
  }
}
