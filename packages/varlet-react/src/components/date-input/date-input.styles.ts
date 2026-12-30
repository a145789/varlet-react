import { tv } from 'tailwind-variants'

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
      'transition-[background-color,color] duration-200 ease-[var(--cubic-bezier)] hover:bg-on-surface/[var(--opacity-hover)] hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    suffixGroup: 'inline-flex shrink-0 items-center gap-1.5',
    calendarIcon: 'h-4 w-4 text-on-surface-variant',
    positioner: 'z-50 outline-none',
    popup: [
      'overflow-hidden rounded-[20px] bg-surface-container-high var-elevation-3 outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale] duration-200 ease-[var(--cubic-bezier)]',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
      'data-[instant]:transition-none',
    ],
    datetimePanel: 'flex flex-col gap-2 border-t border-outline-variant/60 px-3 py-2.5',
    datetimeRow: 'flex items-center justify-center gap-2',
    datetimeRangeRow: 'flex flex-wrap items-center justify-center gap-1.5',
    timeGroup: 'inline-flex items-center gap-1',
    timeSelect: [
      'h-8 min-w-[48px] cursor-pointer rounded-[6px] border border-outline bg-surface-container-lowest px-1.5 text-center text-xs font-medium text-on-surface outline-none',
      '[-webkit-appearance:none] [&::picker-icon]:hidden',
      'transition-[border-color] duration-200 ease-[var(--cubic-bezier)]',
      'hover:border-on-surface focus:border-primary focus:ring-1 focus:ring-primary',
      'disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]',
    ],
    timeSeparator: 'text-xs font-semibold text-on-surface-variant',
    rangeArrow: 'text-xs text-on-surface-variant',
  },
  variants: {
    size: {
      small: {
        trigger: 'min-h-[20px] text-[14px] leading-[20px]',
      },
      normal: {
        trigger: 'min-h-[24px] text-[16px] leading-[24px]',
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
