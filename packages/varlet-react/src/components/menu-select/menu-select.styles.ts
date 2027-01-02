import { tv } from '../../utils/tv'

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
      'min-w-[140px] bg-surface-container p-0 text-on-surface outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-200 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.8]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.8]',
      'data-[instant]:transition-none',
    ],
    option: [
      'group/option relative flex w-full min-w-0 cursor-pointer select-none items-center justify-between gap-2.5 overflow-hidden px-3 text-on-surface-ink outline-none [-webkit-tap-highlight-color:transparent]',
      'transition-colors',
      'data-[highlighted]:bg-current/12 data-[popup-open]:bg-current/12',
      'data-[child-selected]:text-primary',
      'data-[selected]:text-primary',
      'data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled',
    ],
    cover:
      'pointer-events-none absolute inset-0 bg-primary opacity-0 group-data-[selected]/option:opacity-20',
    optionContent: 'flex min-w-0 flex-1 items-center gap-2',
    optionIcon: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    checkIcon: 'h-4 w-4 shrink-0 text-primary',
    arrow: 'py-0 pr-1.5 pl-2',
    submenuArrow: 'size-4.5 shrink-0 text-on-surface-variant',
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
        popup: 'rounded-shape-lg',
      },
    },
    size: {
      mini: {
        option: 'h-6 text-2xs leading-[inherit]',
      },
      small: {
        option: 'h-7.5 text-xs leading-[inherit]',
      },
      normal: {
        option: 'h-9.5 text-sm leading-[inherit]',
      },
      large: {
        option: 'h-11.5 text-base leading-[inherit]',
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
  cover: string
  optionContent: string
  optionIcon: string
  checkIcon: string
  arrow: string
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
    cover: slots.cover(),
    optionContent: slots.optionContent(),
    optionIcon: slots.optionIcon(),
    checkIcon: slots.checkIcon(),
    arrow: slots.arrow(),
    submenuArrow: slots.submenuArrow(),
  }
}
