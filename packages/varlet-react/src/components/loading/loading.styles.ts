import { tv } from '../../utils/tv'

export type LoadingType = 'circle' | 'wave' | 'dots' | 'cube' | 'rect' | 'disappear'
export type LoadingSize = 'mini' | 'small' | 'normal' | 'large'
export type LoadingSemanticColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type LoadingColor = LoadingSemanticColor | (string & {})

export const LOADING_SEMANTIC_COLOR_CLASSES: Record<LoadingSemanticColor, string> = {
  default: 'text-on-surface-variant',
  primary: 'text-primary', // vue: --loading-color@color --loading-desc-color@color
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
}

const loadingTv = tv({
  slots: {
    root: 'inline-flex w-fit flex-col items-center justify-center',
    wrapper: 'relative',
    content: 'relative transition-opacity duration-300 opacity-100',
    contentActive: 'opacity-[0.38]', // vue: --loading-opacity
    mask: 'absolute inset-0',
    overlay: 'absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none',
    indicator: 'inline-flex items-center justify-center',
    circle: 'animate-var-loading-circle motion-reduce:animate-none inline-block shrink-0',
    circleSvg: 'block h-full w-full',
    circlePath: 'animate-var-loading-circular motion-reduce:animate-none',
    wave: 'inline-flex items-center justify-center shrink-0',
    waveBar:
      'animate-var-loading-wave motion-reduce:animate-none inline-block h-full bg-current first:ml-0',
    dots: 'inline-flex items-center justify-around flex-nowrap shrink-0',
    dot: 'animate-var-loading-disappear motion-reduce:animate-none rounded-full bg-current',
    cube: 'inline-flex items-center justify-center shrink-0',
    cubeItem: 'var-loading-cube-item inline-block bg-current first:ml-0',
    rect: 'inline-flex items-center justify-center flex-nowrap shrink-0',
    rectItem: 'animate-var-loading-rect motion-reduce:animate-none bg-current',
    description: 'mt-2 leading-[inherit]', // vue: --loading-desc-margin
  },
  variants: {
    size: {
      mini: {
        circle: 'h-4.5 w-4.5',
        wave: 'h-3 w-5.5',
        waveBar: 'w-0.5 ml-0.5',
        dots: 'h-3 w-5.5',
        dot: 'h-1.5 w-1.5',
        cube: 'h-3 w-5.5',
        cubeItem: 'h-1 w-1 ml-0.5',
        rect: 'h-3 w-5.5',
        rectItem: 'h-[70%] w-[3.2px]',
        description: 'text-2xs leading-[inherit]',
      },
      small: {
        circle: 'h-6 w-6',
        wave: 'h-3.5 w-9',
        waveBar: 'w-0.75 ml-0.75',
        dots: 'h-3.5 w-9',
        dot: 'h-2.25 w-2.25',
        cube: 'h-3.5 w-9',
        cubeItem: 'h-1.5 w-1.5 ml-0.75',
        rect: 'h-3.5 w-9',
        rectItem: 'h-[80%] w-[4.8px]',
        description: 'text-xs leading-[inherit]',
      },
      normal: {
        circle: 'h-7.5 w-7.5',
        wave: 'h-4 w-12.5',
        waveBar: 'w-1 ml-1',
        dots: 'h-4 w-12.5',
        dot: 'h-3 w-3',
        cube: 'h-4 w-12.5',
        cubeItem: 'h-2 w-2 ml-1',
        rect: 'h-4 w-12.5',
        rectItem: 'h-[90%] w-[6.4px]',
        description: 'text-sm leading-[inherit]',
      },
      large: {
        circle: 'h-9 w-9',
        wave: 'h-4.5 w-16',
        waveBar: 'w-1.25 ml-1.25',
        dots: 'h-4.5 w-16',
        dot: 'h-3.75 w-3.75',
        cube: 'h-4.5 w-16',
        cubeItem: 'h-2.5 w-2.5 ml-1.25',
        rect: 'h-4.5 w-16',
        rectItem: 'h-full w-2',
        description: 'text-base leading-[inherit]',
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
  content: string
  contentActive: string
  mask: string
  overlay: string
  indicator: string
  circle: string
  circleSvg: string
  circlePath: string
  wave: string
  waveBar: string
  dots: string
  dot: string
  cube: string
  cubeItem: string
  rect: string
  rectItem: string
  description: string
}

export function getLoadingStyles(size: LoadingSize = 'normal'): LoadingSlots {
  const slots = loadingTv({ size })
  return {
    root: slots.root(),
    wrapper: slots.wrapper(),
    content: slots.content(),
    contentActive: slots.contentActive(),
    mask: slots.mask(),
    overlay: slots.overlay(),
    indicator: slots.indicator(),
    circle: slots.circle(),
    circleSvg: slots.circleSvg(),
    circlePath: slots.circlePath(),
    wave: slots.wave(),
    waveBar: slots.waveBar(),
    dots: slots.dots(),
    dot: slots.dot(),
    cube: slots.cube(),
    cubeItem: slots.cubeItem(),
    rect: slots.rect(),
    rectItem: slots.rectItem(),
    description: slots.description(),
  }
}
