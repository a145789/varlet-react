import { tv } from 'tailwind-variants'

export type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

const imageTv = tv({
  slots: {
    root: 'relative overflow-hidden',
    img: 'block h-full w-full',
    slotOverlay: 'absolute inset-0 flex items-center justify-center',
  },
  variants: {
    block: {
      true: { root: 'block' },
      false: { root: 'inline-block align-top' },
    },
    fit: {
      fill: { img: 'object-fill' },
      contain: { img: 'object-contain' },
      cover: { img: 'object-cover' },
      none: { img: 'object-none' },
      'scale-down': { img: 'object-scale-down' },
    },
    loadingHidden: {
      true: { img: 'opacity-0' },
      false: { img: 'opacity-100' },
    },
  },
  defaultVariants: {
    block: true,
    fit: 'fill',
    loadingHidden: false,
  },
})

export interface ImageSlots {
  root: string
  img: string
  slotOverlay: string
}

export interface ImageStyleOptions {
  block?: boolean
  fit?: ImageFit
  loadingHidden?: boolean
}

export function getImageStyles(options: ImageStyleOptions = {}): ImageSlots {
  const slots = imageTv(options)
  return {
    root: slots.root(),
    img: slots.img(),
    slotOverlay: slots.slotOverlay(),
  }
}
