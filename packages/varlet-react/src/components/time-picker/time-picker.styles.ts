import { tv } from 'tailwind-variants'

const timePickerTv = tv({
  slots: {
    root: 'flex w-full max-w-[300px] flex-col overflow-hidden rounded-[20px] bg-surface-container-high text-on-surface select-none',
    title:
      'flex min-h-[105px] flex-col gap-5 bg-surface-container-high px-5 pt-5 pb-4 text-[var(--time-picker-title-color)]',
    hint: 'text-sm font-normal text-on-surface-variant',
    timeRow: 'flex items-center justify-end gap-2.5',
    segments: 'flex items-center gap-1 text-[40px] font-normal tabular-nums leading-[48px]',
    segmentButton: [
      'cursor-pointer rounded-lg bg-surface-container-highest px-3 py-2 text-[var(--time-picker-title-color)]',
      'transition-[background-color,color] duration-300 ease-[var(--cubic-bezier)]',
      'hover:bg-primary-container/60 data-[active]:bg-primary-container data-[active]:text-on-primary-container',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    separator: 'text-on-surface-variant',
    ampmColumn:
      'flex flex-col overflow-hidden rounded-lg border border-outline divide-y divide-outline',
    ampmButton: [
      'cursor-pointer p-2 text-xs font-medium tracking-wide text-on-surface-variant',
      'transition-[background-color,color] duration-300 ease-[var(--cubic-bezier)]',
      'hover:bg-on-surface/[var(--opacity-hover)] data-[active]:bg-warning-container data-[active]:text-on-warning-container',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    body: 'flex flex-col items-center justify-center p-5',
    clock: [
      'relative h-[220px] w-[220px] touch-none rounded-full bg-surface-container-highest',
      'cursor-pointer',
    ],
    centerDot:
      'pointer-events-none absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary',
    hand: 'pointer-events-none absolute bottom-1/2 left-1/2 w-[2px] origin-bottom bg-primary will-change-transform',
    handThumb:
      'pointer-events-none absolute top-0 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 ring-2 ring-primary',
    dialButton: [
      'absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full',
      'text-sm font-medium tabular-nums text-[var(--time-picker-clock-item-text-color)] transition-[background-color,color] duration-200 ease-[var(--cubic-bezier)]',
      'hover:bg-on-surface/[var(--opacity-hover)] data-[inner]:text-xs',
      'data-[active]:bg-primary data-[active]:text-on-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:bg-[var(--time-picker-clock-item-disable-background)] data-[disabled]:text-[var(--time-picker-clock-item-disable-color)]',
    ],
    actions: 'flex items-center justify-end gap-2 border-t border-outline-variant p-5',
  },
})

export interface TimePickerSlots {
  root: string
  title: string
  hint: string
  timeRow: string
  segments: string
  segmentButton: string
  separator: string
  ampmColumn: string
  ampmButton: string
  body: string
  clock: string
  centerDot: string
  hand: string
  handThumb: string
  dialButton: string
  actions: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for TimePicker.
 */
export function getTimePickerStyles(): TimePickerSlots {
  const slots = timePickerTv()
  return {
    root: slots.root(),
    title: slots.title(),
    hint: slots.hint(),
    timeRow: slots.timeRow(),
    segments: slots.segments(),
    segmentButton: slots.segmentButton(),
    separator: slots.separator(),
    ampmColumn: slots.ampmColumn(),
    ampmButton: slots.ampmButton(),
    body: slots.body(),
    clock: slots.clock(),
    centerDot: slots.centerDot(),
    hand: slots.hand(),
    handThumb: slots.handThumb(),
    dialButton: slots.dialButton(),
    actions: slots.actions(),
  }
}
