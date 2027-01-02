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
    expect(screen.getByRole('menuitem', { name: 'Sleep' })).toHaveClass(
      'text-on-surface-ink',
      'h-9.5',
      'px-3',
    )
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
    const selectedA = screen.getByRole('menuitem', { name: 'A' })
    expect(selectedA).toHaveAttribute('data-selected', '')
    expect(selectedA).toHaveClass('data-[selected]:text-primary')
    expect(selectedA.querySelector('[data-option-cover]')).toHaveClass(
      'bg-primary',
      'opacity-0',
      'group-data-[selected]/option:opacity-20',
    )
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
    expect(popup).toHaveClass('rounded-shape-xs', 'shadow-elevation-3')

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
    expect(popup).toHaveClass('rounded-shape-lg', 'shadow-elevation-4')

    rerender(
      <MenuSelect
        open
        elevation={false}
        trigger={<button type="button">Open</button>}
        options={[{ label: 'A', value: 'a' }]}
      />,
    )
    expect(screen.getByRole('menu')).not.toHaveClass('shadow-elevation-3')
  })

  it('applies option size presets and arrow padding', () => {
    const { rerender } = render(
      <MenuSelect
        open
        size="mini"
        trigger={<button type="button">Open</button>}
        options={[{ label: 'A', value: 'a' }]}
      />,
    )
    expect(screen.getByRole('menuitem', { name: 'A' })).toHaveClass(
      'h-6',
      'text-2xs',
      'leading-[inherit]',
    )

    rerender(
      <MenuSelect
        open
        size="large"
        trigger={<button type="button">Open</button>}
        options={[{ label: 'More', value: 'more', children: [{ label: 'Sub', value: 'sub' }] }]}
      />,
    )
    expect(screen.getByRole('menuitem', { name: /More/ })).toHaveClass(
      'h-11.5',
      'text-base',
      'leading-[inherit]',
      'pr-0',
    )
  })

  it('supports nested submenu options via children and forwards HTMLAttributes', async () => {
    const onValueChange = vi.fn()
    const onOptionClick = vi.fn()

    render(
      <MenuSelect
        data-testid="menu-popup"
        aria-label="Actions menu"
        trigger={<button type="button">Nested</button>}
        onValueChange={onValueChange}
        options={[
          { label: 'Root Item', value: 'root' },
          {
            label: 'More',
            value: 'more',
            children: [
              { label: 'Sub One', value: 'sub-1' },
              { label: 'Sub Two', value: 'sub-2' },
            ],
          },
        ]}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Nested' }))
    const popup = screen.getByTestId('menu-popup')
    expect(popup).toHaveAttribute('aria-label', 'Actions menu')

    const submenuTrigger = screen.getByRole('menuitem', { name: /More/ })
    expect(submenuTrigger).toHaveAttribute('data-has-children', '')

    fireEvent.keyDown(submenuTrigger, { key: 'ArrowRight' })
    const subItem = await screen.findByRole('menuitem', { name: 'Sub Two' })
    fireEvent.click(subItem)
    expect(onValueChange).toHaveBeenCalledWith('sub-2')

    render(
      <MenuSelect open trigger={<button type="button">Direct</button>}>
        <MenuOption
          label="Custom"
          value="custom"
          data-testid="custom-option"
          aria-describedby="hint"
          onClick={onOptionClick}
        />
      </MenuSelect>,
    )

    const customOption = screen.getByTestId('custom-option')
    expect(customOption).toHaveAttribute('aria-describedby', 'hint')
    fireEvent.click(customOption)
    expect(onOptionClick).toHaveBeenCalledTimes(1)
  })
})
