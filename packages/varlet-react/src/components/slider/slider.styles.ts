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
    track: 'relative h-1 w-full rounded-[4px] bg-surface-container-highest',
    indicator: 'h-full rounded-[4px] transition-[background-color] duration-200',
    thumb: [
      'relative h-4 w-4 rounded-full var-elevation-1 outline-none',
      'transition-[scale,background-color,box-shadow] duration-200 ease-[var(--cubic-bezier)]',
      "before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:h-9 before:w-9 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:opacity-0 before:scale-75 before:content-['']",
      'before:transition-[opacity,scale,background-color] before:duration-300 before:ease-[var(--cubic-bezier)]',
      'hover:var-elevation-2 hover:before:opacity-[var(--opacity-hover)] hover:before:scale-100',
      'focus-visible:before:opacity-30 focus-visible:before:scale-100',
      'data-[dragging]:scale-110 data-[dragging]:var-elevation-3 data-[dragging]:before:opacity-30 data-[dragging]:before:scale-100',
      'data-[disabled]:cursor-not-allowed data-[disabled]:before:hidden data-[disabled]:hover:var-elevation-1',
    ],
    label: [
      'pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2',
      'inline-flex h-6 min-w-6 items-center justify-center whitespace-nowrap rounded-full px-2 text-xs font-medium var-elevation-2',
      "after:pointer-events-none after:absolute after:-bottom-1 after:left-1/2 after:h-2 after:w-2 after:-translate-x-1/2 after:rotate-45 after:bg-inherit after:content-['']",
      'origin-bottom transition-[opacity,scale,translate] duration-300 ease-[var(--cubic-bezier)]',
      'starting:opacity-0 starting:scale-0 starting:translate-y-2',
    ],
  },
  variants: {
    color: {
      primary: {
        indicator: 'bg-primary',
        thumb: 'bg-primary before:bg-primary',
        label: 'bg-primary text-on-primary',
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
