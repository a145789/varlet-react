import { tv } from '../../utils/tv'

export type SliderColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type SliderLabelVisible = 'never' | 'normal' | 'always'
export type SliderDirection = 'horizontal' | 'vertical'

const sliderTv = tv({
  slots: {
    root: [
      'relative touch-none select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]', // vue: --slider-disabled-opacity
      'data-[readonly]:cursor-default',
    ],
    control: [
      'relative flex cursor-pointer items-center',
      'data-[disabled]:cursor-not-allowed',
      'data-[readonly]:pointer-events-none data-[readonly]:cursor-default',
    ],
    track: 'relative rounded-shape-xs bg-surface-container-highest', // vue: --slider-track-background@background-color --slider-track-border-radius
    indicator: 'rounded-shape-xs transition-[background-color] duration-200', // vue: --slider-track-fill-border-radius
    thumb: [
      'relative h-4 w-4 rounded-full shadow-elevation-1 outline-none', // vue: --slider-thumb-size
      'transition-[scale,background-color,box-shadow] duration-200 ease-standard',
      "before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:h-9 before:w-9 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:opacity-0 before:scale-75 before:content-['']",
      'before:transition-[opacity,scale,background-color] before:duration-300 before:ease-standard',
      'hover:shadow-elevation-2 hover:before:opacity-[var(--opacity-hover)] hover:before:scale-100',
      'focus-visible:before:opacity-30 focus-visible:before:scale-100',
      'data-[dragging]:scale-110 data-[dragging]:shadow-elevation-3 data-[dragging]:before:opacity-30 data-[dragging]:before:scale-100',
      'data-[disabled]:cursor-not-allowed data-[disabled]:before:hidden data-[disabled]:hover:shadow-elevation-1',
    ],
    label: [
      'pointer-events-none absolute',
      'inline-flex h-6 min-w-6 items-center justify-center whitespace-nowrap rounded-full px-2 text-xs leading-[inherit] font-medium shadow-elevation-2', // vue: --slider-thumb-label-font-size
      "after:pointer-events-none after:absolute after:h-2 after:w-2 after:rotate-45 after:bg-inherit after:content-['']",
      'transition-[opacity,scale,translate] duration-300 ease-standard',
      'starting:opacity-0 starting:scale-0',
    ],
  },
  variants: {
    direction: {
      horizontal: {
        root: 'flex w-full flex-col justify-center',
        control: 'w-full py-3',
        track: 'h-1 w-full', // vue: --slider-track-height
        indicator: 'h-full',
        label: [
          'bottom-full left-1/2 mb-3 -translate-x-1/2 origin-bottom starting:translate-y-2',
          'after:-bottom-1 after:left-1/2 after:-translate-x-1/2',
        ],
      },
      vertical: {
        root: 'inline-flex h-full min-h-32 w-auto flex-col items-center justify-center',
        control: 'h-full w-auto flex-col justify-center px-3',
        track: 'h-full w-1', // vue: --slider-track-height@width
        indicator: 'w-full',
        label: [
          'left-full top-1/2 ml-3 -translate-y-1/2 origin-left starting:-translate-x-2',
          'after:-left-1 after:top-1/2 after:-translate-y-1/2',
        ],
      },
    },
    color: {
      primary: {
        indicator: 'bg-primary', // vue: --slider-track-fill-background@background-color
        thumb: 'bg-primary before:bg-primary', // vue: --slider-thumb-block-background@background-color --slider-thumb-ripple-background@background-color
        label: 'bg-primary text-on-primary', // vue: --slider-thumb-label-background@background-color --slider-thumb-label-text-color@color
      },
      info: {
        indicator: 'bg-info',
        thumb: 'bg-info before:bg-info',
        label: 'bg-info text-on-info',
      },
      success: {
        indicator: 'bg-success',
        thumb: 'bg-success before:bg-success',
        label: 'bg-success text-on-success',
      },
      warning: {
        indicator: 'bg-warning',
        thumb: 'bg-warning before:bg-warning',
        label: 'bg-warning text-on-warning',
      },
      danger: {
        indicator: 'bg-danger',
        thumb: 'bg-danger before:bg-danger',
        label: 'bg-danger text-on-danger',
      },
    },
  },
  defaultVariants: {
    direction: 'horizontal',
    color: 'primary',
  },
})

export interface SliderStyleOptions {
  color?: SliderColor
  direction?: SliderDirection
}

export interface SliderSlots {
  root: string
  control: string
  track: string
  indicator: string
  thumb: string
  label: string
}

export function getSliderStyles(options: SliderStyleOptions = {}): SliderSlots {
  const slots = sliderTv(options)
  return {
    root: slots.root(),
    control: slots.control(),
    track: slots.track(),
    indicator: slots.indicator(),
    thumb: slots.thumb(),
    label: slots.label(),
  }
}
