import { tv } from 'tailwind-variants'

export type RowJustify =
  | 'start'
  | 'end'
  | 'center'
  | 'space-around'
  | 'space-between'
  | 'flex-start'
  | 'flex-end'

export type RowAlign =
  | 'start'
  | 'end'
  | 'center'
  | 'stretch'
  | 'baseline'
  | 'flex-start'
  | 'flex-end'

export type ColJustify = RowJustify
export type ColAlign = RowAlign | 'initial' | 'inherit'
export type ColDirection = 'row' | 'column'

const rowTv = tv({
  base: 'flex w-full',
  variants: {
    wrap: {
      true: 'flex-wrap',
      false: 'flex-nowrap',
    },
    justify: {
      start: 'justify-start',
      'flex-start': 'justify-start',
      end: 'justify-end',
      'flex-end': 'justify-end',
      center: 'justify-center',
      'space-between': 'justify-between',
      'space-around': 'justify-around',
    },
    align: {
      start: 'items-start',
      'flex-start': 'items-start',
      end: 'items-end',
      'flex-end': 'items-end',
      center: 'items-center',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
  },
  defaultVariants: {
    wrap: true,
    justify: 'flex-start',
    align: 'flex-start',
  },
})

const colTv = tv({
  base: 'box-border flex min-w-0 flex-none',
  variants: {
    direction: {
      row: 'flex-row',
      column: 'flex-col',
    },
    justify: {
      start: 'justify-start',
      'flex-start': 'justify-start',
      end: 'justify-end',
      'flex-end': 'justify-end',
      center: 'justify-center',
      'space-between': 'justify-between',
      'space-around': 'justify-around',
    },
    align: {
      start: 'items-start',
      'flex-start': 'items-start',
      end: 'items-end',
      'flex-end': 'items-end',
      center: 'items-center',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
      initial: '[align-items:initial]',
      inherit: '[align-items:inherit]',
    },
  },
  defaultVariants: {
    direction: 'row',
  },
})

export interface RowStyleOptions {
  wrap?: boolean
  justify?: RowJustify
  align?: RowAlign
}

export interface ColStyleOptions {
  direction?: ColDirection
  justify?: ColJustify
  align?: ColAlign
}

/**
 * Returns base Tailwind class names for `<Row />`.
 */
export function getRowClassName(options: RowStyleOptions = {}): string {
  return rowTv(options)
}

/**
 * Returns base Tailwind class names for `<Col />`.
 */
export function getColClassName(options: ColStyleOptions = {}): string {
  return colTv(options)
}

// Static literal maps ensure Tailwind v4 `@source "./"` extracts every class used.
export const COL_SPAN_BASE: Record<number, string> = {
  0: 'hidden',
  1: 'flex basis-[4.166667%] max-w-[4.166667%]',
  2: 'flex basis-[8.333333%] max-w-[8.333333%]',
  3: 'flex basis-[12.5%] max-w-[12.5%]',
  4: 'flex basis-[16.666667%] max-w-[16.666667%]',
  5: 'flex basis-[20.833333%] max-w-[20.833333%]',
  6: 'flex basis-[25%] max-w-[25%]',
  7: 'flex basis-[29.166667%] max-w-[29.166667%]',
  8: 'flex basis-[33.333333%] max-w-[33.333333%]',
  9: 'flex basis-[37.5%] max-w-[37.5%]',
  10: 'flex basis-[41.666667%] max-w-[41.666667%]',
  11: 'flex basis-[45.833333%] max-w-[45.833333%]',
  12: 'flex basis-[50%] max-w-[50%]',
  13: 'flex basis-[54.166667%] max-w-[54.166667%]',
  14: 'flex basis-[58.333333%] max-w-[58.333333%]',
  15: 'flex basis-[62.5%] max-w-[62.5%]',
  16: 'flex basis-[66.666667%] max-w-[66.666667%]',
  17: 'flex basis-[70.833333%] max-w-[70.833333%]',
  18: 'flex basis-[75%] max-w-[75%]',
  19: 'flex basis-[79.166667%] max-w-[79.166667%]',
  20: 'flex basis-[83.333333%] max-w-[83.333333%]',
  21: 'flex basis-[87.5%] max-w-[87.5%]',
  22: 'flex basis-[91.666667%] max-w-[91.666667%]',
  23: 'flex basis-[95.833333%] max-w-[95.833333%]',
  24: 'flex basis-full max-w-full',
}

export const COL_OFFSET_BASE: Record<number, string> = {
  0: 'ml-0',
  1: 'ml-[4.166667%]',
  2: 'ml-[8.333333%]',
  3: 'ml-[12.5%]',
  4: 'ml-[16.666667%]',
  5: 'ml-[20.833333%]',
  6: 'ml-[25%]',
  7: 'ml-[29.166667%]',
  8: 'ml-[33.333333%]',
  9: 'ml-[37.5%]',
  10: 'ml-[41.666667%]',
  11: 'ml-[45.833333%]',
  12: 'ml-[50%]',
  13: 'ml-[54.166667%]',
  14: 'ml-[58.333333%]',
  15: 'ml-[62.5%]',
  16: 'ml-[66.666667%]',
  17: 'ml-[70.833333%]',
  18: 'ml-[75%]',
  19: 'ml-[79.166667%]',
  20: 'ml-[83.333333%]',
  21: 'ml-[87.5%]',
  22: 'ml-[91.666667%]',
  23: 'ml-[95.833333%]',
  24: 'ml-[100%]',
}

export const COL_SPAN_SM: Record<number, string> = {
  0: 'sm:hidden',
  1: 'sm:flex sm:basis-[4.166667%] sm:max-w-[4.166667%]',
  2: 'sm:flex sm:basis-[8.333333%] sm:max-w-[8.333333%]',
  3: 'sm:flex sm:basis-[12.5%] sm:max-w-[12.5%]',
  4: 'sm:flex sm:basis-[16.666667%] sm:max-w-[16.666667%]',
  5: 'sm:flex sm:basis-[20.833333%] sm:max-w-[20.833333%]',
  6: 'sm:flex sm:basis-[25%] sm:max-w-[25%]',
  7: 'sm:flex sm:basis-[29.166667%] sm:max-w-[29.166667%]',
  8: 'sm:flex sm:basis-[33.333333%] sm:max-w-[33.333333%]',
  9: 'sm:flex sm:basis-[37.5%] sm:max-w-[37.5%]',
  10: 'sm:flex sm:basis-[41.666667%] sm:max-w-[41.666667%]',
  11: 'sm:flex sm:basis-[45.833333%] sm:max-w-[45.833333%]',
  12: 'sm:flex sm:basis-[50%] sm:max-w-[50%]',
  13: 'sm:flex sm:basis-[54.166667%] sm:max-w-[54.166667%]',
  14: 'sm:flex sm:basis-[58.333333%] sm:max-w-[58.333333%]',
  15: 'sm:flex sm:basis-[62.5%] sm:max-w-[62.5%]',
  16: 'sm:flex sm:basis-[66.666667%] sm:max-w-[66.666667%]',
  17: 'sm:flex sm:basis-[70.833333%] sm:max-w-[70.833333%]',
  18: 'sm:flex sm:basis-[75%] sm:max-w-[75%]',
  19: 'sm:flex sm:basis-[79.166667%] sm:max-w-[79.166667%]',
  20: 'sm:flex sm:basis-[83.333333%] sm:max-w-[83.333333%]',
  21: 'sm:flex sm:basis-[87.5%] sm:max-w-[87.5%]',
  22: 'sm:flex sm:basis-[91.666667%] sm:max-w-[91.666667%]',
  23: 'sm:flex sm:basis-[95.833333%] sm:max-w-[95.833333%]',
  24: 'sm:flex sm:basis-full sm:max-w-full',
}

export const COL_OFFSET_SM: Record<number, string> = {
  0: 'sm:ml-0',
  1: 'sm:ml-[4.166667%]',
  2: 'sm:ml-[8.333333%]',
  3: 'sm:ml-[12.5%]',
  4: 'sm:ml-[16.666667%]',
  5: 'sm:ml-[20.833333%]',
  6: 'sm:ml-[25%]',
  7: 'sm:ml-[29.166667%]',
  8: 'sm:ml-[33.333333%]',
  9: 'sm:ml-[37.5%]',
  10: 'sm:ml-[41.666667%]',
  11: 'sm:ml-[45.833333%]',
  12: 'sm:ml-[50%]',
  13: 'sm:ml-[54.166667%]',
  14: 'sm:ml-[58.333333%]',
  15: 'sm:ml-[62.5%]',
  16: 'sm:ml-[66.666667%]',
  17: 'sm:ml-[70.833333%]',
  18: 'sm:ml-[75%]',
  19: 'sm:ml-[79.166667%]',
  20: 'sm:ml-[83.333333%]',
  21: 'sm:ml-[87.5%]',
  22: 'sm:ml-[91.666667%]',
  23: 'sm:ml-[95.833333%]',
  24: 'sm:ml-[100%]',
}

export const COL_SPAN_MD: Record<number, string> = {
  0: 'md:hidden',
  1: 'md:flex md:basis-[4.166667%] md:max-w-[4.166667%]',
  2: 'md:flex md:basis-[8.333333%] md:max-w-[8.333333%]',
  3: 'md:flex md:basis-[12.5%] md:max-w-[12.5%]',
  4: 'md:flex md:basis-[16.666667%] md:max-w-[16.666667%]',
  5: 'md:flex md:basis-[20.833333%] md:max-w-[20.833333%]',
  6: 'md:flex md:basis-[25%] md:max-w-[25%]',
  7: 'md:flex md:basis-[29.166667%] md:max-w-[29.166667%]',
  8: 'md:flex md:basis-[33.333333%] md:max-w-[33.333333%]',
  9: 'md:flex md:basis-[37.5%] md:max-w-[37.5%]',
  10: 'md:flex md:basis-[41.666667%] md:max-w-[41.666667%]',
  11: 'md:flex md:basis-[45.833333%] md:max-w-[45.833333%]',
  12: 'md:flex md:basis-[50%] md:max-w-[50%]',
  13: 'md:flex md:basis-[54.166667%] md:max-w-[54.166667%]',
  14: 'md:flex md:basis-[58.333333%] md:max-w-[58.333333%]',
  15: 'md:flex md:basis-[62.5%] md:max-w-[62.5%]',
  16: 'md:flex md:basis-[66.666667%] md:max-w-[66.666667%]',
  17: 'md:flex md:basis-[70.833333%] md:max-w-[70.833333%]',
  18: 'md:flex md:basis-[75%] md:max-w-[75%]',
  19: 'md:flex md:basis-[79.166667%] md:max-w-[79.166667%]',
  20: 'md:flex md:basis-[83.333333%] md:max-w-[83.333333%]',
  21: 'md:flex md:basis-[87.5%] md:max-w-[87.5%]',
  22: 'md:flex md:basis-[91.666667%] md:max-w-[91.666667%]',
  23: 'md:flex md:basis-[95.833333%] md:max-w-[95.833333%]',
  24: 'md:flex md:basis-full md:max-w-full',
}

export const COL_OFFSET_MD: Record<number, string> = {
  0: 'md:ml-0',
  1: 'md:ml-[4.166667%]',
  2: 'md:ml-[8.333333%]',
  3: 'md:ml-[12.5%]',
  4: 'md:ml-[16.666667%]',
  5: 'md:ml-[20.833333%]',
  6: 'md:ml-[25%]',
  7: 'md:ml-[29.166667%]',
  8: 'md:ml-[33.333333%]',
  9: 'md:ml-[37.5%]',
  10: 'md:ml-[41.666667%]',
  11: 'md:ml-[45.833333%]',
  12: 'md:ml-[50%]',
  13: 'md:ml-[54.166667%]',
  14: 'md:ml-[58.333333%]',
  15: 'md:ml-[62.5%]',
  16: 'md:ml-[66.666667%]',
  17: 'md:ml-[70.833333%]',
  18: 'md:ml-[75%]',
  19: 'md:ml-[79.166667%]',
  20: 'md:ml-[83.333333%]',
  21: 'md:ml-[87.5%]',
  22: 'md:ml-[91.666667%]',
  23: 'md:ml-[95.833333%]',
  24: 'md:ml-[100%]',
}

export const COL_SPAN_LG: Record<number, string> = {
  0: 'lg:hidden',
  1: 'lg:flex lg:basis-[4.166667%] lg:max-w-[4.166667%]',
  2: 'lg:flex lg:basis-[8.333333%] lg:max-w-[8.333333%]',
  3: 'lg:flex lg:basis-[12.5%] lg:max-w-[12.5%]',
  4: 'lg:flex lg:basis-[16.666667%] lg:max-w-[16.666667%]',
  5: 'lg:flex lg:basis-[20.833333%] lg:max-w-[20.833333%]',
  6: 'lg:flex lg:basis-[25%] lg:max-w-[25%]',
  7: 'lg:flex lg:basis-[29.166667%] lg:max-w-[29.166667%]',
  8: 'lg:flex lg:basis-[33.333333%] lg:max-w-[33.333333%]',
  9: 'lg:flex lg:basis-[37.5%] lg:max-w-[37.5%]',
  10: 'lg:flex lg:basis-[41.666667%] lg:max-w-[41.666667%]',
  11: 'lg:flex lg:basis-[45.833333%] lg:max-w-[45.833333%]',
  12: 'lg:flex lg:basis-[50%] lg:max-w-[50%]',
  13: 'lg:flex lg:basis-[54.166667%] lg:max-w-[54.166667%]',
  14: 'lg:flex lg:basis-[58.333333%] lg:max-w-[58.333333%]',
  15: 'lg:flex lg:basis-[62.5%] lg:max-w-[62.5%]',
  16: 'lg:flex lg:basis-[66.666667%] lg:max-w-[66.666667%]',
  17: 'lg:flex lg:basis-[70.833333%] lg:max-w-[70.833333%]',
  18: 'lg:flex lg:basis-[75%] lg:max-w-[75%]',
  19: 'lg:flex lg:basis-[79.166667%] lg:max-w-[79.166667%]',
  20: 'lg:flex lg:basis-[83.333333%] lg:max-w-[83.333333%]',
  21: 'lg:flex lg:basis-[87.5%] lg:max-w-[87.5%]',
  22: 'lg:flex lg:basis-[91.666667%] lg:max-w-[91.666667%]',
  23: 'lg:flex lg:basis-[95.833333%] lg:max-w-[95.833333%]',
  24: 'lg:flex lg:basis-full lg:max-w-full',
}

export const COL_OFFSET_LG: Record<number, string> = {
  0: 'lg:ml-0',
  1: 'lg:ml-[4.166667%]',
  2: 'lg:ml-[8.333333%]',
  3: 'lg:ml-[12.5%]',
  4: 'lg:ml-[16.666667%]',
  5: 'lg:ml-[20.833333%]',
  6: 'lg:ml-[25%]',
  7: 'lg:ml-[29.166667%]',
  8: 'lg:ml-[33.333333%]',
  9: 'lg:ml-[37.5%]',
  10: 'lg:ml-[41.666667%]',
  11: 'lg:ml-[45.833333%]',
  12: 'lg:ml-[50%]',
  13: 'lg:ml-[54.166667%]',
  14: 'lg:ml-[58.333333%]',
  15: 'lg:ml-[62.5%]',
  16: 'lg:ml-[66.666667%]',
  17: 'lg:ml-[70.833333%]',
  18: 'lg:ml-[75%]',
  19: 'lg:ml-[79.166667%]',
  20: 'lg:ml-[83.333333%]',
  21: 'lg:ml-[87.5%]',
  22: 'lg:ml-[91.666667%]',
  23: 'lg:ml-[95.833333%]',
  24: 'lg:ml-[100%]',
}

export const COL_SPAN_XL: Record<number, string> = {
  0: 'xl:hidden',
  1: 'xl:flex xl:basis-[4.166667%] xl:max-w-[4.166667%]',
  2: 'xl:flex xl:basis-[8.333333%] xl:max-w-[8.333333%]',
  3: 'xl:flex xl:basis-[12.5%] xl:max-w-[12.5%]',
  4: 'xl:flex xl:basis-[16.666667%] xl:max-w-[16.666667%]',
  5: 'xl:flex xl:basis-[20.833333%] xl:max-w-[20.833333%]',
  6: 'xl:flex xl:basis-[25%] xl:max-w-[25%]',
  7: 'xl:flex xl:basis-[29.166667%] xl:max-w-[29.166667%]',
  8: 'xl:flex xl:basis-[33.333333%] xl:max-w-[33.333333%]',
  9: 'xl:flex xl:basis-[37.5%] xl:max-w-[37.5%]',
  10: 'xl:flex xl:basis-[41.666667%] xl:max-w-[41.666667%]',
  11: 'xl:flex xl:basis-[45.833333%] xl:max-w-[45.833333%]',
  12: 'xl:flex xl:basis-[50%] xl:max-w-[50%]',
  13: 'xl:flex xl:basis-[54.166667%] xl:max-w-[54.166667%]',
  14: 'xl:flex xl:basis-[58.333333%] xl:max-w-[58.333333%]',
  15: 'xl:flex xl:basis-[62.5%] xl:max-w-[62.5%]',
  16: 'xl:flex xl:basis-[66.666667%] xl:max-w-[66.666667%]',
  17: 'xl:flex xl:basis-[70.833333%] xl:max-w-[70.833333%]',
  18: 'xl:flex xl:basis-[75%] xl:max-w-[75%]',
  19: 'xl:flex xl:basis-[79.166667%] xl:max-w-[79.166667%]',
  20: 'xl:flex xl:basis-[83.333333%] xl:max-w-[83.333333%]',
  21: 'xl:flex xl:basis-[87.5%] xl:max-w-[87.5%]',
  22: 'xl:flex xl:basis-[91.666667%] xl:max-w-[91.666667%]',
  23: 'xl:flex xl:basis-[95.833333%] xl:max-w-[95.833333%]',
  24: 'xl:flex xl:basis-full xl:max-w-full',
}

export const COL_OFFSET_XL: Record<number, string> = {
  0: 'xl:ml-0',
  1: 'xl:ml-[4.166667%]',
  2: 'xl:ml-[8.333333%]',
  3: 'xl:ml-[12.5%]',
  4: 'xl:ml-[16.666667%]',
  5: 'xl:ml-[20.833333%]',
  6: 'xl:ml-[25%]',
  7: 'xl:ml-[29.166667%]',
  8: 'xl:ml-[33.333333%]',
  9: 'xl:ml-[37.5%]',
  10: 'xl:ml-[41.666667%]',
  11: 'xl:ml-[45.833333%]',
  12: 'xl:ml-[50%]',
  13: 'xl:ml-[54.166667%]',
  14: 'xl:ml-[58.333333%]',
  15: 'xl:ml-[62.5%]',
  16: 'xl:ml-[66.666667%]',
  17: 'xl:ml-[70.833333%]',
  18: 'xl:ml-[75%]',
  19: 'xl:ml-[79.166667%]',
  20: 'xl:ml-[83.333333%]',
  21: 'xl:ml-[87.5%]',
  22: 'xl:ml-[91.666667%]',
  23: 'xl:ml-[95.833333%]',
  24: 'xl:ml-[100%]',
}
