import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Chip } from './index'

describe('Chip', () => {
  it('renders with default filled variant, default color, normal size, and round shape', () => {
    render(<Chip>Tag</Chip>)
    const chip = screen.getByText('Tag')

    expect(chip.tagName).toBe('SPAN')
    expect(chip).toHaveClass(
      'bg-surface-container-high',
      'text-chip-default-text',
      'h-8',
      'px-2.5',
      'text-sm',
      'leading-[inherit]',
      'rounded-shape-sm',
      'w-fit',
    )
  })

  it('supports variant, color, size, round, and block props', () => {
    const { rerender } = render(
      <Chip variant="filled" color="primary" size="large" block>
        Primary
      </Chip>,
    )
    const chip = screen.getByText('Primary')
    expect(chip).toHaveClass('bg-primary', 'text-on-primary', 'h-10', 'w-full', 'flex')
    expect(chip).not.toHaveClass('w-fit')

    rerender(
      <Chip variant="tonal" color="danger" size="small" round={false}>
        Danger
      </Chip>,
    )
    expect(chip).toHaveClass(
      'bg-danger-container',
      'text-on-danger-container',
      'h-6',
      'rounded-[2px]',
    )

    rerender(
      <Chip variant="outlined" color="success" size="mini">
        Success
      </Chip>,
    )
    expect(chip).toHaveClass('border', 'border-current', 'text-success', 'h-4', 'text-2xs')
    expect(chip).not.toHaveClass('border-success')
  })

  it('renders startIcon, endIcon, and closable inline SVG button', () => {
    const onClose = vi.fn()
    const onChipClick = vi.fn()
    render(
      <Chip
        startIcon={<span data-testid="start">*</span>}
        endIcon={<span data-testid="end">#</span>}
        closable
        onClose={onClose}
        onClick={onChipClick}
      >
        Filter
      </Chip>,
    )

    expect(screen.getByTestId('start')).toBeInTheDocument()
    expect(screen.getByTestId('end')).toBeInTheDocument()

    const closeBtn = screen.getByRole('button', { name: 'Remove' })
    expect(closeBtn.querySelector('svg')).toBeInTheDocument()
    expect(closeBtn).not.toHaveClass('focus-visible:ring-2')

    fireEvent.click(closeBtn)
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(onChipClick).not.toHaveBeenCalled()
  })

  it('disables close button and marks chip disabled when disabled is true', () => {
    const onClose = vi.fn()
    render(
      <Chip closable disabled onClose={onClose}>
        Locked
      </Chip>,
    )
    const chip = screen.getByText('Locked')
    const closeBtn = screen.getByRole('button', { name: 'Remove' })

    expect(chip).toHaveAttribute('data-disabled', '')
    expect(chip).toHaveAttribute('aria-disabled', 'true')
    expect(chip).toHaveClass('opacity-60', 'pointer-events-none')
    expect(closeBtn).toBeDisabled()

    fireEvent.click(closeBtn)
    expect(onClose).not.toHaveBeenCalled()
  })

  it('merges custom className conflicts via tailwind-merge', () => {
    render(
      <Chip variant="filled" color="primary" className="bg-warning px-6">
        Custom
      </Chip>,
    )
    const chip = screen.getByText('Custom')

    expect(chip).toHaveClass('bg-warning', 'px-6')
    expect(chip).not.toHaveClass('bg-primary')
    expect(chip).not.toHaveClass('px-3')
  })

  it('attaches ripple wave on pointerdown when clickable or ripple is enabled', () => {
    const onClick = vi.fn()
    render(<Chip onClick={onClick}>Action</Chip>)
    const chip = screen.getByText('Action')

    fireEvent.pointerDown(chip)
    expect(chip).toHaveClass('cursor-pointer')
    expect(chip).not.toHaveClass('hover:brightness-95')
    expect(chip.querySelector('.var-ripple-wave')).toBeInTheDocument()
    fireEvent.click(chip)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('forwards native React 19 ref', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<Chip ref={ref}>Ref</Chip>)

    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
  })

  it('applies elevation and textColor props', () => {
    const { rerender } = render(
      <Chip elevation textColor="#ff0000">
        Styled
      </Chip>,
    )
    const chip = screen.getByText('Styled')
    expect(chip).toHaveClass('shadow-elevation-1')
    expect(chip.style.color).toBe('#ff0000')

    rerender(
      <Chip elevation={false} textColor="#00ff00">
        Styled
      </Chip>,
    )
    expect(chip).not.toHaveClass('shadow-elevation-1')
    expect(chip.style.color).toBe('#00ff00')
  })
})
