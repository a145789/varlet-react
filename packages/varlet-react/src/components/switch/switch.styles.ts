import { tv } from '../../utils/tv'

export type SwitchVariant = 'classic' | 'md3'
export type SwitchColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type SwitchSize = 'small' | 'normal' | 'large'

const switchTv = tv({
  slots: {
    field: 'inline-flex flex-col items-start gap-1',
    root: [
      'group/switch relative inline-flex shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 align-middle',
      'rounded-full outline-none [-webkit-tap-highlight-color:transparent]',
      'transition-[opacity,filter] duration-200',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]', // vue: --switch-disabled-opacity
      'data-[readonly]:cursor-default',
    ],
    track: [
      'pointer-events-none block rounded-full transition-[background-color,border-color,opacity] duration-250',
    ],
    ripple: [
      'absolute top-1/2 flex shrink-0 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full outline-none',
      'size-10 -left-2.5', // vue: --switch-ripple-size --switch-ripple-left@left
      'transition-[left] duration-300 ease-standard will-change-[left]',
      'before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-current before:opacity-0 before:transition-opacity before:duration-150',
      'hover:before:opacity-[var(--opacity-hover)]',
    ],
    thumb: [
      'pointer-events-none flex shrink-0 items-center justify-center rounded-full outline-none',
      'transition-[background-color,color,border-color,transform] duration-200 ease-standard will-change-transform',
    ],
    loading: 'size-4', // vue: --switch-loading-size
    errorMessage: 'text-xs leading-4 text-danger',
  },
  variants: {
    variant: {
      classic: {
        track: [
          'opacity-[var(--opacity-disabled)] bg-switch-track-background', // vue: --switch-disabled-opacity@opacity --switch-track-background@background-color
          'data-[checked]:border-transparent',
        ],
        thumb: [
          'bg-switch-handle-background', // vue: --switch-handle-background@background-color
        ],
      },
      md3: {
        track: [
          'absolute inset-0 h-full w-full rounded-full border-2 border-switch-variant-track-border-color bg-surface-container-highest', // vue: --switch-variant-track-border-color --switch-variant-track-background@background-color
          'data-[checked]:border-transparent',
        ],
        ripple: [
          '-left-1', // vue: --switch-variant-ripple-left@left
        ],
        thumb: [
          'bg-switch-variant-handle-background text-on-primary [transform:scale(0.6667)]', // vue: --switch-variant-handle-background@background-color --switch-variant-handle-color@color
          'data-[checked]:[transform:scale(1)]',
          'group-active/switch:group-not-data-[disabled]/switch:group-not-data-[readonly]/switch:[transform:scale(1.167)]',
        ],
      },
    },
    color: {
      primary: {
        ripple: 'text-primary', // vue: --switch-ripple-color@color
      },
      info: {
        ripple: 'text-info',
      },
      success: {
        ripple: 'text-success',
      },
      warning: {
        ripple: 'text-warning',
      },
      danger: {
        ripple: 'text-danger',
      },
    },
    size: {
      small: {},
      normal: {},
      large: {},
    },
    loading: {
      true: {
        root: 'cursor-wait',
      },
      false: {},
    },
    error: {
      true: {
        track: [
          'border-transparent bg-danger', // vue: --switch-track-error-background@background-color
          'data-[checked]:bg-danger',
        ],
        ripple: 'text-danger',
      },
      false: {},
    },
  },
  compoundVariants: [
    // Classic sizes
    {
      variant: 'classic',
      size: 'small',
      class: {
        root: 'h-5 w-8',
        track: 'h-[11.5px] w-[30px]',
        ripple: 'size-8 -left-2 data-[checked]:left-2',
        thumb: 'size-4',
      },
    },
    {
      variant: 'classic',
      size: 'normal',
      class: {
        root: 'h-6 w-10', // vue: --switch-height --switch-width
        track: 'h-[14.4px] w-[38px] rounded-[calc(20px*2/3)]', // vue: --switch-track-height --switch-track-width --switch-track-border-radius@border-radius
        ripple: 'data-[checked]:left-2.5', // vue: --switch-ripple-active-left@left
        thumb: 'size-5', // vue: --switch-handle-height --switch-handle-width
      },
    },
    {
      variant: 'classic',
      size: 'large',
      class: {
        root: 'h-7 w-12',
        track: 'h-[17.5px] w-[46px]',
        ripple: 'size-12 -left-3 data-[checked]:left-3',
        thumb: 'size-6',
      },
    },

    // MD3 sizes
    {
      variant: 'md3',
      size: 'small',
      class: {
        root: 'h-6 w-10',
        ripple: 'size-8 data-[checked]:left-3',
        thumb: 'size-4.5',
      },
    },
    {
      variant: 'md3',
      size: 'normal',
      class: {
        root: 'h-8 w-[52px]', // vue: --switch-variant-height --switch-variant-width
        ripple: 'data-[checked]:left-4', // vue: --switch-variant-ripple-active-left@left
        thumb: 'size-6', // vue: --switch-variant-handle-height --switch-variant-handle-width
      },
    },
    {
      variant: 'md3',
      size: 'large',
      class: {
        root: 'h-9 w-[60px]',
        ripple: 'size-[46px] -left-1.25 data-[checked]:left-[19px]',
        thumb: 'size-7 [transform:scale(0.6428)] data-[checked]:[transform:scale(1)]',
      },
    },

    // MD3 loading expands thumb so spinner is clearly visible even when unchecked
    {
      variant: 'md3',
      loading: true,
      class: {
        thumb: '[transform:scale(1)]',
      },
    },

    // Error state thumb contrast per variant
    {
      variant: 'classic',
      error: true,
      class: {
        thumb:
          'border-transparent bg-danger text-on-danger data-[checked]:bg-danger data-[checked]:text-on-danger', // vue: --switch-handle-error-background@background-color
      },
    },
    {
      variant: 'md3',
      error: true,
      class: {
        thumb:
          'border-transparent bg-on-danger text-danger data-[checked]:bg-on-danger data-[checked]:text-danger',
      },
    },

    // Semantic colors when NOT in error state
    {
      variant: 'classic',
      color: 'primary',
      error: false,
      class: {
        track: 'data-[checked]:bg-primary', // vue: --switch-track-active-background@background-color
        thumb: [
          'text-primary', // vue: --switch-handle-color@color
          'data-[checked]:bg-primary data-[checked]:text-on-primary', // vue: --switch-handle-active-background@background-color --switch-handle-active-color@color
        ],
      },
    },
    {
      variant: 'classic',
      color: 'info',
      error: false,
      class: {
        track: 'data-[checked]:bg-info',
        thumb: 'text-info data-[checked]:bg-info data-[checked]:text-on-info',
      },
    },
    {
      variant: 'classic',
      color: 'success',
      error: false,
      class: {
        track: 'data-[checked]:bg-success',
        thumb: 'text-success data-[checked]:bg-success data-[checked]:text-on-success',
      },
    },
    {
      variant: 'classic',
      color: 'warning',
      error: false,
      class: {
        track: 'data-[checked]:bg-warning',
        thumb: 'text-warning data-[checked]:bg-warning data-[checked]:text-on-warning',
      },
    },
    {
      variant: 'classic',
      color: 'danger',
      error: false,
      class: {
        track: 'data-[checked]:bg-danger',
        thumb: 'text-danger data-[checked]:bg-danger data-[checked]:text-on-danger',
      },
    },

    {
      variant: 'md3',
      color: 'primary',
      error: false,
      class: {
        track: 'data-[checked]:bg-primary',
        thumb: 'data-[checked]:bg-on-primary data-[checked]:text-primary', // vue: --switch-variant-handle-active-background@background-color --switch-variant-handle-active-color@color
      },
    },
    {
      variant: 'md3',
      color: 'info',
      error: false,
      class: {
        track: 'data-[checked]:bg-info',
        thumb: 'data-[checked]:bg-on-info data-[checked]:text-info',
      },
    },
    {
      variant: 'md3',
      color: 'success',
      error: false,
      class: {
        track: 'data-[checked]:bg-success',
        thumb: 'data-[checked]:bg-on-success data-[checked]:text-success',
      },
    },
    {
      variant: 'md3',
      color: 'warning',
      error: false,
      class: {
        track: 'data-[checked]:bg-warning',
        thumb: 'data-[checked]:bg-on-warning data-[checked]:text-warning',
      },
    },
    {
      variant: 'md3',
      color: 'danger',
      error: false,
      class: {
        track: 'data-[checked]:bg-danger',
        thumb: 'data-[checked]:bg-on-danger data-[checked]:text-danger',
      },
    },
  ],
  defaultVariants: {
    variant: 'classic',
    color: 'primary',
    size: 'normal',
    loading: false,
    error: false,
  },
})

export interface SwitchStyleOptions {
  variant?: SwitchVariant
  color?: SwitchColor
  size?: SwitchSize
  loading?: boolean
  error?: boolean
}

export interface SwitchSlots {
  field: string
  root: string
  track: string
  ripple: string
  thumb: string
  loading: string
  errorMessage: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Switch.
 */
export function getSwitchStyles(options: SwitchStyleOptions = {}): SwitchSlots {
  const slots = switchTv(options)
  return {
    field: slots.field(),
    root: slots.root(),
    track: slots.track(),
    ripple: slots.ripple(),
    thumb: slots.thumb(),
    loading: slots.loading(),
    errorMessage: slots.errorMessage(),
  }
}
