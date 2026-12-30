import { tv } from 'tailwind-variants'
import type { ButtonVariant } from '../../provider/varlet-provider'

export type ButtonGroupMode = 'normal' | 'text' | 'outline' | 'tonal' | 'icon-container'
export type ButtonGroupDirection = 'row' | 'column'

const buttonGroupTv = tv({
  base: 'var-button-group inline-flex max-w-full align-middle rounded-full overflow-hidden',
  variants: {
    direction: {
      row: [
        'flex-row',
        '[&>*:first-child:not(:last-child)]:rounded-r-none',
        '[&>*:last-child:not(:first-child)]:rounded-l-none',
        '[&>*:not(:first-child):not(:last-child)]:rounded-none',
      ],
      column: [
        'flex-col',
        '[&>*:first-child:not(:last-child)]:rounded-b-none',
        '[&>*:last-child:not(:first-child)]:rounded-t-none',
        '[&>*:not(:first-child):not(:last-child)]:rounded-none',
      ],
    },
    mode: {
      normal: '[&>*]:shadow-none',
      text: '[&>*]:bg-transparent [&>*]:shadow-none [&>*]:border-0',
      outline: '[&>*]:shadow-none',
      tonal: '[&>*]:shadow-none',
      'icon-container': 'gap-0.5 rounded-full overflow-visible [&>*]:shadow-none',
    },
    variant: {
      filled: '',
      tonal: '',
      outlined: '',
      text: '',
      elevated: '',
    },
    block: {
      true: 'flex w-full [&>*]:flex-1',
      false: 'w-fit',
    },
  },
  compoundVariants: [
    // Crisp dividers matching Vue Varlet buttonGroup.less for text mode
    {
      mode: 'text',
      direction: 'row',
      class: '[&>*:not(:last-child)]:border-r [&>*:not(:last-child)]:border-current',
    },
    {
      mode: 'text',
      direction: 'column',
      class: '[&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-current',
    },
    // Collapse inner borders for outline mode and outlined variant
    {
      mode: 'outline',
      direction: 'row',
      class: '[&>*:not(:first-child)]:border-l-0',
    },
    {
      mode: 'outline',
      direction: 'column',
      class: '[&>*:not(:first-child)]:border-t-0',
    },
    {
      variant: 'outlined',
      direction: 'row',
      class: '[&>*:not(:first-child)]:border-l-0',
    },
    {
      variant: 'outlined',
      direction: 'column',
      class: '[&>*:not(:first-child)]:border-t-0',
    },
    // Connected MD3 icon container styling
    {
      mode: 'icon-container',
      direction: 'row',
      class: [
        '[&>*:first-child:not(:last-child)]:rounded-r-[6px]',
        '[&>*:last-child:not(:first-child)]:rounded-l-[6px]',
        '[&>*:not(:first-child):not(:last-child)]:rounded-[6px]',
      ],
    },
    {
      mode: 'icon-container',
      direction: 'column',
      class: [
        '[&>*:first-child:not(:last-child)]:rounded-b-[6px]',
        '[&>*:last-child:not(:first-child)]:rounded-t-[6px]',
        '[&>*:not(:first-child):not(:last-child)]:rounded-[6px]',
      ],
    },
  ],
  defaultVariants: {
    direction: 'row',
    mode: 'normal',
    block: false,
  },
})

export interface ButtonGroupStyleOptions {
  direction?: ButtonGroupDirection
  mode?: ButtonGroupMode
  variant?: ButtonVariant
  block?: boolean
}

export function getButtonGroupClasses(options: ButtonGroupStyleOptions = {}): string {
  return buttonGroupTv(options)
}
