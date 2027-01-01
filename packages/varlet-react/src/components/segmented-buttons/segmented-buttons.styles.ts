import { tv } from '../../utils/tv'

export type SegmentedButtonsColor =
  | 'default'
  | 'primary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
export type SegmentedButtonsSize = 'small' | 'normal' | 'large'
export type SegmentedButtonsDirection = 'horizontal' | 'vertical'

const segmentedGroupTv = tv({
  base: 'inline-flex w-fit max-w-full overflow-hidden',
  variants: {
    direction: {
      horizontal: 'flex-row items-stretch',
      vertical: 'flex-col items-stretch',
    },
  },
  defaultVariants: {
    direction: 'horizontal',
  },
})

const segmentedButtonTv = tv({
  slots: {
    button: [
      'group relative inline-flex cursor-pointer select-none items-center justify-center gap-1.5 overflow-hidden bg-transparent outline-none',
      'border border-segmented-buttons-border', // vue: --segmented-buttons-border-width@border-width --segmented-buttons-border-color
      'text-on-surface-variant', // vue: --segmented-button-text-color
      'transition-[background-color,color,border-color] duration-200 ease-standard',
      'var-state-layer',
      'data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled', // vue: --segmented-button-disabled-color@color
      'data-[disabled]:data-[pressed]:bg-info-container', // vue: --segmented-button-disabled-background@background-color
    ],
    checkIcon: [
      'inline-flex h-4 w-0 shrink-0 overflow-hidden opacity-0 scale-0 -mr-1.5',
      'transition-[width,opacity,scale,margin] duration-200 ease-standard',
      'group-data-[pressed]:w-4 group-data-[pressed]:opacity-100 group-data-[pressed]:scale-100 group-data-[pressed]:mr-0',
    ],
    icon: 'inline-flex h-4 w-4 shrink-0 items-center justify-center',
    label: 'truncate',
  },
  variants: {
    direction: {
      horizontal: {
        button: 'first:rounded-full last:rounded-full [&:not(:first-child)]:-ml-px', // vue: --segmented-buttons-border-radius
      },
      vertical: {
        button: 'first:rounded-t-full last:rounded-b-full [&:not(:first-child)]:-mt-px',
      },
    },
    size: {
      small: {
        button: 'h-7 px-3 text-xs leading-[inherit]', // vue: --segmented-button-small-height --segmented-button-small-padding --segmented-button-small-font-size
      },
      normal: {
        button: 'h-9 px-4 text-sm leading-[inherit]', // vue: --segmented-button-normal-height --segmented-button-normal-padding --segmented-button-normal-font-size
      },
      large: {
        button: 'h-11 px-5.5 text-base leading-[inherit]', // vue: --segmented-button-large-height --segmented-button-large-padding --segmented-button-large-font-size
      },
    },
    color: {
      default: {
        button: 'data-[pressed]:bg-surface-container-highest data-[pressed]:text-on-surface',
      },
      primary: {
        button: 'data-[pressed]:bg-primary-container data-[pressed]:text-on-primary-container',
      },
      info: {
        button: 'data-[pressed]:bg-info-container data-[pressed]:text-on-info-container', // vue: --segmented-button-checked-background@background-color --segmented-button-checked-text-color
      },
      success: {
        button: 'data-[pressed]:bg-success-container data-[pressed]:text-on-success-container',
      },
      warning: {
        button: 'data-[pressed]:bg-warning-container data-[pressed]:text-on-warning-container',
      },
      danger: {
        button: 'data-[pressed]:bg-danger-container data-[pressed]:text-on-danger-container',
      },
    },
  },
  defaultVariants: {
    direction: 'horizontal',
    size: 'normal',
    color: 'primary',
  },
})

export interface SegmentedButtonSlots {
  button: string
  checkIcon: string
  icon: string
  label: string
}

export interface GetSegmentedButtonStylesOptions {
  direction?: SegmentedButtonsDirection
  size?: SegmentedButtonsSize
  color?: SegmentedButtonsColor
}

/**
 * Resolves Tailwind v4 MD3 class names for the SegmentedButtons group container.
 */
export function getSegmentedButtonsGroupClass(
  direction: SegmentedButtonsDirection = 'horizontal',
): string {
  return segmentedGroupTv({ direction })
}

/**
 * Resolves Tailwind v4 MD3 slot class names for SegmentedButton.
 */
export function getSegmentedButtonStyles(
  options: GetSegmentedButtonStylesOptions = {},
): SegmentedButtonSlots {
  const slots = segmentedButtonTv({
    direction: options.direction ?? 'horizontal',
    size: options.size ?? 'normal',
    color: options.color ?? 'primary',
  })
  return {
    button: slots.button(),
    checkIcon: slots.checkIcon(),
    icon: slots.icon(),
    label: slots.label(),
  }
}
