import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { TreeMenu } from './index'
import type { TreeMenuItem } from './index'

const sampleItems: TreeMenuItem[] = [
  { key: 'overview', label: 'Overview' },
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'dialog', label: 'Dialog', disabled: true },
    ],
  },
  {
    key: 'guides',
    label: 'Guides',
    children: [{ key: 'theme', label: 'Theming' }],
  },
  { key: 'div-1', type: 'divider' },
  {
    key: 'grp',
    type: 'group',
    label: 'Meta',
    children: [{ key: 'about', label: 'About' }],
  },
]

describe('TreeMenu', () => {
  it('toggles branches and selects leaf items in uncontrolled mode', () => {
    const onValueChange = vi.fn()
    const onExpandedKeysChange = vi.fn()

    render(
      <TreeMenu
        items={sampleItems}
        defaultValue="overview"
        defaultExpandedKeys={['components']}
        onValueChange={onValueChange}
        onExpandedKeysChange={onExpandedKeysChange}
      />,
    )

    expect(screen.getByRole('button', { name: 'Overview' })).toHaveAttribute('data-active', '')
    expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Button' }))
    expect(onValueChange).toHaveBeenCalledWith('button', { key: 'button', label: 'Button' })
    expect(screen.getByRole('button', { name: 'Button' })).toHaveAttribute('data-active', '')
    expect(screen.getByRole('button', { name: 'Button' })).toHaveClass(
      'bg-info-container/72',
      'text-on-info-container',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Dialog' }))
    expect(onValueChange).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Components' }))
    expect(onExpandedKeysChange).toHaveBeenCalledWith([])
    expect(screen.getByRole('button', { name: 'Components' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('supports accordion mode, indentation, border, dividers, groups, and ref', () => {
    const ref = createRef<HTMLElement>()
    const onExpandedKeysChange = vi.fn()

    render(
      <TreeMenu
        ref={ref}
        items={sampleItems}
        accordion
        border
        indent={24}
        defaultExpandedKeys={['components']}
        onExpandedKeysChange={onExpandedKeysChange}
      />,
    )

    expect(ref.current).toHaveClass('border-r', 'border-outline-variant')
    expect(ref.current).not.toHaveClass('rounded-2xl')
    const overviewButton = screen.getByRole('button', { name: 'Overview' })
    expect(overviewButton).toHaveClass(
      'rounded-shape-2xl',
      'hover:bg-state-hover',
      'active:bg-state-pressed',
    )
    const separator = screen.getByRole('separator')
    expect(separator).toBeInTheDocument()
    expect(separator).toHaveClass('bg-on-surface/12')
    expect(separator).not.toHaveClass('bg-outline-variant')
    expect(screen.getByText('Meta')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Button' })).toHaveStyle({ paddingLeft: '36px' })

    fireEvent.click(screen.getByRole('button', { name: 'Guides' }))
    expect(onExpandedKeysChange).toHaveBeenCalledWith(['guides'])
  })

  it('respects controlled value and expandedKeys props', () => {
    const onExpandedKeysChange = vi.fn()

    render(
      <TreeMenu
        items={sampleItems}
        value="button"
        expandedKeys={['components']}
        onExpandedKeysChange={onExpandedKeysChange}
      />,
    )

    expect(screen.getByRole('button', { name: 'Button' })).toHaveAttribute('data-active', '')
    fireEvent.click(screen.getByRole('button', { name: 'Guides' }))
    expect(onExpandedKeysChange).toHaveBeenCalledWith(['components', 'guides'])
    expect(screen.getByRole('button', { name: 'Guides' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('attaches ripple only when ripple prop is true', () => {
    const { rerender } = render(<TreeMenu items={sampleItems} />)
    const overviewBtn = screen.getByRole('button', { name: 'Overview' })
    expect(overviewBtn).not.toHaveAttribute('data-ripple')

    fireEvent.pointerDown(overviewBtn, { button: 0, pointerType: 'mouse' })
    expect(overviewBtn.querySelector('.var-ripple-wave')).not.toBeInTheDocument()

    rerender(<TreeMenu items={sampleItems} ripple />)
    expect(overviewBtn).toHaveAttribute('data-ripple', '')
    fireEvent.pointerDown(overviewBtn, { button: 0, pointerType: 'mouse' })
    expect(overviewBtn.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })
})
