import { tv } from 'tailwind-variants'

export type FabColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type FabPosition = 'left-top' | 'right-top' | 'left-bottom' | 'right-bottom'
export type FabDirection = 'top' | 'bottom' | 'left' | 'right'
export type FabTrigger = 'click' | 'hover'

const fabTv = tv({
  slots: {
    root: 'inline-flex items-center justify-center transition-[opacity,scale,transform] duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
    trigger: [
      'relative inline-flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center',
      'overflow-hidden rounded-[16px] select-none outline-none',
      'transition-[background-color,color,box-shadow,scale,transform,opacity] duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
      'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2',
      'active:scale-95',
      'disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-disabled disabled:text-text-disabled disabled:shadow-none',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:bg-disabled data-[disabled]:text-text-disabled data-[disabled]:shadow-none',
    ],
    actions: [
      'pointer-events-none absolute z-10 flex items-center justify-center gap-3',
      'opacity-0 scale-90 transition-[opacity,scale,translate,transform] duration-[300ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
      'data-[open]:pointer-events-auto data-[open]:opacity-100 data-[open]:scale-100',
      '[&>button]:min-h-10 [&>button]:min-w-10 [&>button]:rounded-[12px]',
      '[&>*]:opacity-0 [&>*]:scale-75 [&>*]:transition-[opacity,scale,translate,transform] [&>*]:duration-[250ms] [&>*]:ease-[cubic-bezier(0.4,0,0.2,1)]',
      'data-[open]:[&>*]:opacity-100 data-[open]:[&>*]:scale-100',
      'data-[open]:[&>*:nth-child(1)]:delay-[0ms]',
      'data-[open]:[&>*:nth-child(2)]:delay-[35ms]',
      'data-[open]:[&>*:nth-child(3)]:delay-[70ms]',
      'data-[open]:[&>*:nth-child(4)]:delay-[105ms]',
      'data-[open]:[&>*:nth-child(5)]:delay-[140ms]',
      'data-[open]:[&>*:nth-child(6)]:delay-[175ms]',
    ],
  },
  variants: {
    color: {
      default: {
        trigger: 'bg-surface-container-high text-on-surface hover:brightness-95',
      },
      primary: {
        trigger: 'bg-primary text-on-primary hover:brightness-95',
      },
      info: {
        trigger: 'bg-info text-on-info hover:brightness-95',
      },
      success: {
        trigger: 'bg-success text-on-success hover:brightness-95',
      },
      warning: {
        trigger: 'bg-warning text-on-warning hover:brightness-95',
      },
      danger: {
        trigger: 'bg-danger text-on-danger hover:brightness-95',
      },
    },
    fixed: {
      true: {
        root: 'fixed z-40',
      },
      false: {
        root: 'relative',
      },
    },
    safeArea: {
      true: {},
      false: {},
    },
    visible: {
      true: {},
      false: {
        root: 'pointer-events-none scale-0 opacity-0',
      },
    },
    customVertical: {
      true: {},
      false: {},
    },
    customHorizontal: {
      true: {},
      false: {},
    },
    position: {
      'left-top': {},
      'right-top': {},
      'left-bottom': {},
      'right-bottom': {},
    },
    direction: {
      top: {
        actions:
          'bottom-full left-1/2 -translate-x-1/2 translate-y-10 data-[open]:translate-y-0 flex-col-reverse pb-2.5',
      },
      bottom: {
        actions:
          'top-full left-1/2 -translate-x-1/2 -translate-y-10 data-[open]:translate-y-0 flex-col pt-2.5',
      },
      left: {
        actions:
          'right-full top-1/2 -translate-y-1/2 translate-x-10 data-[open]:translate-x-0 flex-row-reverse pr-2.5',
      },
      right: {
        actions:
          'left-full top-1/2 -translate-y-1/2 -translate-x-10 data-[open]:translate-x-0 flex-row pl-2.5',
      },
    },
  },
  compoundVariants: [
    // fixed vertical positions without safe-area insets
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'left-top',
      class: { root: 'top-4' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'right-top',
      class: { root: 'top-4' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'left-bottom',
      class: { root: 'bottom-4' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'right-bottom',
      class: { root: 'bottom-4' },
    },

    // fixed horizontal positions without safe-area insets
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'left-top',
      class: { root: 'left-4' },
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'right-top',
      class: { root: 'right-4' },
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'left-bottom',
      class: { root: 'left-4' },
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'right-bottom',
      class: { root: 'right-4' },
    },

    // fixed vertical positions with safe-area insets
    {
      fixed: true,
      customVertical: false,
      safeArea: true,
      position: 'left-top',
      class: { root: 'top-[calc(1rem+env(safe-area-inset-top,0px))]' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: true,
      position: 'right-top',
      class: { root: 'top-[calc(1rem+env(safe-area-inset-top,0px))]' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: true,
      position: 'left-bottom',
      class: { root: 'bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: true,
      position: 'right-bottom',
      class: { root: 'bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]' },
    },

    // fixed horizontal positions with safe-area insets
    {
      fixed: true,
      customHorizontal: false,
      safeArea: true,
      position: 'left-top',
      class: { root: 'left-[calc(1rem+env(safe-area-inset-left,0px))]' },
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: true,
      position: 'right-top',
      class: { root: 'right-[calc(1rem+env(safe-area-inset-right,0px))]' },
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: true,
      position: 'left-bottom',
      class: { root: 'left-[calc(1rem+env(safe-area-inset-left,0px))]' },
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: true,
      position: 'right-bottom',
      class: { root: 'right-[calc(1rem+env(safe-area-inset-right,0px))]' },
    },
  ],
  defaultVariants: {
    color: 'primary',
    position: 'right-bottom',
    direction: 'top',
    fixed: true,
    safeArea: true,
    visible: true,
    customVertical: false,
    customHorizontal: false,
  },
})

export interface FabStyleOptions {
  color?: FabColor
  position?: FabPosition
  direction?: FabDirection
  fixed?: boolean
  safeArea?: boolean
  visible?: boolean
  customVertical?: boolean
  customHorizontal?: boolean
}

export interface FabSlots {
  root: string
  trigger: string
  actions: string
}

export function getFabStyles(options: FabStyleOptions = {}): FabSlots {
  const slots = fabTv(options)
  return {
    root: slots.root(),
    trigger: slots.trigger(),
    actions: slots.actions(),
  }
}
