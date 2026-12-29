import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Breadcrumb, Breadcrumbs } from './index'

describe('Breadcrumbs', () => {
  it('renders accessible <nav aria-label="Breadcrumb"><ol> with default separator', () => {
    const ref = createRef<HTMLElement>()
    render(
      <Breadcrumbs ref={ref}>
        <Breadcrumb href="#home">Home</Breadcrumb>
        <Breadcrumb separator=">">Products</Breadcrumb>
        <Breadcrumb current>Detail</Breadcrumb>
      </Breadcrumbs>,
    )

    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(ref.current).toBe(nav)
    const list = nav.querySelector('ol')
    expect(list).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)

    const homeLink = screen.getByRole('link', { name: 'Home' })
    expect(homeLink).toHaveAttribute('href', '#home')

    const current = screen.getByText('Detail')
    expect(current).toHaveAttribute('aria-current', 'page')

    const separators = nav.querySelectorAll('[data-slot="separator"]')
    expect(separators[0]).toHaveTextContent('/')
    expect(separators[1]).toHaveTextContent('>')
  })

  it('handles click events and blocks clicks when disabled or current', () => {
    const onActive = vi.fn()
    const onDisabled = vi.fn()
    const onCurrent = vi.fn()

    render(
      <Breadcrumbs separator="\\">
        <Breadcrumb onClick={onActive}>Active</Breadcrumb>
        <Breadcrumb disabled onClick={onDisabled}>
          Disabled
        </Breadcrumb>
        <Breadcrumb current onClick={onCurrent}>
          Current
        </Breadcrumb>
      </Breadcrumbs>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Active' }))
    expect(onActive).toHaveBeenCalledTimes(1)

    const disabledEl = screen.getByText('Disabled')
    expect(disabledEl).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(disabledEl)
    expect(onDisabled).not.toHaveBeenCalled()

    const currentEl = screen.getByText('Current')
    fireEvent.click(currentEl)
    expect(onCurrent).not.toHaveBeenCalled()
  })
})
