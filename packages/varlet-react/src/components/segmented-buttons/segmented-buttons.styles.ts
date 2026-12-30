import { tv } from 'tailwind-variants'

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
      'group relative inline-flex cursor-pointer select-none items-center justify-center gap-1.5 overflow-hidden border border-[var(--segmented-buttons-border-color)] bg-transparent font-medium text-on-surface outline-none',
      'transition-[background-color,color,border-color] duration-200 ease-[var(--cubic-bezier)]',
      'hover:bg-on-surface/[var(--opacity-hover)]',
      'focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    checkIcon: [
      'inline-flex h-4 w-0 shrink-0 overflow-hidden opacity-0 scale-0 -mr-1.5',
      'transition-[width,opacity,scale,margin] duration-200 ease-[var(--cubic-bezier)]',
      'group-data-[pressed]:w-4 group-data-[pressed]:opacity-100 group-data-[pressed]:scale-100 group-data-[pressed]:mr-0',
    ],
    icon: 'inline-flex h-4 w-4 shrink-0 items-center justify-center',
    label: 'truncate',
  },
  variants: {
    direction: {
      horizontal: {
        button: 'first:rounded-l-full last:rounded-r-full [&:not(:first-child)]:-ml-px',
      },
      vertical: {
        button: 'first:rounded-t-2xl last:rounded-b-2xl [&:not(:first-child)]:-mt-px',
      },
    },
    size: {
      small: {
        button: 'min-h-8 px-3 py-1 text-xs leading-4',
      },
      normal: {
        button: 'min-h-10 px-4 py-2 text-sm leading-5',
      },
      large: {
        button: 'min-h-12 px-5 py-2.5 text-base leading-6',
      },
    },
    color: {
      default: {
        button:
          'data-[pressed]:bg-surface-container-highest data-[pressed]:text-on-surface data-[pressed]:hover:bg-surface-container-highest/90',
      },
      primary: {
        button:
          'data-[pressed]:bg-primary-container data-[pressed]:text-on-primary-container data-[pressed]:hover:bg-primary-container/90',
      },
      info: {
        button:
          'data-[pressed]:bg-info-container data-[pressed]:text-on-info-container data-[pressed]:hover:bg-info-container/90',
      },
      success: {
        button:
          'data-[pressed]:bg-success-container data-[pressed]:text-on-success-container data-[pressed]:hover:bg-success-container/90',
      },
      warning: {
        button:
          'data-[pressed]:bg-warning-container data-[pressed]:text-on-warning-container data-[pressed]:hover:bg-warning-container/90',
      },
      danger: {
        button:
          'data-[pressed]:bg-danger-container data-[pressed]:text-on-danger-container data-[pressed]:hover:bg-danger-container/90',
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
