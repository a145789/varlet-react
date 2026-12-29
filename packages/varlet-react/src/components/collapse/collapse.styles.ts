import { tv } from 'tailwind-variants'

const collapseTv = tv({
  slots: {
    root: 'w-full overflow-hidden rounded-xl bg-surface-container-low text-on-surface',
    item: 'group transition-colors duration-200',
    header: 'm-0',
    trigger: [
      'relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden',
      'px-4 py-3 text-left text-md font-medium text-on-surface',
      'transition-colors duration-200 select-none outline-none',
      'hover:bg-on-surface/5',
      'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled',
    ],
    triggerContent: 'flex min-w-0 flex-1 items-center gap-2',
    triggerIcon: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    arrow: [
      'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
      'transition-transform duration-200 ease-out',
      'group-data-[open]/trigger:rotate-180 data-[panel-open]:rotate-180',
    ],
    panel: [
      'h-[var(--accordion-panel-height)] overflow-hidden text-sm text-on-surface-variant',
      'opacity-100 transition-[height,opacity] duration-200 ease-out',
      'data-[starting-style]:h-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:h-0 data-[ending-style]:opacity-0',
    ],
    panelInner: 'px-4 pb-3 pt-1',
  },
  variants: {
    divider: {
      true: {
        root: 'divide-y divide-outline/40',
      },
      false: {},
    },
  },
  defaultVariants: {
    divider: true,
  },
})

export interface CollapseStyleOptions {
  divider?: boolean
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
