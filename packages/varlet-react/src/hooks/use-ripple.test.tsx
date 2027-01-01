import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vite-plus/test'
import { useRipple } from './use-ripple'

interface TestTargetProps {
  color?: string
  disabled?: boolean
}

function TestTarget({ color, disabled }: TestTargetProps) {
  const rippleRef = useRipple({ color, disabled })

  return (
    <button ref={rippleRef} type="button">
      Tap
    </button>
  )
}

describe('useRipple', () => {
  it('keeps an active wave alive when a re-render replaces the callback ref', () => {
    const { rerender } = render(<TestTarget color="red" />)
    const target = screen.getByRole('button', { name: 'Tap' })

    fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    const wave = target.querySelector<HTMLElement>('.var-ripple-wave')
    expect(wave).toBeInTheDocument()
    expect(wave?.style.getPropertyValue('--var-ripple-color')).toBe('red')

    fireEvent.pointerUp(window)

    rerender(<TestTarget color="blue" />)
    expect(target.querySelector('.var-ripple-wave')).toBe(wave)

    fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse', clientX: 20, clientY: 20 })
    const waves = target.querySelectorAll<HTMLElement>('.var-ripple-wave')
    expect(waves).toHaveLength(2)
    expect(waves[1].style.getPropertyValue('--var-ripple-color')).toBe('blue')
  })

  it('keeps an active wave alive when the callback ref changes identity on re-render', () => {
    const { rerender } = render(<TestTarget />)
    const target = screen.getByRole('button', { name: 'Tap' })

    fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(target.querySelector('.var-ripple-wave')).toBeInTheDocument()

    rerender(<TestTarget />)
    expect(target.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })

  it('removes active waves and listeners when disabled after mount', () => {
    const { rerender } = render(<TestTarget />)
    const target = screen.getByRole('button', { name: 'Tap' })

    fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(target.querySelector('.var-ripple-wave')).toBeInTheDocument()

    rerender(<TestTarget disabled />)
    expect(target.querySelector('.var-ripple-wave')).not.toBeInTheDocument()

    fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(target.querySelector('.var-ripple-wave')).not.toBeInTheDocument()
  })

  it('supports keyboard activation and keeps the wave alive across re-renders', () => {
    const { rerender } = render(<TestTarget />)
    const target = screen.getByRole('button', { name: 'Tap' })

    fireEvent.keyDown(target, { key: 'Enter' })
    expect(target.querySelector('.var-ripple-wave')).toBeInTheDocument()

    rerender(<TestTarget color="green" />)
    expect(target.querySelector('.var-ripple-wave')).toBeInTheDocument()

    fireEvent.keyUp(target, { key: 'Enter' })
    expect(target.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })

  it('renders a visible fallback wave for zero-size layouts without WAAPI', () => {
    const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'animate')
    Object.defineProperty(Element.prototype, 'animate', {
      value: undefined,
      configurable: true,
      writable: true,
    })
    try {
      render(<TestTarget />)
      const target = screen.getByRole('button', { name: 'Tap' })

      fireEvent.pointerDown(target, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
      const wave = target.querySelector<HTMLElement>('.var-ripple-wave')
      expect(wave).toBeInTheDocument()
      expect(wave?.style.width).toBe('0px')
      expect(wave?.style.opacity).toBe('0.25')
      expect(wave?.style.transform ?? '').not.toContain('NaN')
    } finally {
      if (descriptor !== undefined) {
        Object.defineProperty(Element.prototype, 'animate', descriptor)
      }
    }
  })
})
