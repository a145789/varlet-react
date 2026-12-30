import { tv } from 'tailwind-variants'

export type DividerOrientation = 'horizontal' | 'vertical'

const dividerTv = tv({
  slots: {
    root: 'relative shrink-0 text-sm text-[var(--divider-text-color)] transition-[border-color,color] duration-[250ms]',
    line: 'border-outline-variant transition-[border-color] duration-[250ms]',
    description: 'inline-block shrink-0 px-2 leading-none whitespace-nowrap',
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'w-full my-2',
      },
      vertical: {
        root: 'inline-block w-0 h-auto min-h-[1em] self-stretch mx-2 border-0 border-l border-outline-variant align-middle',
      },
    },
    withDescription: {
      true: {},
      false: {},
    },
    dashed: {
      true: {},
      false: {},
    },
    hairline: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      withDescription: false,
      class: {
        root: 'h-0 border-0 border-t border-outline-variant',
      },
    },
    {
      orientation: 'horizontal',
      withDescription: true,
      class: {
        root: 'flex items-center justify-center border-0 bg-transparent',
        line: 'flex-1 h-0 border-0 border-t border-outline-variant',
      },
    },
    {
      orientation: 'horizontal',
      withDescription: false,
      dashed: true,
      class: {
        root: 'border-dashed',
      },
    },
    {
      orientation: 'horizontal',
      withDescription: true,
      dashed: true,
      class: {
        line: 'border-dashed',
      },
    },
    {
      orientation: 'vertical',
      dashed: true,
      class: {
        root: 'border-dashed',
      },
    },
    {
      orientation: 'horizontal',
      withDescription: false,
      hairline: true,
      class: {
        root: 'scale-y-50',
      },
    },
    {
      orientation: 'horizontal',
      withDescription: true,
      hairline: true,
      class: {
        line: 'scale-y-50',
      },
    },
    {
      orientation: 'vertical',
      hairline: true,
      class: {
        root: 'scale-x-50',
      },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    withDescription: false,
    dashed: false,
    hairline: false,
  },
})

export interface DividerStyleOptions {
  orientation?: DividerOrientation
  withDescription?: boolean
  dashed?: boolean
  hairline?: boolean
}

export interface DividerStyleClasses {
  root: string
  line: string
  description: string
}

export function getDividerClasses(options: DividerStyleOptions = {}): DividerStyleClasses {
  const slots = dividerTv(options)
  return {
    root: slots.root(),
    line: slots.line(),
    description: slots.description(),
  }
}
