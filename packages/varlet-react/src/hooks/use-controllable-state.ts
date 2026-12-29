import { useState } from 'react'

export interface UseControllableStateOptions<T> {
  /** Controlled state value. */
  value?: T
  /** Initial value used when uncontrolled. */
  defaultValue: T
  /** Callback invoked when the value changes. */
  onChange?: (next: T) => void
}

/**
 * Manages a value that can operate in either controlled or uncontrolled mode.
 */
export function useControllableState<T>(
  options: UseControllableStateOptions<T>,
): readonly [T, (next: T) => void] {
  const { value, defaultValue, onChange } = options
  const [uncontrolledValue, setUncontrolledValue] = useState<T>(defaultValue)
  const isControlled = value !== undefined
  const currentValue = isControlled ? value : uncontrolledValue

  const setValue = (next: T): void => {
    if (!isControlled) {
      setUncontrolledValue(next)
    }

    onChange?.(next)
  }

  return [currentValue, setValue] as const
}
