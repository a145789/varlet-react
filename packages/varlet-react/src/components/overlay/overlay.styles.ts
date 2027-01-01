import { tv } from '../../utils/tv'

const overlayTv = tv({
  slots: {
    root: [
      'fixed inset-0 flex items-center justify-center bg-scrim', // vue: --overlay-background-color
      'will-change-[opacity] transition-opacity duration-250 ease-standard',
      'starting:opacity-0',
      'data-[ending-style]:opacity-0 data-[ending-style]:pointer-events-none',
    ],
    content: 'relative',
  },
})

export interface OverlaySlots {
  root: string
  content: string
}

export function getOverlayStyles(): OverlaySlots {
  const slots = overlayTv()
  return {
    root: slots.root(),
    content: slots.content(),
  }
}
