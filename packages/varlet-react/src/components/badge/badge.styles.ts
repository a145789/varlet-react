import { tv } from '../../utils/tv'

export type BadgeColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type BadgePosition = 'right-top' | 'right-bottom' | 'left-top' | 'left-bottom'

const badgeTv = tv({
  slots: {
    root: 'relative inline-flex w-fit items-center align-middle transition-[background-color] duration-250',
    content: [
      'inline-flex shrink-0 items-center justify-center text-center whitespace-nowrap',
      'px-1.5 py-0.5', // vue: --badge-content-padding
      '[border:none]', // vue: --badge-content-border@border
      'rounded-full', // vue: --badge-content-border-radius
      'text-xs leading-none', // vue: --badge-content-font-size
      'transition-[opacity] duration-150 ease-standard starting:opacity-0',
    ],
    icon: 'inline-flex items-center justify-center text-xs leading-none [&>*]:h-[1em] [&>*]:w-[1em]', // vue: --badge-icon-size@font-size
  },
  variants: {
    color: {
      default: {
        content: 'bg-badge-default text-badge-default-text', // vue: --badge-default-color --badge-default-text-color
      },
      primary: {
        content: 'bg-primary text-on-primary', // vue: --badge-primary-color --badge-primary-text-color
      },
      info: {
        content: 'bg-info text-on-info', // vue: --badge-info-color --badge-info-text-color
      },
      success: {
        content: 'bg-success text-on-success', // vue: --badge-success-color --badge-success-text-color
      },
      warning: {
        content: 'bg-warning text-on-warning', // vue: --badge-warning-color --badge-warning-text-color
      },
      danger: {
        content: 'bg-danger text-on-danger', // vue: --badge-danger-color --badge-danger-text-color
      },
    },
    dot: {
      true: {
        content: 'box-content h-2 w-2 p-0', // vue: --badge-dot-width --badge-dot-height
      },
      false: {},
    },
    icon: {
      true: {
        content: 'px-1 py-0.5',
      },
      false: {},
    },
    positioned: {
      true: {
        content: 'absolute z-10',
      },
      false: {},
    },
    position: {
      'right-top': {},
      'right-bottom': {},
      'left-top': {},
      'left-bottom': {},
    },
  },
  compoundVariants: [
    {
      positioned: true,
      position: 'right-top',
      class: {
        content:
          'top-0 right-0 [transform:translate(calc(50%+var(--badge-offset-x,0px)),calc(-50%+var(--badge-offset-y,0px)))]',
      },
    },
    {
      positioned: true,
      position: 'right-bottom',
      class: {
        content:
          'bottom-0 right-0 [transform:translate(calc(50%+var(--badge-offset-x,0px)),calc(50%+var(--badge-offset-y,0px)))]',
      },
    },
    {
      positioned: true,
      position: 'left-top',
      class: {
        content:
          'top-0 left-0 [transform:translate(calc(-50%+var(--badge-offset-x,0px)),calc(-50%+var(--badge-offset-y,0px)))]',
      },
    },
    {
      positioned: true,
      position: 'left-bottom',
      class: {
        content:
          'bottom-0 left-0 [transform:translate(calc(-50%+var(--badge-offset-x,0px)),calc(50%+var(--badge-offset-y,0px)))]',
      },
    },
  ],
  defaultVariants: {
    color: 'danger',
    dot: false,
    icon: false,
    positioned: false,
    position: 'right-top',
  },
})

export interface BadgeStyleOptions {
  color?: BadgeColor
  dot?: boolean
  icon?: boolean
  positioned?: boolean
  position?: BadgePosition
}

export interface BadgeStyleClasses {
  root: string
  content: string
  icon: string
}

export function getBadgeClasses(options: BadgeStyleOptions = {}): BadgeStyleClasses {
  const slots = badgeTv(options)
  return {
    root: slots.root(),
    content: slots.content(),
    icon: slots.icon(),
  }
}
