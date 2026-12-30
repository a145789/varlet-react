import { tv } from 'tailwind-variants'

const collapseTransitionTv = tv({
  slots: {
    root: 'w-full',
    panel: [
      'h-[var(--collapsible-panel-height)] overflow-hidden opacity-100',
      'transition-[height,opacity] duration-[250ms] ease-[var(--cubic-bezier)]',
      'data-[starting-style]:h-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:h-0 data-[ending-style]:opacity-0',
    ],
  },
})

export interface CollapseTransitionSlots {
  root: string
  panel: string
}

/**
 * Returns Tailwind class names for `<CollapseTransition />`.
 */
export function getCollapseTransitionStyles(): CollapseTransitionSlots {
  const slots = collapseTransitionTv()
  return {
    root: slots.root(),
    panel: slots.panel(),
  }
}
