import { tv } from 'tailwind-variants'

export type MenuSelectPlacement =
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'left'
  | 'right'

export type MenuSelectSize = 'mini' | 'small' | 'normal' | 'large'

const menuSelectTv = tv({
  slots: {
    positioner: 'z-50 outline-none',
    popup: [
      'min-w-[140px] rounded-xl bg-surface-container py-1 text-on-surface var-elevation-2 outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-180 ease-[var(--cubic-bezier)]',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
      'data-[instant]:transition-none',
    ],
    option: [
      'flex w-full cursor-pointer select-none items-center justify-between gap-2.5 text-on-surface outline-none transition-colors',
      'data-[highlighted]:bg-on-surface/8',
      'data-[selected]:bg-primary-container/50 data-[selected]:font-medium data-[selected]:text-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    optionContent: 'flex min-w-0 flex-1 items-center gap-2',
    optionIcon: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    checkIcon: 'h-4 w-4 shrink-0 text-primary',
  },
  variants: {
    scrollable: {
      true: {
        popup: 'max-h-60 overflow-y-auto',
      },
    },
    size: {
      mini: {
        option: 'px-2.5 py-1 text-xs leading-4',
      },
      small: {
        option: 'px-3 py-1.5 text-sm leading-5',
      },
      normal: {
        option: 'px-3.5 py-2 text-md leading-5',
      },
      large: {
        option: 'px-4 py-2.5 text-lg leading-6',
      },
    },
  },
  defaultVariants: {
    scrollable: false,
    size: 'normal',
  },
})

export interface MenuSelectSlots {
  positioner: string
  popup: string
  option: string
  optionContent: string
  optionIcon: string
  checkIcon: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for MenuSelect and MenuOption.
 */
export function getMenuSelectStyles(
  scrollable = false,
  size: MenuSelectSize = 'normal',
): MenuSelectSlots {
  const slots = menuSelectTv({ scrollable, size })
  return {
    positioner: slots.positioner(),
    popup: slots.popup(),
    option: slots.option(),
    optionContent: slots.optionContent(),
    optionIcon: slots.optionIcon(),
    checkIcon: slots.checkIcon(),
  }
}
