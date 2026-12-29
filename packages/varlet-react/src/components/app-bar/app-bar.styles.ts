import { tv } from 'tailwind-variants'

export type AppBarTitlePosition = 'left' | 'center'
export type AppBarPresetColor = 'default' | 'primary' | 'surface'

const appBarTv = tv({
  slots: {
    root: 'relative w-full transition-[background-color,color] duration-250',
    toolbar: 'relative flex items-center h-14 px-2 gap-1',
    left: 'flex items-center shrink-0 h-full z-10',
    right: 'flex items-center shrink-0 h-full z-10',
    title: 'text-lg font-medium leading-6 whitespace-nowrap overflow-hidden text-ellipsis',
    content: 'w-full',
  },
  variants: {
    color: {
      default: {
        root: 'bg-surface-container text-on-surface',
      },
      primary: {
        root: 'bg-primary text-on-primary',
      },
      surface: {
        root: 'bg-surface text-on-surface',
      },
      custom: {},
    },
    titlePosition: {
      left: {
        title: 'flex-1 min-w-0 px-3 text-left',
        right: 'ml-auto',
      },
      center: {
        title: ['absolute left-1/2 -translate-x-1/2 max-w-[calc(100%-8rem)]', 'px-2 text-center'],
        right: 'ml-auto',
      },
    },
    round: {
      true: {
        root: 'rounded-lg',
      },
      false: {},
    },
    fixed: {
      true: {
        root: 'fixed top-0 left-0 right-0 z-40',
      },
      false: {},
    },
    sticky: {
      true: {
        root: 'sticky top-0 z-40',
      },
      false: {},
    },
    safeAreaTop: {
      true: {
        root: 'pt-[env(safe-area-inset-top)]',
      },
      false: {},
    },
  },
  defaultVariants: {
    color: 'primary',
    titlePosition: 'left',
    round: false,
    fixed: false,
    sticky: false,
    safeAreaTop: false,
  },
})

export interface AppBarStyleOptions {
  color?: AppBarPresetColor | 'custom'
  titlePosition?: AppBarTitlePosition
  round?: boolean
  fixed?: boolean
  sticky?: boolean
  safeAreaTop?: boolean
}

export interface AppBarSlots {
  root: string
  toolbar: string
  left: string
  right: string
  title: string
  content: string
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
  }
}
