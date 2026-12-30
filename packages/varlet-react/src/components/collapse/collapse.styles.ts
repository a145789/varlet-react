import { tv } from 'tailwind-variants'

const collapseTv = tv({
  slots: {
    root: 'w-full overflow-hidden rounded-none bg-surface-container-low text-[var(--collapse-text-color)] transition-[background-color] duration-[250ms]',
    item: 'group transition-[margin-top,background-color] duration-[250ms]',
    header: 'm-0',
    trigger: [
      'relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden',
      'px-3 py-2.5 text-left text-base font-normal text-[var(--collapse-text-color)]',
      'transition-[color,background-color] duration-[250ms] ease-[var(--cubic-bezier)] select-none outline-none',
      'hover:bg-on-surface/[0.06]',
      'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    triggerContent: 'flex min-w-0 flex-1 items-center gap-2',
    triggerIcon: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    arrow: [
      'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
      'transition-[rotate,transform] duration-[250ms] ease-[var(--cubic-bezier)]',
      'group-data-[open]/trigger:-rotate-180 data-[panel-open]:-rotate-180',
    ],
    panel: [
      'h-[var(--accordion-panel-height)] overflow-hidden text-sm text-[var(--collapse-text-color)]',
      'opacity-100 transition-[height,opacity] duration-[250ms] ease-[var(--cubic-bezier)]',
      'data-[starting-style]:h-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:h-0 data-[ending-style]:opacity-0',
    ],
    panelInner: 'px-3 pb-2.5 pt-0 break-words',
  },
  variants: {
    divider: {
      true: {
        root: 'divide-y divide-outline-variant',
      },
      false: {},
    },
    offset: {
      true: {
        item: '[&[data-open]:not(:first-child)]:mt-4 [[data-open]+&]:mt-4 [&[data-open]:not(:first-child)]:border-t-0 [[data-open]+&]:border-t-0',
      },
      false: {},
    },
  },
  defaultVariants: {
    divider: true,
    offset: true,
  },
})

export interface CollapseStyleOptions {
  divider?: boolean
  offset?: boolean
}

export interface CollapseSlots {
  root: string
  item: string
  header: string
  trigger: string
  triggerContent: string
  triggerIcon: string
  arrow: string
  panel: string
  panelInner: string
}

export function getCollapseStyles(options: CollapseStyleOptions = {}): CollapseSlots {
  const slots = collapseTv(options)
  return {
    root: slots.root(),
    item: slots.item(),
    header: slots.header(),
    trigger: slots.trigger(),
    triggerContent: slots.triggerContent(),
    triggerIcon: slots.triggerIcon(),
    arrow: slots.arrow(),
    panel: slots.panel(),
    panelInner: slots.panelInner(),
  }
}
