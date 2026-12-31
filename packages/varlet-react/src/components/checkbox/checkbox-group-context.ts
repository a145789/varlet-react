import { createContext, useContext } from 'react'
import type { Context } from 'react'
import type { CheckboxColor, CheckboxSize } from './checkbox.styles'

export interface CheckboxGroupContextValue {
  color?: CheckboxColor
  size?: CheckboxSize
  disabled?: boolean
  readOnly?: boolean
}

export const CheckboxGroupContext: Context<CheckboxGroupContextValue | null> =
  createContext<CheckboxGroupContextValue | null>(null)

export function useCheckboxGroupStyleContext(): CheckboxGroupContextValue | null {
  return useContext(CheckboxGroupContext)
}
