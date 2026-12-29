import { fireEvent, render, screen } from '@testing-library/react'
import { createElement } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { useHover } from './use-hover'

interface TestTargetProps {
  disabled?: boolean
  onHoverChange?: (hovered: boolean) => void
}

function TestTarget({ disabled, onHoverChange }: TestTargetProps) {
  const { ref, isHovered } = useHover({ disabled, onHoverChange })

  return createElement(
    'div',
    {
      ref,
      'data-testid': 'target',
      'data-hovered': isHovered ? 'true' : 'false',
    },
    isHovered ? 'hovered' : 'idle',
  )
}

describe('useHover', () => {
  it('tracks mouseenter and mouseleave states', () => {
    const onHoverChange = vi.fn()
    render(createElement(TestTarget, { onHoverChange }))

    const target = screen.getByTestId('target')
    expect(target).toHaveTextContent('idle')
    expect(target).toHaveAttribute('data-hovered', 'false')

    fireEvent.mouseEnter(target)
    expect(target).toHaveTextContent('hovered')
    expect(target).toHaveAttribute('data-hovered', 'true')
    expect(onHoverChange).toHaveBeenLastCalledWith(true)

    fireEvent.mouseLeave(target)
    expect(target).toHaveTextContent('idle')
    expect(target).toHaveAttribute('data-hovered', 'false')
    expect(onHoverChange).toHaveBeenLastCalledWith(false)
    expect(onHoverChange).toHaveBeenCalledTimes(2)
  })

  it('ignores hover events when disabled', () => {
    const onHoverChange = vi.fn()
    const { rerender } = render(createElement(TestTarget, { disabled: true, onHoverChange }))

    const target = screen.getByTestId('target')
    fireEvent.mouseEnter(target)
    expect(target).toHaveTextContent('idle')
    expect(onHoverChange).not.toHaveBeenCalled()

    rerender(createElement(TestTarget, { disabled: false, onHoverChange }))
    fireEvent.mouseEnter(target)
    expect(target).toHaveTextContent('hovered')

    rerender(createElement(TestTarget, { disabled: true, onHoverChange }))
    expect(target).toHaveTextContent('idle')
  })

  it('cleans up listeners on unmount without errors', () => {
    const onHoverChange = vi.fn()
    const { unmount } = render(createElement(TestTarget, { onHoverChange }))
    const target = screen.getByTestId('target')

    unmount()
    fireEvent.mouseEnter(target)
    expect(onHoverChange).not.toHaveBeenCalled()
  })
})
