import { tv } from '../../utils/tv'

export type PopupPosition = 'center' | 'top' | 'bottom' | 'left' | 'right'

const popupTv = tv({
  slots: {
    backdrop: [
      'fixed inset-0 z-[var(--z-overlay)] bg-scrim', // vue: --popup-overlay-background-color
      'will-change-[opacity] transition-opacity duration-250 ease-standard',
      'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
    ],
    viewport: 'fixed inset-0 z-[var(--z-overlay)] flex pointer-events-none',
    popup: [
      'pointer-events-auto relative outline-none overflow-auto [scrollbar-width:none]',
      'will-change-[opacity,scale,translate,transform] transform-gpu',
      'transition-[opacity,scale,translate,transform] duration-250 ease-standard',
    ],
  },
  variants: {
    defaultStyle: {
      true: {
        popup: 'bg-surface-container-high text-on-surface shadow-elevation-3', // vue: --popup-content-background-color
      },
      false: {},
    },
    position: {
      center: {
        viewport: 'items-center justify-center p-4',
        popup: [
          'max-w-[calc(100vw-32px)] max-h-[calc(100vh-32px)]',
          'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.3]',
          'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.3]',
        ],
      },
      top: {
        viewport: 'items-start justify-center',
        popup: [
          'w-full max-h-[85vh]',
          'data-[starting-style]:-translate-y-full',
          'data-[ending-style]:-translate-y-full',
        ],
      },
      bottom: {
        viewport: 'items-end justify-center',
        popup: [
          'w-full max-h-[85vh]',
          'data-[starting-style]:translate-y-full',
          'data-[ending-style]:translate-y-full',
        ],
      },
      left: {
        viewport: 'items-center justify-start',
        popup: [
          'h-full max-w-[85vw]',
          'data-[starting-style]:-translate-x-full',
          'data-[ending-style]:-translate-x-full',
        ],
      },
      right: {
        viewport: 'items-center justify-end',
        popup: [
          'h-full max-w-[85vw]',
          'data-[starting-style]:translate-x-full',
          'data-[ending-style]:translate-x-full',
        ],
      },
    },
    safeArea: {
      true: {},
      false: {},
    },
    safeAreaTop: {
      true: {
        popup: 'pt-[env(safe-area-inset-top)]',
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      position: 'center',
      defaultStyle: true,
      class: { popup: 'rounded-shape-xl' },
    },
    {
      position: 'top',
      defaultStyle: true,
      class: { popup: 'rounded-b-shape-xl' },
    },
    {
      position: 'bottom',
      defaultStyle: true,
      class: { popup: 'rounded-t-shape-xl' },
    },
    {
      position: 'left',
      defaultStyle: true,
      class: { popup: 'rounded-r-shape-xl' },
    },
    {
      position: 'right',
      defaultStyle: true,
      class: { popup: 'rounded-l-shape-xl' },
    },
    {
      position: 'top',
      safeArea: true,
      class: { popup: 'pt-[env(safe-area-inset-top)]' },
    },
    {
      position: 'bottom',
      safeArea: true,
      class: { popup: 'pb-[env(safe-area-inset-bottom)]' },
    },
    {
      position: 'left',
      safeArea: true,
      class: { popup: 'pl-[env(safe-area-inset-left)]' },
    },
    {
      position: 'right',
      safeArea: true,
      class: { popup: 'pr-[env(safe-area-inset-right)]' },
    },
    {
      position: 'center',
      safeArea: true,
      class: {
        popup:
          'pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]',
      },
    },
  ],
  defaultVariants: {
    defaultStyle: true,
    position: 'center',
    safeArea: false,
    safeAreaTop: false,
  },
})

export interface PopupSlots {
  backdrop: string
  viewport: string
  popup: string
}

export function getPopupStyles(
  position: PopupPosition = 'center',
  safeArea = false,
  safeAreaTop = false,
  defaultStyle = true,
): PopupSlots {
  const slots = popupTv({ position, safeArea, safeAreaTop, defaultStyle })
  return {
    backdrop: slots.backdrop(),
    viewport: slots.viewport(),
    popup: slots.popup(),
  }
}
