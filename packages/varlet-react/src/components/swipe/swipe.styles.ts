import { tv } from 'tailwind-variants'

const swipeTv = tv({
  slots: {
    root: 'relative overflow-hidden select-none touch-pan-y group/swipe',
    track: 'flex h-full w-full will-change-transform',
    item: 'h-full w-full shrink-0 overflow-hidden',
    indicators: 'pointer-events-none absolute z-10 flex items-center justify-center gap-1.5',
    indicator:
      'pointer-events-auto h-1.5 w-1.5 rounded-full bg-media-control-muted p-0 border-0 cursor-pointer transition-[width,height,background-color,opacity] duration-200',
    navigationButton: [
      'absolute z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0',
      'bg-media-control-subtle-bg text-media-control-text outline-none backdrop-blur-[2px]',
      'transition-[opacity,background-color] duration-200 hover:bg-media-control-bg',
      'focus-visible:ring-2 focus-visible:ring-primary/60',
      'disabled:cursor-not-allowed disabled:opacity-35',
    ],
    navigationPrev: '',
    navigationNext: '',
  },
  variants: {
    vertical: {
      true: {
        root: 'touch-pan-x',
        track: 'flex-col',
        indicators: 'right-3 top-1/2 -translate-y-1/2 flex-col',
        navigationPrev: 'top-2 left-1/2 -translate-x-1/2',
        navigationNext: 'bottom-2 left-1/2 -translate-x-1/2',
      },
      false: {
        indicators: 'bottom-3 left-1/2 -translate-x-1/2 flex-row',
        navigationPrev: 'left-2 top-1/2 -translate-y-1/2',
        navigationNext: 'right-2 top-1/2 -translate-y-1/2',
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
    hoverOnly: {
      true: {
        navigationButton:
          'opacity-0 pointer-events-none group-hover/swipe:opacity-100 group-hover/swipe:pointer-events-auto group-focus-within/swipe:opacity-100 group-focus-within/swipe:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto',
      },
      false: {},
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
    hoverOnly: false,
  },
})

export interface SwipeSlots {
  root: string
  track: string
  item: string
  indicators: string
  indicator: string
  navigationPrev: string
  navigationNext: string
}

export function getSwipeStyles(vertical: boolean, hoverOnly = false): SwipeSlots {
  const slots = swipeTv({ vertical, hoverOnly })
  return {
    root: slots.root(),
    track: slots.track(),
    item: slots.item(),
    indicators: slots.indicators(),
    indicator: slots.indicator(),
    navigationPrev: `${slots.navigationButton()} ${slots.navigationPrev()}`,
    navigationNext: `${slots.navigationButton()} ${slots.navigationNext()}`,
  }
}

export function getSwipeIndicatorClass(vertical: boolean, active: boolean): string {
  return swipeTv({ vertical, active }).indicator()
}
