import { tv } from 'tailwind-variants'

const overlayTv = tv({
  slots: {
    root: 'fixed inset-0 flex items-center justify-center bg-black/60 transition-opacity duration-200',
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
