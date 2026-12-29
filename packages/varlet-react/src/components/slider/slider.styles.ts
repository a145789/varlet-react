import { tv } from 'tailwind-variants'

export type SliderColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type SliderLabelVisible = 'never' | 'normal' | 'always'

const sliderTv = tv({
  slots: {
    root: [
      'relative flex w-full touch-none flex-col justify-center select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    control: [
      'relative flex w-full cursor-pointer items-center py-3',
      'data-[disabled]:cursor-not-allowed',
      'data-[readonly]:pointer-events-none data-[readonly]:cursor-default',
    ],
    track: 'relative h-1 w-full rounded-full bg-surface-container-highest',
    indicator: 'h-full rounded-full transition-[background-color] duration-200',
    thumb: [
      'relative h-4 w-4 rounded-full shadow-sm outline-none',
      'transition-[scale,translate,transform,box-shadow,background-color] duration-150',
      'focus-visible:ring-4 data-[dragging]:scale-110 data-[dragging]:ring-4',
      'hover:ring-4',
      'data-[disabled]:cursor-not-allowed data-[disabled]:hover:ring-0',
    ],
    label: [
      'pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2',
      'whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium shadow-sm',
      'transition-[opacity,scale,translate,transform] duration-150',
    ],
  },
  variants: {
    color: {
      primary: {
        indicator: 'bg-primary',
        thumb:
          'bg-primary hover:ring-primary/15 focus-visible:ring-primary/25 data-[dragging]:ring-primary/25',
        label: 'bg-primary text-on-primary',
      },
      info: {
        indicator: 'bg-info',
        thumb: 'bg-info hover:ring-info/15 focus-visible:ring-info/25 data-[dragging]:ring-info/25',
        label: 'bg-info text-on-info',
      },
      success: {
        indicator: 'bg-success',
        thumb:
          'bg-success hover:ring-success/15 focus-visible:ring-success/25 data-[dragging]:ring-success/25',
        label: 'bg-success text-on-success',
      },
      warning: {
        indicator: 'bg-warning',
        thumb:
          'bg-warning hover:ring-warning/15 focus-visible:ring-warning/25 data-[dragging]:ring-warning/25',
        label: 'bg-warning text-on-warning',
      },
      danger: {
        indicator: 'bg-danger',
        thumb:
          'bg-danger hover:ring-danger/15 focus-visible:ring-danger/25 data-[dragging]:ring-danger/25',
        label: 'bg-danger text-on-danger',
      },
    },
  },
  defaultVariants: {
    color: 'primary',
  },
})

export interface SliderStyleOptions {
  color?: SliderColor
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
