import { tv } from '../../utils/tv'

const simpleInputClasses = [
  'h-7 w-8 rounded-none border-0 border-b border-outline bg-transparent px-0 text-center text-sm',
  'text-on-surface-variant outline-none focus:border-b-2 focus:border-primary',
  'disabled:cursor-not-allowed disabled:border-outline-variant disabled:text-text-disabled',
]

const paginationTv = tv({
  slots: {
    root: 'inline-flex w-fit flex-wrap items-center text-sm leading-[inherit] text-on-surface-variant',
    total: 'mx-2.5 whitespace-nowrap text-sm leading-6 text-on-surface-variant',
    list: 'm-0 flex list-none items-center p-0 [&>li:first-child>button]:ml-0 [&>li:last-child>button]:mr-0',
    item: [
      'relative isolate inline-flex h-8 min-w-8 cursor-pointer items-center justify-center overflow-hidden',
      'mx-1.5 rounded-shape-xs border-0 bg-surface-container',
      'text-sm font-normal text-on-surface-variant',
      'transition-[color,background-color,box-shadow] duration-250 ease-standard select-none',
      'before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:bg-state-hover before:opacity-0 before:transition-opacity before:duration-250 hover:before:opacity-100',
    ],
    simpleItem: 'rounded-[50%] bg-transparent shadow-none',
    active: 'bg-primary text-on-primary hover:before:opacity-0',
    disabledItem:
      'cursor-not-allowed bg-transparent text-text-disabled shadow-none hover:before:opacity-0',
    disabledActive:
      'cursor-not-allowed bg-disabled text-text-disabled shadow-none hover:before:opacity-0',
    ellipsis:
      'inline-flex h-8 min-w-8 select-none items-center justify-center text-sm text-on-surface-variant',
    simple: 'inline-flex items-center gap-2',
    simpleInput: simpleInputClasses,
    simpleDivider: 'whitespace-nowrap text-sm text-on-surface-variant',
    sizeChangerWrapper: 'relative inline-flex items-center px-1 py-0 text-on-surface-variant',
    sizeChanger: [
      'h-8 cursor-pointer appearance-none [-webkit-appearance:none] [-moz-appearance:none] border-0 bg-none bg-transparent pr-4 pl-0 text-sm leading-6',
      'text-on-surface-variant outline-none [&::picker-icon]:hidden',
      'disabled:cursor-not-allowed disabled:text-text-disabled',
    ],
    sizeChangerIcon: 'pointer-events-none absolute top-1/2 right-0 -translate-y-1/2',
    jumper:
      'mx-2.5 inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-on-surface-variant',
    jumperInput: simpleInputClasses,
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
