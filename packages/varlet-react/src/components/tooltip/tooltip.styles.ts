import { tv } from '../../utils/tv'

export type TooltipColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const tooltipTv = tv({
  slots: {
    positioner: 'z-[var(--z-popover)] outline-none',
    popup: [
      'relative max-w-[260px] rounded-shape-xs px-4 py-2 text-sm font-normal leading-5 shadow-elevation-2',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-200 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.8]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.8]',
      'data-[instant]:transition-none',
    ],
    arrow: [
      'h-2 w-2 rotate-45 rounded-[1px]',
      'data-[side=top]:-bottom-1',
      'data-[side=bottom]:-top-1',
      'data-[side=left]:-right-1',
      'data-[side=right]:-left-1',
      'data-[side=inline-start]:-right-1',
      'data-[side=inline-end]:-left-1',
    ],
  },
  variants: {
    color: {
      default: {
        popup: 'bg-inverse-surface text-[var(--tooltip-default-text-color)]',
        arrow: 'bg-inverse-surface',
      },
      primary: {
        popup: 'bg-primary text-on-primary',
        arrow: 'bg-primary',
      },
      info: {
        popup: 'bg-info text-on-info',
        arrow: 'bg-info',
      },
      success: {
        popup: 'bg-success text-on-success',
        arrow: 'bg-success',
      },
      warning: {
        popup: 'bg-warning text-on-warning',
        arrow: 'bg-warning',
      },
      danger: {
        popup: 'bg-danger text-on-danger',
        arrow: 'bg-danger',
      },
    },
  },
  defaultVariants: {
    color: 'default',
  },
})

export interface TooltipSlots {
  positioner: string
  popup: string
  arrow: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Tooltip.
 */
export function getTooltipStyles(color: TooltipColor = 'default'): TooltipSlots {
  const slots = tooltipTv({ color })
  return {
    positioner: slots.positioner(),
    popup: slots.popup(),
    arrow: slots.arrow(),
  }
}
