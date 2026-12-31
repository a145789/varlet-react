import { createContext, useContext } from 'react'
import type { Context } from 'react'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-context'
import type { ButtonGroupDirection, ButtonGroupMode } from './button-group.styles'

export interface ButtonGroupContextValue {
  /** Shared button visual variant. */
  variant?: ButtonVariant
  /** Shared button semantic color. */
  color?: ButtonColor
  /** Shared button size. */
  size?: ButtonSize
  /** Shared custom background or CSS gradient passed to child buttons. */
  background?: string
  /** Shared custom foreground text color passed to child buttons. */
  textColor?: string
  /** Button group layout mode. */
  mode: ButtonGroupMode
  /** Stack direction. */
  direction: ButtonGroupDirection
  /** Group elevation level. */
  elevation: boolean | number | string
}

export const ButtonGroupContext: Context<ButtonGroupContextValue | null> =
  createContext<ButtonGroupContextValue | null>(null)

/**
 * Returns the nearest `ButtonGroupContextValue`, or `null` outside `<ButtonGroup>`.
 */
export function useButtonGroupContext(): ButtonGroupContextValue | null {
  return useContext(ButtonGroupContext)
}
