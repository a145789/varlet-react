import { tv } from 'tailwind-variants'

const datePickerTv = tv({
  slots: {
    root: 'flex w-full max-w-[320px] flex-col overflow-hidden rounded-[20px] bg-surface-container-high text-on-surface select-none',
    title: 'flex flex-col gap-1 bg-primary px-5 py-4 text-on-primary',
    hint: 'text-xs font-medium tracking-wider uppercase opacity-80',
    yearButton: [
      'inline-flex w-fit cursor-pointer items-center text-sm font-medium opacity-85 transition-opacity hover:opacity-100',
      'data-[active]:opacity-100',
    ],
    dateText: 'text-2xl font-medium leading-8 truncate',
    body: 'flex flex-col gap-2 p-3',
    header: 'flex items-center justify-between gap-2 px-1 py-1',
    headerArrow: [
      'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-colors hover:bg-on-surface/8 focus-visible:outline-2 focus-visible:outline-primary',
      'disabled:pointer-events-none disabled:opacity-[var(--opacity-disabled)]',
    ],
    headerLabel: [
      'inline-flex cursor-pointer items-center justify-center rounded-full px-3 py-1 text-sm font-medium text-on-surface',
      'transition-colors hover:bg-on-surface/8',
    ],
    weekRow: 'grid grid-cols-7 text-center',
    weekCell: 'flex h-8 items-center justify-center text-xs font-medium text-on-surface-variant',
    dayGrid: 'grid grid-cols-7 gap-y-0.5',
    dayCell: 'flex h-9 items-center justify-center',
    dayButton: [
      'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm text-on-surface transition-colors',
      'hover:bg-on-surface/8 focus-visible:outline-2 focus-visible:outline-primary',
      'data-[today]:border data-[today]:border-primary data-[today]:text-primary',
      'data-[in-range]:bg-primary-container data-[in-range]:text-on-primary-container data-[in-range]:rounded-none data-[in-range]:w-full',
      'data-[selected]:bg-primary data-[selected]:text-on-primary data-[selected]:hover:bg-primary/90 data-[selected]:border-transparent data-[selected]:font-medium',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    monthGrid: 'grid grid-cols-3 gap-2 py-2',
    monthButton: [
      'inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-2 text-sm font-medium text-on-surface transition-colors',
      'hover:bg-on-surface/8 focus-visible:outline-2 focus-visible:outline-primary',
      'data-[in-range]:bg-primary-container data-[in-range]:text-on-primary-container',
      'data-[selected]:bg-primary data-[selected]:text-on-primary data-[selected]:hover:bg-primary/90',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    yearGrid: 'grid max-h-[260px] grid-cols-3 gap-2 overflow-y-auto py-2 pr-1',
    yearOption: [
      'inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-2 text-sm font-medium text-on-surface tabular-nums transition-colors',
      'hover:bg-on-surface/8 focus-visible:outline-2 focus-visible:outline-primary',
      'data-[in-range]:bg-primary-container data-[in-range]:text-on-primary-container',
      'data-[selected]:bg-primary data-[selected]:text-on-primary data-[selected]:hover:bg-primary/90',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    actions: 'flex items-center justify-end gap-2 border-t border-outline/30 px-3 py-2',
  },
})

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
export function getDatePickerStyles(): DatePickerSlots {
  const slots = datePickerTv()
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
