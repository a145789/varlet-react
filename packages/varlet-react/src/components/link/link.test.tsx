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
    expect(link).toHaveClass(
      'w-fit',
      'text-primary',
      'after:absolute',
      'after:inset-x-0',
      'after:bottom-0',
      'after:h-px',
      'after:bg-current',
      'after:opacity-0',
      'hover:after:opacity-100',
    )
    expect(link).not.toHaveClass('underline', 'no-underline', 'hover:underline')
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
    expect(link).toHaveClass('text-danger', 'after:opacity-100', 'font-semibold')
    expect(link).not.toHaveClass('underline')
    expect(screen.getByTestId('start')).toBeInTheDocument()
    expect(screen.getByTestId('end')).toBeInTheDocument()
  })

  it('paints one continuous underline across icon slots and the label', () => {
    render(
      <Link
        href="/icons"
        underline="always"
        startIcon={<svg data-testid="start-icon" />}
        endIcon={<svg data-testid="end-icon" />}
      >
        With icons
      </Link>,
    )

    const link = screen.getByRole('link', { name: 'With icons' })
    expect(link).toHaveClass('inline-flex', 'gap-1', 'after:inset-x-0', 'after:bg-current')
    const startWrapper = screen.getByTestId('start-icon').parentElement
    const endWrapper = screen.getByTestId('end-icon').parentElement
    expect(startWrapper).not.toHaveClass('after:bg-current')
    expect(endWrapper).not.toHaveClass('after:bg-current')
  })

  it('hides the underline when underline is none or the link is disabled', () => {
    const { rerender } = render(
      <Link href="/none" underline="none">
        None
      </Link>,
    )
    const link = screen.getByRole('link', { name: 'None' })
    expect(link).toHaveClass('after:hidden')
    expect(link).not.toHaveClass('after:opacity-100', 'hover:after:opacity-100')

    rerender(
      <Link disabled underline="always">
        Disabled
      </Link>,
    )
    const disabledLink = screen.getByText('Disabled').closest('a') as HTMLAnchorElement
    expect(disabledLink).toHaveClass(
      'after:hidden',
      'pointer-events-none',
      'cursor-not-allowed',
      'text-text-disabled',
      'hover:opacity-100',
    )
    expect(disabledLink).not.toHaveClass('underline')
  })

  it('uses the MD3 default link color token', () => {
    render(
      <Link href="/default" color="default">
        Default
      </Link>,
    )

    expect(screen.getByRole('link', { name: 'Default' })).toHaveClass('text-on-surface')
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
    expect(link).toHaveClass('after:hidden')
    expect(link).not.toHaveClass('underline')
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
