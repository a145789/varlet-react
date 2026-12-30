import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Link } from './index'

describe('Link', () => {
  it('renders anchor with default primary color and hover underline', () => {
    const ref = createRef<HTMLAnchorElement>()
    render(
      <Link ref={ref} href="https://example.com">
        Docs
      </Link>,
    )

    const link = screen.getByRole('link', { name: 'Docs' })
    expect(ref.current).toBeInstanceOf(HTMLAnchorElement)
    expect(link).toHaveAttribute('href', 'https://example.com')
    expect(link).toHaveClass('w-fit', 'text-primary', 'no-underline', 'hover:underline')
  })

  it('supports semantic colors, underline modes, and icon slots', () => {
    render(
      <Link
        href="/danger"
        color="danger"
        underline="always"
        startIcon={<svg data-testid="start" />}
        endIcon={<svg data-testid="end" />}
        className="font-semibold"
      >
        Remove
      </Link>,
    )

    const link = screen.getByRole('link', { name: 'Remove' })
    expect(link).toHaveClass('text-danger', 'underline', 'font-semibold')
    expect(screen.getByTestId('start')).toBeInTheDocument()
    expect(screen.getByTestId('end')).toBeInTheDocument()
  })

  it('uses the MD3 default link color token', () => {
    render(
      <Link href="/default" color="default">
        Default
      </Link>,
    )

    expect(screen.getByRole('link', { name: 'Default' })).toHaveClass(
      'text-[var(--link-default-color)]',
    )
  })

  it('sets safe target and rel attributes when external is true', () => {
    render(
      <Link href="https://varletjs.org" external underline="none">
        Varlet
      </Link>,
    )

    const link = screen.getByRole('link', { name: 'Varlet' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link).toHaveClass('no-underline')
  })

  it('removes href and prevents click handler when disabled', () => {
    const onClick = vi.fn()
    render(
      <Link href="https://example.com" disabled onClick={onClick}>
        Disabled Link
      </Link>,
    )

    const link = screen.getByText('Disabled Link').closest('a') as HTMLAnchorElement
    expect(link).not.toHaveAttribute('href')
    expect(link).toHaveAttribute('aria-disabled', 'true')
    expect(link).toHaveAttribute('data-disabled', '')
    expect(link).toHaveAttribute('tabindex', '-1')
    expect(link).toHaveClass('text-text-disabled', 'pointer-events-none')

    fireEvent.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies textSize and textColor props', () => {
    const { rerender } = render(
      <Link textSize={18} textColor="#ff0000">
        Styled Link
      </Link>,
    )
    const link = screen.getByText('Styled Link')
    expect(link.style.fontSize).toBe('18px')
    expect(link.style.color).toBe('#ff0000')

    rerender(
      <Link disabled textColor="#ff0000">
        Styled Link
      </Link>,
    )
    expect(link.style.color).toBe('')
  })
})
