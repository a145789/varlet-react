import { createContext, useContext } from 'react'
import type { Context } from 'react'
import type { RadioColor, RadioSize } from './radio.styles'

export interface RadioGroupContextValue {
  color?: RadioColor
  size?: RadioSize
  disabled?: boolean
  readOnly?: boolean
}

export const RadioGroupContext: Context<RadioGroupContextValue | null> =
  createContext<RadioGroupContextValue | null>(null)

export function useRadioGroupStyleContext(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext)
}
