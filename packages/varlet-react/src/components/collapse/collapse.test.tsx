import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Collapse } from './index'
import type { CollapseHandle, CollapseValue } from './index'

describe('Collapse', () => {
  it('toggles multiple panels by default in uncontrolled mode', () => {
    const onValueChange = vi.fn()
    render(
      <Collapse.Root defaultValue={['one']} onValueChange={onValueChange}>
        <Collapse.Item value="one">
          <Collapse.Trigger>Section One</Collapse.Trigger>
          <Collapse.Panel>Content One</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="two">
          <Collapse.Trigger>Section Two</Collapse.Trigger>
          <Collapse.Panel>Content Two</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    const triggerOne = screen.getByRole('button', { name: 'Section One' })
    const triggerTwo = screen.getByRole('button', { name: 'Section Two' })

    expect(triggerOne).toHaveAttribute('aria-expanded', 'true')
    expect(triggerTwo).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Content One')).toBeInTheDocument()
    expect(screen.queryByText('Content Two')).not.toBeInTheDocument()

    fireEvent.click(triggerTwo)
    expect(triggerOne).toHaveAttribute('aria-expanded', 'true')
    expect(triggerTwo).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Content Two')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenCalledWith(['one', 'two'])
  })

  it('supports single-item accordion mode when multiple is false', () => {
    render(
      <Collapse.Root multiple={false} defaultValue={['one']}>
        <Collapse.Item value="one">
          <Collapse.Trigger>First</Collapse.Trigger>
          <Collapse.Panel>First Body</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="two">
          <Collapse.Trigger>Second</Collapse.Trigger>
          <Collapse.Panel>Second Body</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    const first = screen.getByRole('button', { name: 'First' })
    const second = screen.getByRole('button', { name: 'Second' })

    expect(first).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })

  it('supports controlled value updates', () => {
    function Controlled(): ReactNode {
      const [value, setValue] = useState<CollapseValue[]>(['a'])
      return (
        <Collapse.Root value={value} onValueChange={setValue}>
          <Collapse.Item value="a">
            <Collapse.Trigger>Item A</Collapse.Trigger>
            <Collapse.Panel>Body A</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="b">
            <Collapse.Trigger>Item B</Collapse.Trigger>
            <Collapse.Panel>Body B</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      )
    }

    render(<Controlled />)
    expect(screen.getByText('Body A')).toBeInTheDocument()
    expect(screen.queryByText('Body B')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Item B' }))
    expect(screen.getByText('Body A')).toBeInTheDocument()
    expect(screen.getByText('Body B')).toBeInTheDocument()
  })

  it('respects disabled on root and individual items', () => {
    render(
      <Collapse.Root disabled>
        <Collapse.Item value="a">
          <Collapse.Trigger>Root Disabled</Collapse.Trigger>
          <Collapse.Panel>Hidden</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    const rootTrigger = screen.getByRole('button', { name: 'Root Disabled' })
    expect(rootTrigger).toHaveAttribute('data-disabled', '')
    expect(rootTrigger).toHaveClass('data-[disabled]:text-collapse-disable')
    expect(rootTrigger).not.toHaveClass('focus-visible:ring-2')
    fireEvent.click(rootTrigger)
    expect(rootTrigger).toHaveAttribute('aria-expanded', 'false')

    render(
      <Collapse.Root>
        <Collapse.Item value="b" disabled>
          <Collapse.Trigger>Item Disabled</Collapse.Trigger>
          <Collapse.Panel>Hidden Item</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    const itemTrigger = screen.getByRole('button', { name: 'Item Disabled' })
    expect(itemTrigger).toHaveAttribute('data-disabled', '')
    fireEvent.click(itemTrigger)
    expect(itemTrigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('supports elevation, divider, custom icon, hideArrow, keepMounted, and native refs', () => {
    const rootRef = createRef<HTMLDivElement>()
    const itemRef = createRef<HTMLDivElement>()
    const triggerRef = createRef<HTMLButtonElement>()
    const panelRef = createRef<HTMLDivElement>()

    render(
      <Collapse.Root ref={rootRef} elevation={3} divider={false}>
        <Collapse.Item ref={itemRef} value="a">
          <Collapse.Trigger ref={triggerRef} icon={<svg data-testid="custom-icon" />} hideArrow>
            Heading
          </Collapse.Trigger>
          <Collapse.Panel ref={panelRef} keepMounted>
            Kept Mounted Body
          </Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(rootRef.current).toHaveClass('shadow-elevation-3')
    expect(rootRef.current).not.toHaveClass('divide-y')
    expect(itemRef.current).toBeInstanceOf(HTMLDivElement)
    expect(triggerRef.current).toBeInstanceOf(HTMLButtonElement)
    expect(panelRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
    expect(triggerRef.current?.querySelectorAll('svg')).toHaveLength(1)
    expect(screen.getByText('Kept Mounted Body')).toBeInTheDocument()
  })

  it('applies default elevation level 2 and divider', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Collapse.Root ref={rootRef}>
        <Collapse.Item value="a">
          <Collapse.Trigger>Title</Collapse.Trigger>
          <Collapse.Panel>Body</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    expect(rootRef.current).toHaveClass(
      'shadow-elevation-2',
      'divide-y',
      'rounded-none',
      'bg-collapse-background',
      'text-collapse-text',
    )
    expect(rootRef.current).not.toHaveClass('rounded-xl')
    const trigger = screen.getByRole('button', { name: 'Title' })
    expect(trigger).toHaveClass(
      'text-collapse-text',
      'px-3',
      'py-2.5',
      'text-base',
      'data-[disabled]:text-collapse-disable',
    )
    fireEvent.click(trigger)
    const panel = screen.getByText('Body').parentElement
    expect(panel).toHaveClass('text-collapse-text', 'text-sm')
    expect(screen.getByText('Body')).toHaveClass('px-3', 'pb-2.5', 'pt-0')
  })

  it('supports offset separation classes and defaults offset to true', () => {
    const rootRef = createRef<HTMLDivElement>()
    const itemRef = createRef<HTMLDivElement>()
    const { rerender } = render(
      <Collapse.Root ref={rootRef}>
        <Collapse.Item ref={itemRef} value="a">
          <Collapse.Trigger>Title</Collapse.Trigger>
          <Collapse.Panel>Body</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    expect(rootRef.current).toHaveAttribute('data-offset', '')
    expect(itemRef.current?.className).toContain('mt-4')

    rerender(
      <Collapse.Root ref={rootRef} offset={false}>
        <Collapse.Item ref={itemRef} value="a">
          <Collapse.Trigger>Title</Collapse.Trigger>
          <Collapse.Panel>Body</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    expect(rootRef.current).not.toHaveAttribute('data-offset')
    expect(itemRef.current?.className).not.toContain('mt-4')
  })

  it('exposes CollapseHandle toggleAll via actionsRef with expand/inverse/skipDisabled while preserving ref', () => {
    const rootRef = createRef<HTMLDivElement>()
    const actionsRef = createRef<CollapseHandle>()

    render(
      <Collapse.Root ref={rootRef} actionsRef={actionsRef} defaultValue={['one']}>
        <Collapse.Item value="one">
          <Collapse.Trigger>One</Collapse.Trigger>
          <Collapse.Panel>Body One</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="two">
          <Collapse.Trigger>Two</Collapse.Trigger>
          <Collapse.Panel>Body Two</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="three" disabled>
          <Collapse.Trigger>Three</Collapse.Trigger>
          <Collapse.Panel>Body Three</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)

    act(() => {
      actionsRef.current?.toggleAll({ expand: true, skipDisabled: true })
    })
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Three' })).toHaveAttribute('aria-expanded', 'false')

    act(() => {
      actionsRef.current?.toggleAll({ expand: 'inverse', skipDisabled: true })
    })
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'Three' })).toHaveAttribute('aria-expanded', 'false')

    act(() => {
      actionsRef.current?.toggleAll({ expand: true })
    })
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Three' })).toHaveAttribute('aria-expanded', 'true')

    act(() => {
      actionsRef.current?.toggleAll({ expand: false, skipDisabled: true })
    })
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'Three' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('ignores toggleAll in single-item accordion mode', () => {
    const actionsRef = createRef<CollapseHandle>()
    const onValueChange = vi.fn()

    render(
      <Collapse.Root
        multiple={false}
        actionsRef={actionsRef}
        defaultValue={['one']}
        onValueChange={onValueChange}
      >
        <Collapse.Item value="one">
          <Collapse.Trigger>One</Collapse.Trigger>
          <Collapse.Panel>Body One</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="two">
          <Collapse.Trigger>Two</Collapse.Trigger>
          <Collapse.Panel>Body Two</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    act(() => {
      actionsRef.current?.toggleAll({ expand: true })
    })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('forwards HTMLAttributes ...rest to Root, Item, Trigger, and Panel', () => {
    render(
      <Collapse.Root data-testid="c-root" aria-label="FAQ">
        <Collapse.Item value="a" data-testid="c-item" title="Item title">
          <Collapse.Trigger data-testid="c-trigger" aria-describedby="desc">
            Question
          </Collapse.Trigger>
          <Collapse.Panel keepMounted data-testid="c-panel" role="region">
            Answer
          </Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>,
    )

    expect(screen.getByTestId('c-root')).toHaveAttribute('aria-label', 'FAQ')
    expect(screen.getByTestId('c-item')).toHaveAttribute('title', 'Item title')
    expect(screen.getByTestId('c-trigger')).toHaveAttribute('aria-describedby', 'desc')
    expect(screen.getByTestId('c-panel')).toHaveAttribute('role', 'region')
    const arrowSpan = screen.getByTestId('c-trigger').querySelector('span[aria-hidden="true"]')
    expect(arrowSpan).toHaveClass('group-data-[panel-open]/trigger:-rotate-180')
  })

  it('keeps the trigger ripple running when toggling rerenders with a new ref', () => {
    function Controlled(): ReactNode {
      const [value, setValue] = useState<CollapseValue[]>([])
      const marker = value.length
      return (
        <Collapse.Root value={value} onValueChange={setValue}>
          <Collapse.Item value="a">
            <Collapse.Trigger ref={() => void marker}>Ripple</Collapse.Trigger>
            <Collapse.Panel>Body</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      )
    }

    render(<Controlled />)
    const trigger = screen.getByRole('button', { name: 'Ripple' })

    fireEvent.pointerDown(trigger, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    const wave = trigger.querySelector('.var-ripple-wave')
    expect(wave).toBeInTheDocument()

    fireEvent.pointerUp(window)
    fireEvent.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger.querySelector('.var-ripple-wave')).toBe(wave)
  })
})
