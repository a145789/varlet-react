import { tv } from 'tailwind-variants'

const floatingPanelTv = tv({
  slots: {
    root: [
      'left-0 right-0 bottom-0 flex flex-col overflow-hidden rounded-t-[28px]',
      'bg-surface-container-low text-on-surface will-change-transform',
    ],
    header: [
      'flex items-center justify-center shrink-0 py-3 px-4',
      'cursor-grab active:cursor-grabbing select-none touch-none',
    ],
    handle: 'w-8 h-1 rounded-full bg-outline',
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
