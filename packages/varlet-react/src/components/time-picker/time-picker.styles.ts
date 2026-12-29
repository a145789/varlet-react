import { tv } from 'tailwind-variants'

const timePickerTv = tv({
  slots: {
    root: 'flex w-full max-w-[300px] flex-col overflow-hidden rounded-[20px] bg-surface-container-high text-on-surface select-none',
    title: 'flex flex-col gap-2 bg-primary px-5 py-4 text-on-primary',
    hint: 'text-xs font-medium tracking-wider uppercase opacity-80',
    timeRow: 'flex items-center justify-between gap-3',
    segments: 'flex items-baseline gap-1 text-3xl font-medium tabular-nums leading-9',
    segmentButton: [
      'cursor-pointer rounded-md px-1.5 py-0.5 transition-colors',
      'opacity-70 hover:opacity-100 data-[active]:bg-on-primary/15 data-[active]:opacity-100',
      'focus-visible:outline-2 focus-visible:outline-on-primary',
    ],
    separator: 'opacity-70',
    ampmColumn: 'flex flex-col gap-1',
    ampmButton: [
      'cursor-pointer rounded-md px-2 py-0.5 text-xs font-semibold tracking-wide transition-colors',
      'opacity-65 hover:opacity-100 data-[active]:bg-on-primary/20 data-[active]:opacity-100',
      'focus-visible:outline-2 focus-visible:outline-on-primary',
    ],
    body: 'flex flex-col items-center justify-center p-5',
    clock: [
      'relative h-[220px] w-[220px] touch-none rounded-full bg-surface-container-highest',
      'cursor-pointer',
    ],
    centerDot:
      'pointer-events-none absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary',
    hand: 'pointer-events-none absolute bottom-1/2 left-1/2 w-[2px] origin-bottom bg-primary',
    handThumb:
      'pointer-events-none absolute top-0 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 ring-2 ring-primary',
    dialButton: [
      'absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full',
      'text-sm font-medium tabular-nums text-on-surface transition-colors',
      'hover:bg-on-surface/8 data-[inner]:text-xs data-[inner]:text-on-surface-variant',
      'data-[active]:bg-primary data-[active]:text-on-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    actions: 'flex items-center justify-end gap-2 border-t border-outline/30 px-3 py-2',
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
