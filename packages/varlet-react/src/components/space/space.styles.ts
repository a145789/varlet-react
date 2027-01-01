import { tv } from '../../utils/tv'

export type SpaceDirection = 'row' | 'column'
export type SpacePresetSize = 'mini' | 'small' | 'normal' | 'large'
export type SpaceSize =
  | SpacePresetSize
  | number
  | string
  | readonly [number | string, number | string]
export type SpaceAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline'
export type SpaceJustify =
  | 'start'
  | 'center'
  | 'end'
  | 'space-around'
  | 'space-between'
  | 'space-evenly'

const PRESET_SIZES: ReadonlySet<string> = new Set<SpacePresetSize>([
  'mini',
  'small',
  'normal',
  'large',
])

export function isSpacePresetSize(size: SpaceSize): size is SpacePresetSize {
  return typeof size === 'string' && PRESET_SIZES.has(size)
}

const spaceTv = tv({
  base: 'box-border',
  variants: {
    inline: {
      true: 'inline-flex',
      false: 'flex',
    },
    direction: {
      row: 'flex-row',
      column: 'flex-col',
    },
    wrap: {
      true: 'flex-wrap',
      false: 'flex-nowrap',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      'space-around': 'justify-around',
      'space-between': 'justify-between',
      'space-evenly': 'justify-evenly',
    },
    presetSize: {
      mini: 'gap-1', // vue: --space-size-mini-x@gap --space-size-mini-y@gap
      small: 'gap-1.5', // vue: --space-size-small-x@gap --space-size-small-y@gap
      normal: 'gap-x-3 gap-y-2', // vue: --space-size-normal-x@column-gap --space-size-normal-y@row-gap
      large: 'gap-x-5 gap-y-3', // vue: --space-size-large-x@column-gap --space-size-large-y@row-gap
    },
  },
  defaultVariants: {
    inline: false,
    direction: 'row',
    wrap: true,
  },
})

export interface SpaceStyleOptions {
  direction?: SpaceDirection
  align?: SpaceAlign
  justify?: SpaceJustify
  wrap?: boolean
  inline?: boolean
  presetSize?: SpacePresetSize
}

export function getSpaceClasses(options: SpaceStyleOptions = {}): string {
  return spaceTv(options)
}
