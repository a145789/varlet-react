import { tv } from '../../utils/tv'

const dateInputTv = tv({
  slots: {
    trigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 bg-transparent p-0 text-left text-on-surface outline-none',
      'disabled:cursor-not-allowed',
    ],
    value: 'min-w-0 flex-1 truncate transition-opacity duration-150',
    placeholder: 'text-on-surface-variant/60',
    clearButton: [
      'inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-[background-color,color] duration-200 ease-standard hover:bg-on-surface/[var(--opacity-hover)] hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    suffixGroup: 'inline-flex shrink-0 items-center gap-1.5',
    calendarIcon: 'h-4 w-4 text-on-surface-variant',
    positioner: 'z-[var(--z-popover)] outline-none',
    popup: [
      'w-80 overflow-hidden rounded-shape-picker bg-surface-container-high shadow-elevation-3 outline-none', // vue: --date-input-picker-width
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale] duration-200 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
      'data-[instant]:transition-none',
    ],
    datetimePanel: 'flex flex-col gap-2 border-t border-outline-variant/60 px-3 py-2.5',
    datetimeRow: 'flex items-center justify-center gap-2',
    datetimeRangeRow: 'flex flex-wrap items-center justify-center gap-1.5',
    timeGroup: 'inline-flex items-center gap-1',
    timeSelect: [
      'h-7.5 min-w-9 cursor-pointer rounded-shape-xs border border-outline bg-transparent px-2 text-center text-sm leading-[inherit] font-normal text-inherit tabular-nums outline-none', // vue: --date-input-time-select-border-color@border-color
      '[-webkit-appearance:none] [&::picker-icon]:hidden',
      'transition-[border-color] duration-200 ease-standard',
      'enabled:hover:border-primary focus:border-primary focus:text-primary', // vue: --date-input-time-select-active-color@border-color --date-input-time-select-active-color@color
      'disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]',
    ],
    timeSeparator: 'text-sm leading-[inherit] text-on-surface-variant', // vue: --date-input-time-select-separator-color@color
    rangeArrow: 'text-xs leading-[inherit] text-on-surface-variant', // vue: --date-input-time-select-separator-color@color
  },
  variants: {
    size: {
      small: {
        trigger: 'min-h-5 text-sm leading-5',
      },
      normal: {
        trigger: 'min-h-6 text-base leading-6',
      },
    },
  },
  defaultVariants: {
    size: 'normal',
  },
})

export interface DateInputSlots {
  trigger: string
  value: string
  placeholder: string
  clearButton: string
  suffixGroup: string
  calendarIcon: string
  positioner: string
  popup: string
  datetimePanel: string
  datetimeRow: string
  datetimeRangeRow: string
  timeGroup: string
  timeSelect: string
  timeSeparator: string
  rangeArrow: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for DateInput.
 */
export function getDateInputStyles(size: 'small' | 'normal' = 'normal'): DateInputSlots {
  const slots = dateInputTv({ size })
  return {
    trigger: slots.trigger(),
    value: slots.value(),
    placeholder: slots.placeholder(),
    clearButton: slots.clearButton(),
    suffixGroup: slots.suffixGroup(),
    calendarIcon: slots.calendarIcon(),
    positioner: slots.positioner(),
    popup: slots.popup(),
    datetimePanel: slots.datetimePanel(),
    datetimeRow: slots.datetimeRow(),
    datetimeRangeRow: slots.datetimeRangeRow(),
    timeGroup: slots.timeGroup(),
    timeSelect: slots.timeSelect(),
    timeSeparator: slots.timeSeparator(),
    rangeArrow: slots.rangeArrow(),
  }
}
