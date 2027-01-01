import { tv } from '../../utils/tv'

const floatingPanelTv = tv({
  slots: {
    root: [
      'left-0 right-0 bottom-0 flex flex-col rounded-none', // vue: --floating-panel-border-radius
      'bg-surface-container-low text-on-surface will-change-transform touch-none', // vue: --floating-panel-background@background-color
      'z-999 ease-snappy', // vue: --floating-panel-z-index@z-index --floating-panel-transition-timing-function@transition-timing-function
      '[border-top:none]', // vue: --floating-panel-border-top@border-top
      'after:content-[""] after:block after:absolute after:-bottom-[100vh] after:h-[100vh] after:w-full after:bg-inherit after:pointer-events-none',
    ],
    header: [
      'flex h-9 items-center justify-center shrink-0 px-4', // vue: --floating-panel-header-height
      'cursor-grab active:cursor-grabbing select-none touch-none',
    ],
    handle: 'w-8 h-1 rounded-[10px] bg-floating-panel-toolbar', // vue: --floating-panel-toolbar-width --floating-panel-toolbar-height --floating-panel-toolbar-border-radius --floating-panel-toolbar-background@background-color
    content: 'flex-1 overflow-y-auto overscroll-contain px-4 pb-4',
  },
  variants: {
    fixed: {
      true: {
        root: 'fixed',
      },
      false: {
        root: 'absolute',
      },
    },
    safeArea: {
      true: {
        content: 'pb-[max(1rem,env(safe-area-inset-bottom))]',
      },
      false: {},
    },
  },
  defaultVariants: {
    fixed: true,
    safeArea: false,
  },
})

export interface FloatingPanelStyleOptions {
  fixed?: boolean
  safeArea?: boolean
}

export interface FloatingPanelSlots {
  root: string
  header: string
  handle: string
  content: string
}

export function getFloatingPanelStyles(
  options: FloatingPanelStyleOptions = {},
): FloatingPanelSlots {
  const slots = floatingPanelTv(options)
  return {
    root: slots.root(),
    header: slots.header(),
    handle: slots.handle(),
    content: slots.content(),
  }
}
