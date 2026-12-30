import { tv } from 'tailwind-variants'

export type BadgeColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type BadgePosition = 'right-top' | 'right-bottom' | 'left-top' | 'left-bottom'

const badgeTv = tv({
  slots: {
    root: 'relative inline-flex w-fit items-center align-middle',
    content: [
      'inline-flex items-center justify-center shrink-0',
      'rounded-full font-medium leading-none text-center whitespace-nowrap',
      'transition-[background-color,color,opacity,scale,translate,transform] duration-[150ms] ease-[var(--cubic-bezier)]',
      'starting:opacity-0 starting:scale-75',
    ],
    icon: 'inline-flex items-center justify-center text-xs leading-none [&>*]:h-[1em] [&>*]:w-[1em]',
  },
  variants: {
    color: {
      default: {
        content: 'bg-[var(--badge-default-color)] text-[var(--badge-default-text-color)]',
      },
      primary: {
        content: 'bg-primary text-on-primary',
      },
      info: {
        content: 'bg-info text-on-info',
      },
      success: {
        content: 'bg-success text-on-success',
      },
      warning: {
        content: 'bg-warning text-on-warning',
      },
      danger: {
        content: 'bg-danger text-on-danger',
      },
    },
    dot: {
      true: {
        content: 'w-2 h-2 p-0 min-w-0',
      },
      false: {
        content: 'min-w-4 px-1.5 py-0.5 text-xs',
      },
    },
    icon: {
      true: {
        content: 'p-1 min-w-0',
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
