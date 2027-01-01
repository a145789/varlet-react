import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Menu } from './index'

describe('Menu', () => {
  it('opens menu popup on trigger click and invokes item onClick', async () => {
    const onEdit = vi.fn()

    render(
      <Menu.Root>
        <Menu.Trigger>Open menu</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item onClick={onEdit}>Edit</Menu.Item>
              <Menu.Item>Duplicate</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    )

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(await screen.findByRole('menu')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }))
    expect(onEdit).toHaveBeenCalledTimes(1)
  })

  it('applies MD3 popup surface styling and supports icons and danger items', () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup className="custom-menu">
              <Menu.Item icon={<svg data-testid="edit-icon" />}>Edit</Menu.Item>
              <Menu.Separator />
              <Menu.Item danger icon={<svg data-testid="delete-icon" />}>
                Delete
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    )

    const popup = screen.getByRole('menu')
    expect(popup).toHaveClass(
      'bg-surface-container',
      'text-on-surface',
      'rounded-shape-xs',
      'shadow-elevation-3',
      'py-1',
      'min-w-[160px]',
      'outline-none',
      'custom-menu',
    )

    expect(screen.getByTestId('edit-icon')).toBeInTheDocument()

    const deleteItem = screen.getByRole('menuitem', { name: 'Delete' })
    expect(deleteItem).toHaveClass('text-danger')
    expect(screen.getByTestId('delete-icon')).toBeInTheDocument()
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })

  it('supports grouped items with group label', () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Options</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Group>
                <Menu.GroupLabel>View</Menu.GroupLabel>
                <Menu.Item>Zoom In</Menu.Item>
                <Menu.Item>Zoom Out</Menu.Item>
              </Menu.Group>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    )

    const group = screen.getByRole('group')
    expect(group).toBeInTheDocument()
    expect(screen.getByText('View')).toHaveClass('text-on-surface-variant')
    expect(screen.getByRole('menuitem', { name: 'Zoom In' })).toBeInTheDocument()
  })

  it('does not fire onClick on disabled menu items', () => {
    const onClick = vi.fn()

    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item disabled onClick={onClick}>
                Disabled item
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    )

    const item = screen.getByRole('menuitem', { name: 'Disabled item' })
    expect(item).toHaveAttribute('data-disabled')
    fireEvent.click(item)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('supports radius="normal" and radius="large" on Menu.Popup', () => {
    const { rerender } = render(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Options</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    )

    let popup = screen.getByRole('menu')
    expect(popup).toHaveAttribute('data-radius', 'normal')
    expect(popup).toHaveClass('rounded-shape-xs')

    rerender(
      <Menu.Root defaultOpen>
        <Menu.Trigger>Options</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup radius="large">
              <Menu.Item>Item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    )

    popup = screen.getByRole('menu')
    expect(popup).toHaveAttribute('data-radius', 'large')
    expect(popup).toHaveClass('rounded-shape-lg')
    expect(popup).not.toHaveClass('rounded-shape-xs')
  })
})
