import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Paper } from './index'

describe('Paper', () => {
  it('renders elevation, size, radius, round, and inline styles', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Paper
        ref={ref}
        elevation={4}
        width={120}
        height="80px"
        radius={12}
        inline
        data-testid="paper"
      >
        Surface
      </Paper>,
    )

    const el = screen.getByTestId('paper')
    expect(ref.current).toBe(el)
    expect(el).toHaveClass('shadow-elevation-4', 'inline-flex', 'bg-surface-container-highest')
    expect(el.style.width).toBe('120px')
    expect(el.style.height).toBe('80px')
    expect(el.style.borderRadius).toBe('12px')
  })

  it('supports variant, surface, round, hoverable, active, and ripple', () => {
    const onClick = vi.fn()
    const { rerender } = render(
      <Paper
        variant="outlined"
        elevation={3}
        round
        hoverable
        active
        ripple={{ color: 'var(--color-primary)' }}
        onClick={onClick}
        data-testid="paper"
      >
        Card
      </Paper>,
    )

    const el = screen.getByTestId('paper')
    expect(el).toHaveClass('border-outline', 'rounded-full')
    expect(el).not.toHaveClass('shadow-elevation-3')
    expect(el.querySelector('[data-slot="active-overlay"]')).toBeInTheDocument()

    const hoverOverlay = el.querySelector('[data-slot="hover-overlay"]')
    expect(hoverOverlay).toBeInTheDocument()
    fireEvent.mouseEnter(el)
    expect(el).toHaveAttribute('data-hovered', '')
    expect(hoverOverlay).toHaveClass('opacity-[0.08]')

    fireEvent.click(el)
    expect(onClick).toHaveBeenCalledTimes(1)

    rerender(
      <Paper variant="standard" surface="low" elevation data-testid="paper">
        Low
      </Paper>,
    )
    expect(el).toHaveClass('bg-[var(--paper-surface-low-background)]', 'shadow-elevation-2')
    expect(el).not.toHaveClass('bg-surface-container-low')
  })

  it('suppresses clicks and overlays when disabled', () => {
    const onClick = vi.fn()
    render(
      <Paper disabled active hoverable onClick={onClick} data-testid="paper">
        Disabled
      </Paper>,
    )

    const el = screen.getByTestId('paper')
    expect(el).toHaveAttribute('data-disabled', '')
    expect(el.querySelector('[data-slot="active-overlay"]')).not.toBeInTheDocument()
    expect(el.querySelector('[data-slot="hover-overlay"]')).not.toBeInTheDocument()

    fireEvent.click(el)
    expect(onClick).not.toHaveBeenCalled()
  })
})
