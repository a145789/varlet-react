import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Fab } from './index'

describe('Fab', () => {
  it('renders as a standalone button when children are omitted', () => {
    const onClick = vi.fn()
    const onOpenChange = vi.fn()
    const rootRef = createRef<HTMLDivElement>()

    render(<Fab ref={rootRef} onClick={onClick} onOpenChange={onOpenChange} />)

    const button = screen.getByRole('button')
    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(rootRef.current).toHaveClass(
      'fixed',
      'bottom-[calc(1rem+env(safe-area-inset-bottom,0px))]',
    )
    expect(button).toHaveClass('bg-primary', 'text-on-primary', 'var-elevation-3')
    expect(button).not.toHaveAttribute('aria-expanded')

    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('toggles speed-dial actions on click in uncontrolled mode', () => {
    const onOpenChange = vi.fn()
    render(
      <Fab
        onOpenChange={onOpenChange}
        inactiveIcon={<span data-testid="inactive">+</span>}
        activeIcon={<span data-testid="active">x</span>}
      >
        <button type="button">Action 1</button>
        <button type="button">Action 2</button>
      </Fab>,
    )

    const trigger = screen.getByRole('button')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByTestId('inactive')).toBeInTheDocument()
    expect(screen.queryByTestId('active')).not.toBeInTheDocument()

    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger).toHaveAttribute('data-open', '')
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.getByTestId('active')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Action 1' })).toBeInTheDocument()
  })

  it('supports controlled open state and hover trigger', () => {
    function ControlledHover(): ReactNode {
      const [open, setOpen] = useState(false)
      return (
        <Fab open={open} onOpenChange={setOpen} trigger="hover" fixed={false} safeArea={false}>
          <button type="button">Quick Action</button>
        </Fab>
      )
    }

    const { container } = render(<ControlledHover />)
    const root = container.firstElementChild as HTMLElement

    expect(root).toHaveClass('relative')
    expect(root).not.toHaveAttribute('data-open')

    fireEvent.mouseEnter(root)
    expect(root).toHaveAttribute('data-open', '')

    fireEvent.mouseLeave(root)
    expect(root).not.toHaveAttribute('data-open')
  })

  it('applies color, position, direction, elevation, safeArea, and slot classNames', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Fab
        ref={rootRef}
        color="danger"
        position="left-top"
        direction="right"
        elevation={5}
        safeArea={false}
        className="custom-root-extra"
        classNames={{
          root: 'custom-root',
          trigger: 'custom-trigger',
          actions: 'custom-actions',
        }}
      >
        <button type="button">Sub</button>
      </Fab>,
    )

    expect(rootRef.current).toHaveClass(
      'fixed',
      'top-4',
      'left-4',
      'custom-root',
      'custom-root-extra',
    )
    const trigger = rootRef.current?.firstElementChild
    expect(trigger).toHaveClass('bg-danger', 'text-on-danger', 'var-elevation-5', 'custom-trigger')
    const actions = rootRef.current?.lastElementChild
    expect(actions).toHaveClass('flex-row', 'left-full', 'custom-actions')
  })

  it('preserves cross-axis centering transforms per direction when expanded', () => {
    const { container, rerender } = render(
      <Fab open fixed={false} direction="top">
        <button type="button">Action</button>
      </Fab>,
    )
    let actions = container.firstElementChild?.lastElementChild
    expect(actions).toHaveClass('-translate-x-1/2', 'data-[open]:translate-y-0')
    expect(actions).not.toHaveClass('data-[open]:translate-x-0')

    rerender(
      <Fab open fixed={false} direction="right">
        <button type="button">Action</button>
      </Fab>,
    )
    actions = container.firstElementChild?.lastElementChild
    expect(actions).toHaveClass('-translate-y-1/2', 'data-[open]:translate-x-0')
    expect(actions).not.toHaveClass('data-[open]:translate-y-0')
  })

  it('disables interactions and removes elevation shadow when disabled', () => {
    const onClick = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <Fab disabled onClick={onClick} onOpenChange={onOpenChange}>
        <button type="button">Action</button>
      </Fab>,
    )

    const trigger = screen.getByRole('button')
    expect(trigger).toBeDisabled()
    expect(trigger).toHaveAttribute('data-disabled', '')
    expect(trigger).not.toHaveClass('var-elevation-3')

    fireEvent.click(trigger)
    expect(onClick).not.toHaveBeenCalled()
    expect(onOpenChange).not.toHaveBeenCalled()
  })
})
