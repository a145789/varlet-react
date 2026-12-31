import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Divider } from './index'

describe('Divider', () => {
  it('renders a horizontal separator by default', () => {
    render(<Divider />)
    const separator = screen.getByRole('separator')

    expect(separator).toBeInTheDocument()
    expect(separator).toHaveAttribute('data-orientation', 'horizontal')
    expect(separator).toHaveClass('w-full', 'border-t', 'border-outline-variant')
    expect(separator).toHaveClass('text-[var(--divider-text-color)]')
  })

  it('supports vertical orientation', () => {
    render(<Divider orientation="vertical" />)
    const separator = screen.getByRole('separator')

    expect(separator).toHaveAttribute('aria-orientation', 'vertical')
    expect(separator).toHaveAttribute('data-orientation', 'vertical')
    expect(separator).toHaveClass('border-l', 'border-outline-variant')
  })

  it('supports dashed and hairline styles', () => {
    const { rerender } = render(<Divider dashed hairline />)
    const separator = screen.getByRole('separator')

    expect(separator).toHaveAttribute('data-dashed', '')
    expect(separator).toHaveAttribute('data-hairline', '')
    expect(separator).toHaveClass('border-dashed', 'scale-y-50')

    rerender(<Divider orientation="vertical" dashed hairline />)
    expect(separator).toHaveClass('border-dashed', 'scale-x-50')
  })

  it('applies inset styles for boolean and numeric/string values', () => {
    const { rerender } = render(<Divider inset />)
    const separator = screen.getByRole('separator')

    expect(separator).toHaveStyle({
      width: 'calc(100% - 72px)',
      marginInlineStart: '72px',
    })

    rerender(<Divider inset={24} />)
    expect(separator).toHaveStyle({
      width: 'calc(100% - 24px)',
      marginInlineStart: '24px',
    })

    rerender(<Divider inset="2rem" />)
    expect(separator.style.width).toBe('calc(100% - 2rem)')
    expect(separator.style.marginInlineStart).toBe('2rem')

    rerender(<Divider orientation="vertical" inset={8} />)
    expect(separator).toHaveStyle({ marginBlock: '8px' })
  })

  it('renders description or children inside a horizontal divider with classNames slots', () => {
    const { rerender } = render(
      <Divider
        description="OR"
        dashed
        hairline
        classNames={{ root: 'custom-root', line: 'custom-line', description: 'custom-desc' }}
      />,
    )
    const separator = screen.getByRole('separator')

    expect(separator).toHaveClass('flex', 'custom-root')
    expect(screen.getByText('OR')).toHaveClass('custom-desc')
    const lines = separator.querySelectorAll('.custom-line')
    expect(lines).toHaveLength(2)
    expect(lines[0]).toHaveClass('border-dashed', 'scale-y-50')

    rerender(<Divider>Section</Divider>)
    expect(screen.getByText('Section')).toBeInTheDocument()
  })

  it('ignores description/children on vertical dividers', () => {
    render(<Divider orientation="vertical" description="Ignored" />)
    const separator = screen.getByRole('separator')

    expect(screen.queryByText('Ignored')).not.toBeInTheDocument()
    expect(separator).toHaveClass('border-l')
  })

  it('forwards native React 19 ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Divider ref={ref} />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveAttribute('role', 'separator')
  })

  it('applies custom margin style', () => {
    render(<Divider margin="8px 16px" />)
    expect(screen.getByRole('separator')).toHaveStyle({ margin: '8px 16px' })
  })

  it('right-indents negative inset values and preserves inset when combined with margin', () => {
    const { rerender } = render(<Divider inset="-36px" />)
    const separator = screen.getByRole('separator')
    expect(separator.style.width).toBe('calc(100% - 36px)')
    expect(separator.style.marginInlineStart).toBe('0')
    expect(separator.style.marginInlineEnd).toBe('36px')

    rerender(<Divider inset={-24} />)
    expect(separator.style.width).toBe('calc(100% - 24px)')
    expect(separator.style.marginInlineStart).toBe('0')
    expect(separator.style.marginInlineEnd).toBe('24px')

    rerender(<Divider inset={24} margin="8px 0" />)
    expect(separator.style.marginInlineStart).toBe('24px')
    expect(separator.style.width).toBe('calc(100% - 24px)')
  })
})
