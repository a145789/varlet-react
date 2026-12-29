import { tv } from 'tailwind-variants'

export type LoadingType = 'circle' | 'wave' | 'dots'
export type LoadingSize = 'mini' | 'small' | 'normal' | 'large'
export type LoadingSemanticColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type LoadingColor = LoadingSemanticColor | (string & {})

export const LOADING_SEMANTIC_COLOR_CLASSES: Record<LoadingSemanticColor, string> = {
  default: 'text-on-surface-variant',
  primary: 'text-primary',
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
}

const loadingTv = tv({
  slots: {
    root: 'inline-flex flex-col items-center justify-center gap-2',
    wrapper: 'relative',
    overlay: [
      'absolute inset-0 z-10 flex flex-col items-center justify-center gap-2',
      'bg-surface/70 backdrop-blur-[1px]',
    ],
    indicator: 'inline-flex items-center justify-center',
    circle: 'animate-spin shrink-0',
    wave: 'inline-flex items-center justify-center',
    waveBar: 'rounded-full bg-current animate-pulse',
    dots: 'inline-flex items-center justify-center',
    dot: 'rounded-full bg-current animate-bounce',
    description: 'text-sm leading-none',
  },
  variants: {
    size: {
      mini: {
        circle: 'h-4 w-4',
        wave: 'h-4 gap-0.5',
        waveBar: 'w-0.5 h-3.5',
        dots: 'gap-1',
        dot: 'h-1 w-1',
        description: 'text-xs',
      },
      small: {
        circle: 'h-5 w-5',
        wave: 'h-5 gap-0.5',
        waveBar: 'w-[3px] h-4',
        dots: 'gap-1',
        dot: 'h-1.5 w-1.5',
        description: 'text-xs',
      },
      normal: {
        circle: 'h-7 w-7',
        wave: 'h-7 gap-1',
        waveBar: 'w-1 h-6',
        dots: 'gap-1.5',
        dot: 'h-2 w-2',
        description: 'text-sm',
      },
      large: {
        circle: 'h-10 w-10',
        wave: 'h-10 gap-1.5',
        waveBar: 'w-1.5 h-8',
        dots: 'gap-2',
        dot: 'h-2.5 w-2.5',
        description: 'text-md',
      },
    },
  },
  defaultVariants: {
    size: 'normal',
  },
})

export interface LoadingSlots {
  root: string
  wrapper: string
  overlay: string
  indicator: string
  circle: string
  wave: string
  waveBar: string
  dots: string
  dot: string
  description: string
}

export function getLoadingStyles(size: LoadingSize = 'normal'): LoadingSlots {
  const slots = loadingTv({ size })
  return {
    root: slots.root(),
    wrapper: slots.wrapper(),
    overlay: slots.overlay(),
    indicator: slots.indicator(),
    circle: slots.circle(),
    wave: slots.wave(),
    waveBar: slots.waveBar(),
    dots: slots.dots(),
    dot: slots.dot(),
    description: slots.description(),
  }
}
