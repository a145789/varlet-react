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
    fireEvent.click(buttonA)
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
