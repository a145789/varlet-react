import { createContext, useContext } from 'react'
import type { Context } from 'react'

export interface FieldRegistration {
  /**
   * Validates the field against its rules and returns whether it passed.
   */
  validate: () => Promise<boolean>
  /**
   * Returns the field root DOM element for scrolling to validation errors.
   */
  getElement: () => HTMLElement | null
  /**
   * Resets the field value via `onReset` and clears its validation error.
   */
  reset: () => void
  /**
   * Clears the field's validation error without changing its value.
   */
  resetValidation: () => void
}

export interface FormContextValue {
  /**
   * Whether descendant form controls should be disabled.
   */
  disabled: boolean
  /**
   * Whether descendant form controls should be read-only.
   */
  readOnly: boolean
  /**
   * Registers a `<Field>` with the parent `<Form>` and returns an unregister cleanup function.
   */
  register: (field: FieldRegistration) => () => void
}

export const FormContext: Context<FormContextValue | null> = createContext<FormContextValue | null>(
  null,
)

/**
 * Returns the nearest `<Form>` context value, or `null` when used outside `<Form>`.
 */
export function useFormContext(): FormContextValue | null {
  return useContext(FormContext)
}
