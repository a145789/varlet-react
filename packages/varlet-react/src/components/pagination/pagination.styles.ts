import { tv } from '../../utils/tv'

const simpleInputClasses = [
  'h-7 w-8 rounded-none border-0 border-b border-outline bg-transparent px-0 text-center text-sm', // vue: --pagination-input-width --pagination-font-size
  'text-pagination-text outline-none focus:border-b-2 focus:border-primary', // vue: --pagination-text-color
  'disabled:cursor-not-allowed disabled:border-outline-variant disabled:text-text-disabled', // vue: --pagination-disabled-color@color
]

const paginationTv = tv({
  slots: {
    root: 'inline-flex w-fit flex-wrap items-center text-sm leading-[inherit] text-pagination-text', // vue: --pagination-font-size --pagination-text-color
    total: 'mx-2.5 whitespace-nowrap text-sm leading-6 text-pagination-text', // vue: --pagination-total-margin --pagination-total-line-height --pagination-text-color
    list: 'm-0 flex list-none items-center p-0 [&>li:first-child>button]:ml-0 [&>li:last-child>button]:mr-0',
    item: [
      'relative isolate inline-flex h-8 min-w-8 cursor-pointer items-center justify-center overflow-hidden', // vue: --pagination-item-height --pagination-item-width@min-width
      'mx-1.5 rounded-shape-xs border-0 bg-surface-container', // vue: --pagination-item-margin --pagination-item-border-radius --pagination-item-background@background-color
      'text-sm font-normal text-pagination-text', // vue: --pagination-font-size --pagination-text-color
      'transition-[color,background-color,box-shadow] duration-250 ease-standard select-none',
      'before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:bg-pagination-hover-bg before:opacity-0 before:transition-opacity before:duration-250 hover:before:opacity-100', // vue: --pagination-hover-bg-color
    ],
    simpleItem: 'rounded-[50%] bg-transparent shadow-none', // vue: --pagination-item-simple-border-radius
    active: 'bg-primary text-on-primary hover:before:opacity-0', // vue: --pagination-active-bg-color --pagination-active-color@color
    disabledItem:
      'cursor-not-allowed bg-transparent text-text-disabled shadow-none hover:before:opacity-0', // vue: --pagination-disabled-color@color
    disabledActive:
      'cursor-not-allowed bg-disabled text-text-disabled shadow-none hover:before:opacity-0', // vue: --pagination-bg-disabled-color --pagination-disabled-color@color
    ellipsis:
      'inline-flex h-8 min-w-8 select-none items-center justify-center text-sm text-pagination-text', // vue: --pagination-text-color --pagination-font-size --pagination-item-height --pagination-item-width@min-width
    simple: 'inline-flex items-center gap-2',
    simpleInput: simpleInputClasses,
    simpleDivider: 'whitespace-nowrap text-sm text-pagination-text', // vue: --pagination-text-color --pagination-font-size
    sizeChangerWrapper: 'relative inline-flex items-center px-1 py-0 text-pagination-text', // vue: --pagination-size-padding --pagination-text-color
    sizeChanger: [
      'h-8 cursor-pointer appearance-none [-webkit-appearance:none] [-moz-appearance:none] border-0 bg-none bg-transparent pr-4 pl-0 text-sm leading-6', // vue: --pagination-size-line-height --pagination-font-size
      'text-pagination-text outline-none [&::picker-icon]:hidden', // vue: --pagination-text-color
      'disabled:cursor-not-allowed disabled:text-text-disabled', // vue: --pagination-disabled-color@color
    ],
    sizeChangerIcon: 'pointer-events-none absolute top-1/2 right-0 -translate-y-1/2',
    jumper:
      'mx-2.5 inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-pagination-text', // vue: --pagination-quick-jumper-margin --pagination-text-color --pagination-font-size
    jumperInput: simpleInputClasses,
  },
  variants: {
    disabled: {
      true: {
        total: 'text-text-disabled', // vue: --pagination-disabled-color@color
        sizeChangerWrapper: 'text-text-disabled', // vue: --pagination-disabled-color@color
        jumper: 'text-text-disabled', // vue: --pagination-disabled-color@color
        simpleDivider: 'text-text-disabled', // vue: --pagination-disabled-color@color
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
