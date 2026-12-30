import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { MenuOption, MenuSelect } from './index'
import type { MenuSelectValue } from './index'

describe('MenuSelect', () => {
  it('selects an option in single mode and fires onValueChange / onSelect', () => {
    const onValueChange = vi.fn()
    const onSelect = vi.fn()

    render(
      <MenuSelect
        trigger={<button type="button">Pick</button>}
        onValueChange={onValueChange}
        onSelect={onSelect}
      >
        <MenuOption label="Eat" value="eat" />
        <MenuOption label="Sleep" value="sleep" />
      </MenuSelect>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Pick' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Sleep' }))

    expect(onValueChange).toHaveBeenCalledWith('sleep')
    expect(onSelect).toHaveBeenCalledWith('sleep')
  })

  it('supports multiple selection mode without closing by default', () => {
    function Demo(): ReactNode {
      const [val, setVal] = useState<MenuSelectValue[]>([])
      return (
        <MenuSelect
          multiple
          trigger={<button type="button">{val.join(',') || 'Select'}</button>}
          value={val}
          onValueChange={(next) => setVal(next as MenuSelectValue[])}
        >
          <MenuOption label="A" value="a" />
          <MenuOption label="B" value="b" />
          <MenuOption label="C" value="c" disabled />
        </MenuSelect>
      )
    }

    render(<Demo />)

    fireEvent.click(screen.getByRole('button', { name: 'Select' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'A' }))
    expect(screen.getByRole('menuitem', { name: 'B' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('menuitem', { name: 'B' }))

    expect(screen.getByRole('button', { name: 'a,b' })).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'A' })).toHaveAttribute('data-selected', '')
    expect(screen.getByRole('menuitem', { name: 'C' })).toHaveAttribute('data-disabled', '')
  })

  it('renders shorthand options with scrollable popup', () => {
    const options = Array.from({ length: 12 }, (_, i) => ({
      label: `Option ${i + 1}`,
      value: i + 1,
    }))

    render(
      <MenuSelect
        scrollable
        placement="top-end"
        trigger={<button type="button">Open</button>}
        options={options}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('menu')
    expect(popup).toHaveClass('overflow-y-auto')
    expect(screen.getByRole('menuitem', { name: 'Option 12' })).toBeInTheDocument()
  })

  it('supports radius and elevation props', () => {
    const { rerender } = render(
      <MenuSelect
        trigger={<button type="button">Open</button>}
        options={[{ label: 'A', value: 'a' }]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    let popup = screen.getByRole('menu')
    expect(popup).toHaveClass('rounded-[4px]', 'var-elevation-2')

    rerender(
      <MenuSelect
        open
        radius="large"
        elevation={4}
        trigger={<button type="button">Open</button>}
        options={[{ label: 'A', value: 'a' }]}
      />,
    )
    popup = screen.getByRole('menu')
    expect(popup).toHaveClass('rounded-[8px]', 'var-elevation-4')

    rerender(
      <MenuSelect
        open
        elevation={false}
        trigger={<button type="button">Open</button>}
        options={[{ label: 'A', value: 'a' }]}
      />,
    )
    expect(screen.getByRole('menu')).not.toHaveClass('var-elevation-2')
  })
})
