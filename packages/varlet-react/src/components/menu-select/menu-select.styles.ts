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
export type MenuSelectRadius = 'normal' | 'large'

const menuSelectTv = tv({
  slots: {
    positioner: 'z-[var(--z-popover)] outline-none',
    popup: [
      'min-w-[140px] bg-surface-container py-0 text-on-surface outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-200 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.8]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.8]',
      'data-[instant]:transition-none',
    ],
    option: [
      'relative overflow-hidden flex w-full cursor-pointer select-none items-center justify-between gap-2.5 text-[var(--menu-option-text-color)] outline-none transition-colors',
      'data-[highlighted]:bg-on-surface/8',
      'data-[popup-open]:bg-on-surface/8',
      'data-[child-selected]:text-primary data-[child-selected]:font-medium',
      'data-[selected]:bg-primary-container/50 data-[selected]:font-medium data-[selected]:text-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    optionContent: 'flex min-w-0 flex-1 items-center gap-2',
    optionIcon: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    checkIcon: 'h-4 w-4 shrink-0 text-primary',
    submenuArrow: 'h-4 w-4 shrink-0 text-on-surface-variant',
  },
  variants: {
    scrollable: {
      true: {
        popup: 'max-h-[278px] overflow-y-auto',
      },
    },
    radius: {
      normal: {
        popup: 'rounded-shape-xs',
      },
      large: {
        popup: 'rounded-shape-sm',
      },
    },
    size: {
      mini: {
        option: 'min-h-[24px] px-3 text-[10px] leading-4',
      },
      small: {
        option: 'min-h-[30px] px-3 text-xs leading-5',
      },
      normal: {
        option: 'min-h-[38px] px-3 text-md leading-5',
      },
      large: {
        option: 'min-h-[46px] px-3 text-base leading-6',
      },
    },
  },
  defaultVariants: {
    scrollable: false,
    size: 'normal',
    radius: 'normal',
  },
})

export interface MenuSelectSlots {
  positioner: string
  popup: string
  option: string
  optionContent: string
  optionIcon: string
  checkIcon: string
  submenuArrow: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for MenuSelect and MenuOption.
 */
export function getMenuSelectStyles(
  scrollable = false,
  size: MenuSelectSize = 'normal',
  radius: MenuSelectRadius = 'normal',
): MenuSelectSlots {
  const slots = menuSelectTv({ scrollable, size, radius })
  return {
    positioner: slots.positioner(),
    popup: slots.popup(),
    option: slots.option(),
    optionContent: slots.optionContent(),
    optionIcon: slots.optionIcon(),
    checkIcon: slots.checkIcon(),
    submenuArrow: slots.submenuArrow(),
  }
}
