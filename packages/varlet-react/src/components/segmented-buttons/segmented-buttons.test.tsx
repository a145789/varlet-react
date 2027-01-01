import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider'
import { SegmentedButton, SegmentedButtons } from './index'

describe('SegmentedButtons', () => {
  it('supports single selection mode', () => {
    const onValueChange = vi.fn()
    render(
      <VarletProvider>
        <SegmentedButtons defaultValue="day" onValueChange={onValueChange} aria-label="View mode">
          <SegmentedButton value="day">Day</SegmentedButton>
          <SegmentedButton value="week">Week</SegmentedButton>
          <SegmentedButton value="month">Month</SegmentedButton>
        </SegmentedButtons>
      </VarletProvider>,
    )

    const dayBtn = screen.getByRole('button', { name: 'Day' })
    const weekBtn = screen.getByRole('button', { name: 'Week' })
    const group = dayBtn.parentElement

    expect(group).toHaveClass('w-fit', 'max-w-full')
    expect(dayBtn).toHaveClass(
      'border',
      'border-segmented-buttons-border',
      'text-on-surface-variant',
      'h-9',
      'px-4',
      'text-sm',
      'leading-[inherit]',
      'first:rounded-full',
      'last:rounded-full',
      'var-state-layer',
    )
    expect(dayBtn).not.toHaveClass('hover:bg-on-surface/[var(--opacity-hover)]')
    expect(dayBtn).toHaveAttribute('aria-pressed', 'true')
    expect(weekBtn).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(weekBtn)
    expect(onValueChange).toHaveBeenCalledWith('week')
    expect(dayBtn).toHaveAttribute('aria-pressed', 'false')
    expect(weekBtn).toHaveAttribute('aria-pressed', 'true')
  })

  it('supports multiple selection mode', () => {
    const onValueChange = vi.fn()
    render(
      <VarletProvider>
        <SegmentedButtons
          multiple
          defaultValue={['bold']}
          onValueChange={onValueChange}
          aria-label="Formatting"
        >
          <SegmentedButton value="bold">Bold</SegmentedButton>
          <SegmentedButton value="italic">Italic</SegmentedButton>
        </SegmentedButtons>
      </VarletProvider>,
    )

    const italicBtn = screen.getByRole('button', { name: 'Italic' })
    fireEvent.click(italicBtn)
    expect(onValueChange).toHaveBeenCalledWith(['bold', 'italic'])
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true')
    expect(italicBtn).toHaveAttribute('aria-pressed', 'true')
  })

  it('respects disabled state and vertical direction', () => {
    const onValueChange = vi.fn()
    render(
      <VarletProvider>
        <SegmentedButtons
          disabled
          direction="vertical"
          onValueChange={onValueChange}
          aria-label="Vertical"
        >
          <SegmentedButton value="a">A</SegmentedButton>
          <SegmentedButton value="b">B</SegmentedButton>
        </SegmentedButtons>
      </VarletProvider>,
    )

    const buttonA = screen.getByRole('button', { name: 'A' })
    expect(buttonA).toBeDisabled()
    expect(buttonA).toHaveClass(
      'first:rounded-t-full',
      'last:rounded-b-full',
      '[&:not(:first-child)]:-mt-px',
      'data-[disabled]:cursor-not-allowed',
      'data-[disabled]:text-text-disabled',
      'data-[disabled]:data-[pressed]:bg-info-container',
    )
    expect(buttonA).not.toHaveClass('data-[disabled]:pointer-events-none')
    fireEvent.click(buttonA)
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('applies the Vue checked tokens to the info semantic color', () => {
    render(
      <VarletProvider>
        <SegmentedButtons color="info" defaultValue="day" aria-label="Info">
          <SegmentedButton value="day">Day</SegmentedButton>
        </SegmentedButtons>
      </VarletProvider>,
    )

    const dayBtn = screen.getByRole('button', { name: 'Day' })
    expect(dayBtn).toHaveClass(
      'data-[pressed]:bg-info-container',
      'data-[pressed]:text-on-info-container',
    )
    expect(dayBtn).not.toHaveClass('data-[pressed]:hover:bg-info-container/90')
  })

  it('forwards HTML attributes and event handlers to SegmentedButtons and SegmentedButton', () => {
    const onGroupClick = vi.fn()
    const onButtonFocus = vi.fn()

    render(
      <VarletProvider>
        <SegmentedButtons
          id="seg-group"
          data-testid="seg-group-root"
          aria-label="Period"
          onClick={onGroupClick}
        >
          <SegmentedButton
            value="a"
            id="seg-btn-a"
            data-testid="seg-btn-a"
            aria-label="Option A"
            onFocus={onButtonFocus}
          >
            A
          </SegmentedButton>
        </SegmentedButtons>
      </VarletProvider>,
    )

    const group = screen.getByTestId('seg-group-root')
    const button = screen.getByTestId('seg-btn-a')
    expect(group).toHaveAttribute('id', 'seg-group')
    expect(group).toHaveAttribute('aria-label', 'Period')
    expect(button).toHaveAttribute('id', 'seg-btn-a')
    expect(button).toHaveAttribute('aria-label', 'Option A')

    fireEvent.focus(button)
    fireEvent.click(button)
    expect(onButtonFocus).toHaveBeenCalledTimes(1)
    expect(onGroupClick).toHaveBeenCalledTimes(1)
  })
})
