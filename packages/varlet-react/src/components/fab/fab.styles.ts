import { tv } from '../../utils/tv'

export type FabColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type FabPosition = 'left-top' | 'right-top' | 'left-bottom' | 'right-bottom'
export type FabDirection = 'top' | 'bottom' | 'left' | 'right'
export type FabTrigger = 'click' | 'hover'

const fabTv = tv({
  slots: {
    root: 'inline-flex items-center justify-center transition-[opacity,scale,transform] duration-250 ease-material-standard', // vue: --fab-transition-standard-easing@transition-timing-function
    trigger: [
      'relative inline-flex size-14 shrink-0 cursor-pointer items-center justify-center', // vue: --fab-trigger-size
      'overflow-hidden rounded-shape-lg select-none outline-none', // vue: --fab-trigger-border-radius
      'transition-[background-color,color,box-shadow,scale,transform,opacity] duration-250 ease-material-standard', // vue: --fab-transition-standard-easing@transition-timing-function
      'active:scale-95',
      'disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-disabled disabled:text-text-disabled disabled:shadow-none',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:bg-disabled data-[disabled]:text-text-disabled data-[disabled]:shadow-none',
    ],
    actions: [
      'pointer-events-none absolute z-10 flex items-center justify-center py-2.5', // vue: --fab-actions-padding
      'opacity-0 scale-90 transition-[opacity,scale,translate,transform] duration-300 ease-material-standard', // vue: --fab-transition-standard-easing@transition-timing-function
      'data-[open]:pointer-events-auto data-[open]:opacity-100 data-[open]:scale-100',
      '[&>button]:size-10 [&>button]:rounded-shape-md', // vue: --fab-action-size --fab-action-border-radius
      '[&>*]:m-1.5 [&>*]:opacity-0 [&>*]:scale-75 [&>*]:transition-[opacity,scale,translate,transform] [&>*]:duration-250 [&>*]:ease-material-standard', // vue: --fab-action-margin --fab-transition-standard-easing@transition-timing-function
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
        trigger: 'bg-surface-container-high text-on-surface',
      },
      primary: {
        trigger: 'bg-primary text-on-primary',
      },
      info: {
        trigger: 'bg-info text-on-info',
      },
      success: {
        trigger: 'bg-success text-on-success',
      },
      warning: {
        trigger: 'bg-warning text-on-warning',
      },
      danger: {
        trigger: 'bg-danger text-on-danger',
      },
    },
    fixed: {
      true: {
        root: 'fixed z-[var(--z-nav)]',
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
          'bottom-full left-1/2 -translate-x-1/2 translate-y-10 data-[open]:translate-y-0 flex-col-reverse',
      },
      bottom: {
        actions:
          'top-full left-1/2 -translate-x-1/2 -translate-y-10 data-[open]:translate-y-0 flex-col',
      },
      // Vue swaps the actions padding axes to 0 10px for left/right directions.
      left: {
        actions:
          'right-full top-1/2 -translate-y-1/2 translate-x-10 data-[open]:translate-x-0 flex-row-reverse px-2.5 py-0',
      },
      right: {
        actions:
          'left-full top-1/2 -translate-y-1/2 -translate-x-10 data-[open]:translate-x-0 flex-row px-2.5 py-0',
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
      class: { root: 'top-17.5' }, // vue: --fab-top@top
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'right-top',
      class: { root: 'top-17.5' }, // vue: --fab-top@top
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'left-bottom',
      class: { root: 'bottom-4' }, // vue: --fab-bottom@bottom
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: false,
      position: 'right-bottom',
      class: { root: 'bottom-4' }, // vue: --fab-bottom@bottom
    },

    // fixed horizontal positions without safe-area insets
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'left-top',
      class: { root: 'left-4' }, // vue: --fab-left@left
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'right-top',
      class: { root: 'right-4' }, // vue: --fab-right@right
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'left-bottom',
      class: { root: 'left-4' }, // vue: --fab-left@left
    },
    {
      fixed: true,
      customHorizontal: false,
      safeArea: false,
      position: 'right-bottom',
      class: { root: 'right-4' }, // vue: --fab-right@right
    },

    // fixed vertical positions with safe-area insets
    {
      fixed: true,
      customVertical: false,
      safeArea: true,
      position: 'left-top',
      class: { root: 'top-[calc(70px+env(safe-area-inset-top,0px))]' },
    },
    {
      fixed: true,
      customVertical: false,
      safeArea: true,
      position: 'right-top',
      class: { root: 'top-[calc(70px+env(safe-area-inset-top,0px))]' },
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
