import { tv } from '../../utils/tv'

const timePickerTv = tv({
  slots: {
    root: [
      'relative flex w-full min-w-[290px] flex-col overflow-hidden rounded-shape-picker text-sm leading-[inherit] select-none', // vue: --time-picker-border-radius --time-picker-min-width@min-width --time-picker-font-size
    ],
    title: [
      'flex min-h-[105px] flex-col bg-surface-container-high px-5 pt-5 pb-4 text-time-picker-text', // vue: --time-picker-title-height@min-height --time-picker-title-padding --time-picker-title-background@background-color --time-picker-title-color@color
      'transition-[background-color] duration-250',
    ],
    hint: 'mb-5 min-h-[21px] text-sm leading-[inherit] text-on-surface-variant', // vue: --time-picker-title-margin-bottom@margin-bottom --time-picker-title-hint-min-height --time-picker-title-hint-font-size --time-picker-title-hint-color@color
    timeRow: 'flex items-center justify-end', // vue: --time-picker-title-time-container-justify-content@justify-content
    segments: 'flex items-center justify-end text-[40px] leading-[inherit]', // vue: --time-picker-title-time-font-size
    segmentButton: [
      'mx-1.25 cursor-pointer rounded-shape-sm bg-surface-container-highest px-3 py-2 whitespace-nowrap opacity-100', // vue: --time-picker-title-time-border-radius --time-picker-title-time-padding --time-picker-title-time-background@background-color --time-picker-title-time-margin --time-picker-title-inactive-opacity
      'transition-[background-color,color,opacity] duration-300 ease-standard',
      'data-[active]:bg-primary-container', // vue: --time-picker-title-time-active-background@background-color
    ],
    separator: 'flex items-center',
    ampmColumn: [
      'ml-2.5 flex flex-col overflow-hidden rounded-shape-sm', // vue: --time-picker-title-ampm-border-radius --time-picker-title-ampm-margin-left@margin-left
      '[border:thin_solid_var(--color-segmented-buttons-border)]', // vue: --time-picker-title-ampm-border@border
    ],
    ampmButton: [
      'cursor-pointer rounded-none bg-surface-container-highest p-2 whitespace-nowrap opacity-100', // vue: --time-picker-title-ampm-button-padding --time-picker-title-inactive-opacity --time-picker-title-time-background@background-color
      'transition-[background-color,color,opacity] duration-300 ease-standard',
      'first:[border-bottom:thin_solid_var(--color-segmented-buttons-border)]',
      'data-[active]:bg-warning-container', // vue: --time-picker-title-ampm-button-active-background@background-color
    ],
    body: 'flex h-72 items-center justify-center bg-surface-container-high transition-[background-color] duration-250', // vue: --time-picker-body-height --time-picker-body-background@background-color
    clock: [
      'relative h-[220px] w-[220px] touch-none cursor-pointer rounded-full bg-surface-container-highest', // vue: --time-picker-clock-container-background@background-color
    ],
    hand: [
      'pointer-events-none absolute bottom-1/2 left-[calc(50%-1px)] h-[calc(50%-4px)] w-0.5 origin-bottom border-primary bg-primary will-change-transform', // vue: --time-picker-clock-hand-bottom@bottom --time-picker-clock-hand-left@left --time-picker-clock-hand-height --time-picker-clock-hand-width --time-picker-clock-hand-border-color --time-picker-clock-hand-background@background-color
      'before:absolute before:-top-1.25 before:left-1/2 before:h-2.5 before:w-2.5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-primary', // vue: --time-picker-clock-hand-before-height --time-picker-clock-hand-before-width --time-picker-clock-hand-before-border-width@border-width
      'after:absolute after:top-full after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:border-primary after:bg-primary', // vue: --time-picker-clock-hand-after-height --time-picker-clock-hand-after-width
    ],
    dialButton: [
      'absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full', // vue: --time-picker-clock-item-height --time-picker-clock-item-width
      'text-time-picker-text', // vue: --time-picker-clock-item-text-color
      'data-[active]:bg-primary data-[active]:text-on-primary', // vue: --time-picker-clock-item-active-background@background-color --time-picker-clock-item-active-color@color
      'data-[disabled]:pointer-events-none data-[disabled]:bg-time-picker-disable-background data-[disabled]:text-time-picker-disable-color', // vue: --time-picker-clock-item-disable-background@background-color --time-picker-clock-item-disable-color@color
    ],
    actions: 'flex items-center justify-end bg-surface-container-high p-5', // vue: --time-picker-body-background@background-color --time-picker-actions-padding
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
  hand: string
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
    hand: slots.hand(),
    dialButton: slots.dialButton(),
    actions: slots.actions(),
  }
}
