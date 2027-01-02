import { tv } from '../../utils/tv'

const datePickerTv = tv({
  slots: {
    root: 'relative flex w-full max-w-[320px] min-w-72.5 flex-col overflow-hidden rounded-shape-picker bg-surface-container-high text-sm leading-[inherit] text-on-surface select-none',
    title:
      'flex min-h-[105px] flex-col justify-between gap-2 bg-surface-container-high px-5 pt-5 pb-4 text-on-surface-ink',
    hint: 'text-sm leading-[inherit] font-normal text-on-surface-variant',
    yearButton: [
      'inline-flex w-fit cursor-pointer items-center text-sm font-medium text-on-surface-ink opacity-75 transition-[opacity,color] duration-200 ease-standard hover:opacity-100',
      'data-[active]:opacity-100',
    ],
    dateText:
      'flex h-12 items-center justify-normal truncate text-[34px] leading-[inherit] font-medium text-on-surface-ink',
    body: 'relative flex h-76 flex-col gap-2 overflow-x-hidden overflow-y-auto bg-surface-container-high px-3 pb-4 transition-[background-color] duration-200',
    header: [
      'sticky top-0 z-2 flex w-[calc(100%+24px)] -mx-3 items-center justify-between bg-surface-container-high pb-4 text-on-surface-variant',
      'box-border px-4',
    ],
    headerArrow: [
      'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-on-surface-variant [filter:opacity(1)]',
      'transition-[background-color,color] duration-200 ease-standard hover:bg-on-surface/[var(--opacity-hover)] focus-visible:outline-2 focus-visible:outline-primary',
      'disabled:pointer-events-none disabled:opacity-[var(--opacity-disabled)]',
    ],
    headerLabel: [
      'inline-flex cursor-pointer items-center justify-center rounded-full px-3 py-1 text-sm font-bold text-on-surface-variant',
      'transition-[background-color,color] duration-200 ease-standard hover:bg-on-surface/[var(--opacity-hover)]',
    ],
    weekRow: 'flex text-center',
    weekCell: 'w-[14.28%] py-2 text-sm leading-[inherit] text-on-surface-ink [font-weight:normal]',
    dayGrid: 'flex flex-wrap',
    dayCell: 'relative flex min-h-5.25 w-[14.28%] justify-center py-0.5 text-sm leading-[inherit]',
    dayButton: [
      'inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-sm leading-[inherit] text-on-surface-ink',
      'transition-[background-color,color,scale] duration-200 ease-standard',
      'hover:bg-on-surface/[var(--opacity-hover)] active:scale-95 focus-visible:outline-2 focus-visible:outline-primary',
      'data-[today]:border data-[today]:border-primary data-[today]:text-primary',
      'data-[in-range]:w-full data-[in-range]:rounded-none data-[in-range]:bg-primary-container data-[in-range]:text-on-primary-container',
      'data-[selected]:bg-primary data-[selected]:text-on-primary data-[selected]:border-transparent data-[selected]:font-medium',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    monthGrid: 'flex flex-wrap justify-between px-3',
    monthButton: [
      'inline-flex h-11.5 w-[32%] max-w-35 cursor-pointer items-center justify-center rounded-full px-2 text-sm leading-[inherit] text-on-surface-ink [font-weight:normal]',
      'transition-[background-color,color,scale] duration-200 ease-standard',
      'hover:bg-on-surface/[var(--opacity-hover)] active:scale-95 focus-visible:outline-2 focus-visible:outline-primary',
      'data-[current]:border data-[current]:border-primary data-[current]:text-primary',
      'data-[in-range]:bg-primary-container data-[in-range]:text-on-primary-container',
      'data-[selected]:bg-primary data-[selected]:text-on-primary data-[selected]:border-transparent',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    yearGrid: 'flex max-h-[260px] flex-wrap justify-between overflow-y-auto px-3',
    yearOption: [
      'inline-flex h-11.5 w-[32%] max-w-35 cursor-pointer items-center justify-center rounded-full px-2 text-sm leading-[inherit] text-on-surface-ink [font-weight:normal]',
      'transition-[background-color,color,scale] duration-200 ease-standard',
      'hover:bg-on-surface/[var(--opacity-hover)] active:scale-95 focus-visible:outline-2 focus-visible:outline-primary',
      'data-[current]:border data-[current]:border-primary data-[current]:text-primary',
      'data-[in-range]:bg-primary-container data-[in-range]:text-on-primary-container',
      'data-[selected]:bg-primary data-[selected]:text-on-primary data-[selected]:border-transparent',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    actions: 'flex items-center justify-end gap-2 bg-surface-container-high px-5 pt-2.5 pb-5',
  },
  variants: {
    range: {
      true: {
        dateText: 'text-xl leading-[inherit]',
      },
      false: {},
    },
    showTitle: {
      true: {},
      false: {
        body: 'h-81',
        header: 'pt-5',
      },
    },
  },
  defaultVariants: {
    range: false,
    showTitle: true,
  },
})

export interface DatePickerStyleOptions {
  range?: boolean
  showTitle?: boolean
}

export interface DatePickerSlots {
  root: string
  title: string
  hint: string
  yearButton: string
  dateText: string
  body: string
  header: string
  headerArrow: string
  headerLabel: string
  weekRow: string
  weekCell: string
  dayGrid: string
  dayCell: string
  dayButton: string
  monthGrid: string
  monthButton: string
  yearGrid: string
  yearOption: string
  actions: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for DatePicker.
 */
export function getDatePickerStyles(options: DatePickerStyleOptions = {}): DatePickerSlots {
  const slots = datePickerTv({
    range: options.range ?? false,
    showTitle: options.showTitle ?? true,
  })
  return {
    root: slots.root(),
    title: slots.title(),
    hint: slots.hint(),
    yearButton: slots.yearButton(),
    dateText: slots.dateText(),
    body: slots.body(),
    header: slots.header(),
    headerArrow: slots.headerArrow(),
    headerLabel: slots.headerLabel(),
    weekRow: slots.weekRow(),
    weekCell: slots.weekCell(),
    dayGrid: slots.dayGrid(),
    dayCell: slots.dayCell(),
    dayButton: slots.dayButton(),
    monthGrid: slots.monthGrid(),
    monthButton: slots.monthButton(),
    yearGrid: slots.yearGrid(),
    yearOption: slots.yearOption(),
    actions: slots.actions(),
  }
}
