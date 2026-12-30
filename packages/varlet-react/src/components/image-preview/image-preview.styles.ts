import { tv } from 'tailwind-variants'

const imagePreviewTv = tv({
  slots: {
    overlay: 'bg-media-backdrop transition-opacity duration-250 ease-standard',
    root: 'fixed inset-0 flex flex-col items-center justify-center overflow-hidden select-none touch-none',
    viewport: 'relative flex h-full w-full items-center justify-center overflow-hidden',
    track: 'flex h-full w-full will-change-transform',
    slide: 'flex h-full w-full shrink-0 items-center justify-center overflow-hidden p-4',
    image:
      'max-h-full max-w-full object-contain select-none will-change-transform [transform-origin:center_center]',
    indicator:
      'pointer-events-none fixed bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full bg-media-control-bg px-3 py-1 text-xs font-medium text-media-indicator-text backdrop-blur-xs',
    close:
      'fixed right-[14px] top-2 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-media-control-bg text-media-control-text transition-colors duration-150 hover:bg-media-control-hover-bg focus-visible:outline-2 focus-visible:outline-media-control-text',
    navButton:
      'fixed top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-media-control-bg text-media-control-text transition-colors duration-150 hover:bg-media-control-hover-bg disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-media-control-text',
    prevButton: 'left-4',
    nextButton: 'right-4',
  },
})

export interface ImagePreviewSlots {
  overlay: string
  root: string
  viewport: string
  track: string
  slide: string
  image: string
  indicator: string
  close: string
  navButton: string
  prevButton: string
  nextButton: string
}

export function getImagePreviewStyles(): ImagePreviewSlots {
  const slots = imagePreviewTv()
  return {
    overlay: slots.overlay(),
    root: slots.root(),
    viewport: slots.viewport(),
    track: slots.track(),
    slide: slots.slide(),
    image: slots.image(),
    indicator: slots.indicator(),
    close: slots.close(),
    navButton: slots.navButton(),
    prevButton: slots.prevButton(),
    nextButton: slots.nextButton(),
  }
}
