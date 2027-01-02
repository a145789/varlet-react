import { tv } from '../../utils/tv'

export type AppBarTitlePosition = 'left' | 'center' | 'right'
export type AppBarSize = 'normal' | 'large'
export type AppBarPresetColor = 'default' | 'primary' | 'surface'

const appBarTv = tv({
  slots: {
    root: 'relative w-full text-base leading-[inherit] transition-[background-color,color,box-shadow] duration-250 ease-standard',
    toolbar: 'relative flex items-center px-1.5 gap-1.5',
    left: 'flex items-center shrink-0 h-full z-10',
    right: 'flex items-center shrink-0 h-full z-10',
    title: 'text-base leading-[inherit] whitespace-nowrap overflow-hidden text-ellipsis',
    content: 'w-full',
    placeholder: 'w-full shrink-0',
  },
  variants: {
    size: {
      normal: {
        toolbar: 'h-13.5',
      },
      large: {
        toolbar: 'h-16',
      },
    },
    color: {
      default: {
        root: 'bg-surface-container text-on-surface',
      },
      primary: {
        root: 'bg-app-bar-background text-app-bar-text',
      },
      surface: {
        root: 'bg-surface-container text-inverse-surface',
      },
      custom: {},
    },
    titlePosition: {
      left: {
        title: 'flex-1 min-w-0 px-3 text-left',
        right: 'ml-auto',
      },
      center: {
        title: ['absolute left-1/2 -translate-x-1/2 max-w-[calc(100%-8rem)]', 'px-3 text-center'],
        right: 'ml-auto',
      },
      right: {
        title: 'flex-1 min-w-0 px-3 text-right',
        right: 'ml-auto',
      },
    },
    round: {
      true: {
        root: 'rounded-shape-xs',
      },
      false: {},
    },
    fixed: {
      true: {
        root: 'fixed top-0 left-0 right-0 z-[var(--z-nav)]',
      },
      false: {},
    },
    sticky: {
      true: {
        root: 'sticky top-0 z-[var(--z-nav)]',
      },
      false: {},
    },
    safeAreaTop: {
      true: {
        root: 'pt-[env(safe-area-inset-top)]',
      },
      false: {},
    },
    border: {
      true: {
        root: '[border-bottom:thin_solid_var(--color-app-bar-border)]',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'normal',
    color: 'primary',
    titlePosition: 'left',
    round: false,
    fixed: false,
    sticky: false,
    safeAreaTop: false,
    border: false,
  },
})

export interface AppBarStyleOptions {
  size?: AppBarSize
  color?: AppBarPresetColor | 'custom'
  titlePosition?: AppBarTitlePosition
  round?: boolean
  fixed?: boolean
  sticky?: boolean
  safeAreaTop?: boolean
  border?: boolean
}

export interface AppBarSlots {
  root: string
  toolbar: string
  left: string
  right: string
  title: string
  content: string
  placeholder: string
}

export function getAppBarStyles(options: AppBarStyleOptions = {}): AppBarSlots {
  const slots = appBarTv(options)
  return {
    root: slots.root(),
    toolbar: slots.toolbar(),
    left: slots.left(),
    right: slots.right(),
    title: slots.title(),
    content: slots.content(),
    placeholder: slots.placeholder(),
  }
}
