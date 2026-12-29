import { tv } from 'tailwind-variants'

const swipeTv = tv({
  slots: {
    root: 'relative overflow-hidden select-none touch-pan-y',
    track: 'flex h-full w-full will-change-transform',
    item: 'h-full w-full shrink-0 overflow-hidden',
    indicators: 'pointer-events-none absolute z-10 flex items-center justify-center gap-1.5',
    indicator:
      'pointer-events-auto h-1.5 w-1.5 rounded-full bg-white/50 p-0 border-0 cursor-pointer transition-[width,height,background-color,opacity] duration-200',
  },
  variants: {
    vertical: {
      true: {
        root: 'touch-pan-x',
        track: 'flex-col',
        indicators: 'right-3 top-1/2 -translate-y-1/2 flex-col',
      },
      false: {
        indicators: 'bottom-3 left-1/2 -translate-x-1/2 flex-row',
      },
    },
    active: {
      true: {
        indicator: 'bg-primary opacity-100',
      },
      false: {
        indicator: 'opacity-70 hover:opacity-100',
      },
    },
  },
  compoundVariants: [
    {
      vertical: false,
      active: true,
      class: {
        indicator: 'w-4',
      },
    },
    {
      vertical: true,
      active: true,
      class: {
        indicator: 'h-4',
      },
    },
  ],
  defaultVariants: {
    vertical: false,
    active: false,
  },
})

export interface SwipeSlots {
  root: string
  track: string
  item: string
  indicators: string
  indicator: string
}

export function getSwipeStyles(vertical: boolean): SwipeSlots {
  const slots = swipeTv({ vertical })
  return {
    root: slots.root(),
    track: slots.track(),
    item: slots.item(),
    indicators: slots.indicators(),
    indicator: slots.indicator(),
  }
}

export function getSwipeIndicatorClass(vertical: boolean, active: boolean): string {
  return swipeTv({ vertical, active }).indicator()
}
