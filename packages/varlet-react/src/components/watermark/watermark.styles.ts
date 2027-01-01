import { tv } from '../../utils/tv'

const watermarkTv = tv({
  slots: {
    root: 'relative w-full',
    layer: 'pointer-events-none inset-0 select-none bg-repeat text-watermark-content', // vue: --watermark-content-color@color
  },
  variants: {
    fullscreen: {
      true: {
        layer: 'fixed',
      },
      false: {
        layer: 'absolute',
      },
    },
  },
  defaultVariants: {
    fullscreen: false,
  },
})

export interface WatermarkStyleOptions {
  fullscreen?: boolean
}

export interface WatermarkSlots {
  root: string
  layer: string
}

/**
 * Returns Tailwind class names for `<Watermark />`.
 */
export function getWatermarkStyles(options: WatermarkStyleOptions = {}): WatermarkSlots {
  const slots = watermarkTv(options)
  return {
    root: slots.root(),
    layer: slots.layer(),
  }
}
