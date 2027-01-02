import { tv } from '../../utils/tv'

const swipeTv = tv({
  slots: {
    root: 'relative overflow-hidden select-none touch-pan-y group/swipe',
    track: 'flex h-full w-full will-change-transform',
    item: 'h-full w-full shrink-0 overflow-hidden',
    indicators: 'pointer-events-none absolute flex',
    indicator: [
      'pointer-events-auto size-2 cursor-pointer rounded-full border-0 bg-media-control-text p-0 opacity-30',
      'transition-[width,height,background-color,opacity] duration-200',
    ],
    navigationButton: [
      'absolute z-9 inline-flex cursor-pointer items-center justify-center border-0',
      'size-9 rounded-[50%]',
      'bg-media-control-subtle-bg text-media-control-text outline-none',
      'transition-[opacity,background-color] duration-200 hover:bg-media-control-bg',
      'disabled:cursor-not-allowed disabled:opacity-35',
      '[&>svg]:size-5',
    ],
    navigationPrev: '',
    navigationNext: '',
  },
  variants: {
    vertical: {
      true: {
        root: 'touch-pan-x',
        track: 'flex-col',
        indicators: 'bottom-1/2 left-2.5 flex-col translate-y-1/2',
        indicator: 'my-1',
        navigationPrev: 'top-2 left-1/2 -translate-x-1/2',
        navigationNext: 'bottom-2 left-1/2 -translate-x-1/2',
      },
      false: {
        indicators: 'bottom-2.5 left-1/2 -translate-x-1/2 flex-row',
        indicator: 'mx-1',
        navigationPrev: 'left-2 top-1/2 -translate-y-1/2',
        navigationNext: 'right-2 top-1/2 -translate-y-1/2',
      },
    },
    active: {
      true: {
        indicator: 'opacity-100',
      },
      false: {},
    },
    hoverOnly: {
      true: {
        navigationButton:
          'opacity-0 pointer-events-none group-hover/swipe:opacity-100 group-hover/swipe:pointer-events-auto group-focus-within/swipe:opacity-100 group-focus-within/swipe:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto',
      },
      false: {},
    },
  },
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
