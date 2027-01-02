import { tv } from '../../utils/tv'

export type FieldVariant = 'standard' | 'outlined' | 'filled'
export type FieldSize = 'small' | 'normal'

const fieldDecoratorTv = tv({
  slots: {
    root: ['group/field flex w-full flex-col gap-1.5', 'text-on-surface-ink'],
    wrapper: [
      'relative flex w-full gap-2 transition-[background-color,color] duration-200 ease-standard',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    middle: 'relative flex min-w-0 flex-1',
    affix: [
      'inline-flex shrink-0 items-center justify-center transition-colors duration-200 ease-standard',
      'text-on-surface-ink text-xl leading-[inherit]',
    ],
    label: [
      'pointer-events-none absolute top-0 left-0 z-[var(--z-base)] inline-flex items-center gap-0.5 origin-top-left truncate select-none',
      'max-w-[calc(100%-var(--var-field-prefix-offset,0px)-16px)]',
      'text-base leading-6',
      'text-on-surface-variant',
      'transition-[transform,color,max-width] duration-250 ease-standard will-change-transform',
      'data-[focused]:text-primary',
      'data-[invalid]:text-danger data-[invalid]:data-[focused]:text-danger',
      'data-[disabled]:text-text-disabled',
    ],
    requiredMark: 'text-danger',
    fieldset: [
      'pointer-events-none absolute inset-x-0 bottom-0 m-0 min-w-0 rounded-shape-xs transition-colors duration-200 ease-standard',
      'border border-outline',
      'group-hover/field:border-on-surface',
      'data-[focused]:border-2 data-[focused]:border-primary',
      'data-[invalid]:border-danger data-[invalid]:group-hover/field:border-danger data-[invalid]:data-[focused]:border-danger',
      'data-[disabled]:border-text-disabled data-[disabled]:group-hover/field:border-text-disabled',
    ],
    legend: [
      'invisible block max-w-0 overflow-hidden whitespace-nowrap p-0 transition-[max-width] duration-200 ease-standard',
      'data-[floating]:max-w-full',
    ],
    legendText: 'inline-block px-1',
    line: [
      'pointer-events-none absolute inset-x-0 bottom-0 h-px transition-colors duration-200 ease-standard',
      'bg-outline',
      'group-hover/field:bg-on-surface',
      'data-[invalid]:bg-danger',
      'data-[disabled]:bg-text-disabled data-[disabled]:group-hover/field:bg-text-disabled',
    ],
    focusLine: [
      'pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center [transform:scaleX(0)]',
      'transition-[transform,background-color] duration-300 ease-standard will-change-transform',
      'data-[focused]:[transform:scaleX(1)]',
      'bg-primary',
      'data-[invalid]:bg-danger',
    ],
    footer: [
      'flex min-h-4 items-start justify-between gap-2 text-xs leading-4',
      'transition-[opacity,translate] duration-200 ease-standard',
      'starting:opacity-0 starting:-translate-y-1',
    ],
    message: [
      'text-on-surface-variant data-[invalid]:text-danger',
      'transition-[opacity,color] duration-200 ease-standard starting:opacity-0',
    ],
    count: 'ml-auto shrink-0 tabular-nums text-on-surface-variant',
  },
  variants: {
    variant: {
      standard: {
        wrapper: 'rounded-none bg-transparent px-0',
      },
      outlined: {
        wrapper: 'rounded-shape-xs bg-transparent',
      },
      filled: {
        wrapper: [
          'rounded-t-shape-xs bg-surface-container-high',
          'hover:bg-surface-container-highest data-[disabled]:hover:bg-surface-container-high',
        ],
      },
    },
    size: {
      small: {
        fieldset: 'px-[9px] data-[focused]:px-2',
        legend: 'h-[15px] text-[10.5px] leading-[15px]',
      },
      normal: {
        fieldset: 'px-[11px] data-[focused]:px-2.5',
        legend: 'h-[18px] text-xs leading-[18px]',
      },
    },
    multiline: {
      true: {
        wrapper: 'items-start',
        middle: 'items-start',
      },
      false: {
        wrapper: 'items-center',
        middle: 'items-center',
      },
    },
    hasLabel: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    // Wrapper horizontal padding for outlined & filled (MD3: 16px normal, 12px small)
    {
      variant: ['outlined', 'filled'],
      size: 'normal',
      class: {
        wrapper: 'px-4',
      },
    },
    {
      variant: ['outlined', 'filled'],
      size: 'small',
      class: {
        wrapper: 'px-3',
      },
    },

    // Outlined fieldset top offset only when legend/label is present
    { variant: 'outlined', size: 'small', hasLabel: true, class: { fieldset: '-top-[7.5px]' } },
    { variant: 'outlined', size: 'normal', hasLabel: true, class: { fieldset: '-top-[9px]' } },
    { variant: 'outlined', hasLabel: false, class: { fieldset: 'top-0' } },

    // Standard middle/affix vertical margins
    {
      variant: 'standard',
      size: 'normal',
      hasLabel: true,
      class: {
        middle: 'mt-5.5 mb-1',
        affix: 'mt-5.5 mb-1',
      },
    },
    {
      variant: 'standard',
      size: 'normal',
      hasLabel: false,
      class: {
        middle: 'mt-1 mb-1',
        affix: 'mt-1 mb-1',
      },
    },
    {
      variant: 'standard',
      size: 'small',
      hasLabel: true,
      class: {
        middle: 'mt-4.5 mb-0',
        affix: 'mt-4.5 mb-1',
      },
    },
    {
      variant: 'standard',
      size: 'small',
      hasLabel: false,
      class: {
        middle: 'mt-0.5 mb-0',
        affix: 'mt-0.5 mb-1',
      },
    },

    // Outlined middle/affix vertical margins
    {
      variant: 'outlined',
      size: 'normal',
      class: {
        middle: 'my-4',
        affix: 'my-4',
      },
    },
    {
      variant: 'outlined',
      size: 'small',
      class: {
        middle: 'my-2',
        affix: 'my-2',
      },
    },

    // Filled middle/affix vertical margins
    {
      variant: 'filled',
      size: 'normal',
      class: {
        affix: 'my-4',
      },
    },
    {
      variant: 'filled',
      size: 'small',
      class: {
        affix: 'my-2.5',
      },
    },
    {
      variant: 'filled',
      size: 'normal',
      hasLabel: true,
      class: {
        middle: 'mt-6.5 mb-1.5',
      },
    },
    {
      variant: 'filled',
      size: 'normal',
      hasLabel: false,
      class: {
        middle: 'my-4',
      },
    },
    {
      variant: 'filled',
      size: 'small',
      hasLabel: true,
      class: {
        middle: 'mt-4.5 mb-0.5',
      },
    },
    {
      variant: 'filled',
      size: 'small',
      hasLabel: false,
      class: {
        middle: 'my-2.5',
      },
    },

    // Floating label resting & floating GPU transforms
    {
      variant: 'standard',
      size: 'normal',
      class: {
        label: [
          '[transform:translate3d(var(--var-field-prefix-offset,0px),22px,0)_scale(1)]',
          'data-[floating]:max-w-[133%] data-[floating]:[transform:translate3d(0px,2px,0)_scale(0.75)]',
        ],
      },
    },
    {
      variant: 'standard',
      size: 'small',
      class: {
        label: [
          '[transform:translate3d(var(--var-field-prefix-offset,0px),18px,0)_scale(1)]',
          'data-[floating]:max-w-[133%] data-[floating]:[transform:translate3d(0px,1px,0)_scale(0.75)]',
        ],
      },
    },
    {
      variant: 'outlined',
      size: 'normal',
      class: {
        label: [
          '[transform:translate3d(calc(16px+var(--var-field-prefix-offset,0px)),16px,0)_scale(1)]',
          'data-[floating]:max-w-[calc(133%-32px)] data-[floating]:[transform:translate3d(16px,-9px,0)_scale(0.75)]',
        ],
      },
    },
    {
      variant: 'outlined',
      size: 'small',
      class: {
        label: [
          '[transform:translate3d(calc(12px+var(--var-field-prefix-offset,0px)),8px,0)_scale(1)]',
          'data-[floating]:max-w-[calc(133%-24px)] data-[floating]:[transform:translate3d(12px,-7.5px,0)_scale(0.75)]',
        ],
      },
    },
    {
      variant: 'filled',
      size: 'normal',
      class: {
        label: [
          '[transform:translate3d(calc(16px+var(--var-field-prefix-offset,0px)),0px,0)_scale(1)]',
          'mt-4',
          'data-[floating]:max-w-[calc(133%-32px)]',
          'data-[floating]:[transform:translate3d(calc(16px+var(--var-field-prefix-offset,0px)),0px,0)_scale(0.75)]',
          'data-[floating]:mt-1',
        ],
      },
    },
    {
      variant: 'filled',
      size: 'small',
      class: {
        label: [
          '[transform:translate3d(calc(12px+var(--var-field-prefix-offset,0px)),0px,0)_scale(1)]',
          'mt-2.5',
          'data-[floating]:max-w-[calc(133%-24px)]',
          'data-[floating]:[transform:translate3d(calc(12px+var(--var-field-prefix-offset,0px)),0px,0)_scale(0.75)]',
          'data-[floating]:mt-0.5',
        ],
      },
    },
  ],
  defaultVariants: {
    variant: 'standard',
    size: 'normal',
    multiline: false,
    hasLabel: false,
  },
})

export interface FieldDecoratorSlots {
  root: string
  wrapper: string
  middle: string
  affix: string
  label: string
  requiredMark: string
  fieldset: string
  legend: string
  legendText: string
  line: string
  focusLine: string
  footer: string
  message: string
  count: string
}

export interface GetFieldDecoratorStylesOptions {
  variant?: FieldVariant
  size?: FieldSize
  multiline?: boolean
  hasLabel?: boolean
}

/**
 * Resolves Tailwind v4 MD3 slot class names for FieldDecorator.
 */
export function getFieldDecoratorStyles(
  options: GetFieldDecoratorStylesOptions = {},
): FieldDecoratorSlots {
  const slots = fieldDecoratorTv({
    variant: options.variant ?? 'standard',
    size: options.size ?? 'normal',
    multiline: options.multiline ?? false,
    hasLabel: options.hasLabel ?? false,
  })
  return {
    root: slots.root(),
    wrapper: slots.wrapper(),
    middle: slots.middle(),
    affix: slots.affix(),
    label: slots.label(),
    requiredMark: slots.requiredMark(),
    fieldset: slots.fieldset(),
    legend: slots.legend(),
    legendText: slots.legendText(),
    line: slots.line(),
    focusLine: slots.focusLine(),
    footer: slots.footer(),
    message: slots.message(),
    count: slots.count(),
  }
}
