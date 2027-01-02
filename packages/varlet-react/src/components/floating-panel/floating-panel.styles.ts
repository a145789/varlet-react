import { tv } from '../../utils/tv'

const floatingPanelTv = tv({
  slots: {
    root: [
      'left-0 right-0 bottom-0 flex flex-col rounded-none',
      'bg-surface-container-low text-on-surface will-change-transform touch-none',
      'z-999 ease-snappy',
      '[border-top:none]',
      'after:content-[""] after:block after:absolute after:-bottom-[100vh] after:h-[100vh] after:w-full after:bg-inherit after:pointer-events-none',
    ],
    header: [
      'flex h-9 items-center justify-center shrink-0 px-4',
      'cursor-grab active:cursor-grabbing select-none touch-none',
    ],
    handle: 'w-8 h-1 rounded-[10px] bg-floating-panel-toolbar',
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
