import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Tabs } from './index'

describe('Tabs', () => {
  it('switches panels in uncontrolled mode and exposes active tab attributes', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs.Root defaultValue="overview" onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="details">Details</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="overview">Overview content</Tabs.Panel>
        <Tabs.Panel value="details">Details content</Tabs.Panel>
      </Tabs.Root>,
    )

    const overviewTab = screen.getByRole('tab', { name: 'Overview' })
    const detailsTab = screen.getByRole('tab', { name: 'Details' })

    expect(overviewTab).toHaveAttribute('aria-selected', 'true')
    expect(overviewTab).toHaveAttribute('data-active', '')
    expect(screen.getByText('Overview content')).toBeInTheDocument()
    expect(screen.queryByText('Details content')).not.toBeInTheDocument()

    fireEvent.click(detailsTab)
    expect(detailsTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Details content')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenCalledWith('details')
  })

  it('supports controlled value updates', () => {
    function Controlled(): ReactNode {
      const [value, setValue] = useState<string | number>('one')
      return (
        <Tabs.Root value={value} onValueChange={setValue}>
          <Tabs.List>
            <Tabs.Tab value="one">One</Tabs.Tab>
            <Tabs.Tab value="two">Two</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="one">Panel One</Tabs.Panel>
          <Tabs.Panel value="two">Panel Two</Tabs.Panel>
        </Tabs.Root>
      )
    }

    render(<Controlled />)
    expect(screen.getByText('Panel One')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: 'Two' }))
    expect(screen.getByText('Panel Two')).toBeInTheDocument()
  })

  it('applies MD3 variant, color, and vertical orientation styling via context', () => {
    render(
      <Tabs.Root defaultValue="a" orientation="vertical" variant="secondary" color="success">
        <Tabs.List>
          <Tabs.Tab value="a" icon={<svg data-testid="icon-a" />}>
            Alpha
          </Tabs.Tab>
          <Tabs.Tab value="b" disabled>
            Beta
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="a">Alpha panel</Tabs.Panel>
      </Tabs.Root>,
    )

    const alphaTab = screen.getByRole('tab', { name: 'Alpha' })
    const betaTab = screen.getByRole('tab', { name: 'Beta' })

    expect(alphaTab).toHaveClass('flex-row', 'data-[active]:text-on-surface')
    expect(screen.getByTestId('icon-a')).toBeInTheDocument()
    expect(betaTab).toHaveAttribute('aria-disabled', 'true')
    expect(betaTab).toHaveAttribute('data-disabled', '')
    fireEvent.click(betaTab)
    expect(alphaTab).toHaveAttribute('aria-selected', 'true')
    expect(alphaTab.closest('[role="tablist"]')).toHaveClass('flex-col', 'border-r')
  })

  it('supports keepMounted panels and native React 19 refs', () => {
    const rootRef = createRef<HTMLDivElement>()
    const tabRef = createRef<HTMLButtonElement>()
    const panelRef = createRef<HTMLDivElement>()

    render(
      <Tabs.Root ref={rootRef} defaultValue="a">
        <Tabs.List>
          <Tabs.Tab ref={tabRef} value="a">
            A
          </Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel ref={panelRef} value="a">
          Content A
        </Tabs.Panel>
        <Tabs.Panel value="b" keepMounted>
          Content B
        </Tabs.Panel>
      </Tabs.Root>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(tabRef.current).toBeInstanceOf(HTMLButtonElement)
    expect(panelRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('Content B')).toBeInTheDocument()
  })

  it('supports short pill indicator mode', () => {
    const { container } = render(
      <Tabs.Root defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator short />
        </Tabs.List>
      </Tabs.Root>,
    )
    const indicator = container.querySelector('[data-short]')
    expect(indicator).toBeInTheDocument()
    expect(indicator).toHaveClass('bg-transparent', 'h-[3px]')
    expect(indicator?.firstElementChild).toHaveClass('w-8', 'bg-primary')
  })

  it('supports indicatorVariant="short" and indicatorPosition="reverse" on Tabs.Root', () => {
    const { container, rerender } = render(
      <Tabs.Root defaultValue="a" indicatorVariant="short" indicatorPosition="reverse">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    let list = screen.getByRole('tablist')
    let indicator = container.querySelector('[data-short]')
    expect(list).toHaveClass('border-t')
    expect(indicator).toBeInTheDocument()
    expect(indicator).toHaveAttribute('data-indicator-position', 'reverse')
    expect(indicator).toHaveAttribute('data-indicator-variant', 'short')
    expect(indicator).toHaveClass('top-0', 'bg-transparent', 'h-[3px]')
    expect(indicator?.firstElementChild).toHaveClass('w-8', 'rounded-b-[3px]', 'bg-primary')

    rerender(
      <Tabs.Root
        defaultValue="a"
        orientation="vertical"
        indicatorVariant="short"
        indicatorPosition="reverse"
      >
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    list = screen.getByRole('tablist')
    indicator = container.querySelector('[data-short]')
    expect(list).toHaveClass('border-l')
    expect(indicator).toHaveClass('left-0', 'bg-transparent', 'w-[3px]')
    expect(indicator?.firstElementChild).toHaveClass('h-8', 'rounded-r-[3px]', 'bg-primary')

    rerender(
      <Tabs.Root defaultValue="a" indicatorVariant="short" indicatorPosition="normal">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Indicator short={false} />
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(container.querySelector('[data-short]')).not.toBeInTheDocument()
    expect(container.querySelector('[data-indicator-variant="full"]')).toHaveClass('bg-primary')
  })
})
