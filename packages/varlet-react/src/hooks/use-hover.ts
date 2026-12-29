import { useState } from 'react'

export interface UseHoverOptions {
  /**
   * Disables hover tracking and forces `isHovered` to `false`.
   * @default false
   */
  disabled?: boolean
  /**
   * Callback fired whenever the hover state changes.
   */
  onHoverChange?: (isHovered: boolean) => void
}

export interface UseHoverReturn {
  /**
   * React 19 ref cleanup callback to attach to the tracked element.
   */
  ref: (el: HTMLElement | null) => () => void
  /**
   * Whether the tracked element is currently hovered.
   */
  isHovered: boolean
}

/**
 * Tracks whether a DOM element is hovered using `mouseenter` / `mouseleave`
 * listeners inside a React 19 ref cleanup callback.
 */
export function useHover(options: UseHoverOptions = {}): UseHoverReturn {
  const { disabled = false, onHoverChange } = options
  const [hovered, setHovered] = useState(false)

  const ref = (el: HTMLElement | null): (() => void) => {
    if (!el || disabled) {
      return () => {}
    }

    const handleMouseEnter = (): void => {
      setHovered(true)
      onHoverChange?.(true)
    }

    const handleMouseLeave = (): void => {
      setHovered(false)
      onHoverChange?.(false)
    }

    el.addEventListener('mouseenter', handleMouseEnter)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }

  return {
    ref,
    isHovered: disabled ? false : hovered,
  }
}
