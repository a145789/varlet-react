import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Tooltip } from './index'

describe('Tooltip', () => {
  it('renders tooltip content when defaultOpen is true', () => {
    render(
      <Tooltip content="Helpful tip" defaultOpen>
        <button type="button">Hover me</button>
      </Tooltip>,
    )

    expect(screen.getByRole('button', { name: 'Hover me' })).toBeInTheDocument()
    expect(screen.getByText('Helpful tip')).toBeInTheDocument()
  })

  it('wraps trigger in a span to avoid nesting buttons inside buttons', () => {
    render(
      <Tooltip content="Nested button check">
        <button type="button">Action</button>
      </Tooltip>,
    )

    const button = screen.getByRole('button', { name: 'Action' })
    expect(button.parentElement?.tagName).toBe('SPAN')
    expect(button.parentElement?.className).toContain('inline-flex')
  })

  it('applies MD3 semantic colors and default inverse-surface color', () => {
    const { rerender } = render(
      <Tooltip content="Default tip" open>
        <span>Target</span>
      </Tooltip>,
    )

    expect(screen.getByText('Default tip')).toHaveClass(
      'bg-inverse-surface',
      'text-tooltip-default-text',
    )

    rerender(
      <Tooltip content="Danger tip" color="danger" open>
        <span>Target</span>
      </Tooltip>,
    )

    expect(screen.getByText('Danger tip')).toHaveClass('bg-danger', 'text-on-danger')
  })

  it('omits the arrow by default, matching Vue Varlet', () => {
    render(
      <Tooltip content="No arrow by default" open classNames={{ arrow: 'slot-arrow' }}>
        <span>Trigger</span>
      </Tooltip>,
    )

    const popup = screen.getByText('No arrow by default')
    expect(popup.querySelector('.slot-arrow')).not.toBeInTheDocument()
    expect(popup.querySelector('.rotate-45')).not.toBeInTheDocument()
  })

  it('supports explicit arrow opt-in and slot classNames overrides', () => {
    const { rerender } = render(
      <Tooltip
        content="With arrow"
        open
        arrow
        className="custom-root-popup"
        classNames={{ popup: 'slot-popup', arrow: 'slot-arrow' }}
      >
        <span>Trigger</span>
      </Tooltip>,
    )

    const popup = screen.getByText('With arrow')
    expect(popup).toHaveClass('custom-root-popup', 'slot-popup')
    const arrow = popup.querySelector('.slot-arrow')
    expect(arrow).toBeInTheDocument()
    expect(arrow).toHaveClass('bg-inverse-surface', 'rotate-45')
    expect(arrow).toHaveAttribute('data-side', 'top')

    rerender(
      <Tooltip
        content="Explicitly without arrow"
        open
        arrow={false}
        classNames={{ arrow: 'slot-arrow' }}
      >
        <span>Trigger</span>
      </Tooltip>,
    )

    expect(
      screen.getByText('Explicitly without arrow').querySelector('.slot-arrow'),
    ).not.toBeInTheDocument()
  })

  it('paints the opt-in arrow with the tooltip semantic color', () => {
    render(
      <Tooltip content="Danger tip" color="danger" arrow open>
        <span>Trigger</span>
      </Tooltip>,
    )

    expect(screen.getByText('Danger tip').querySelector('.rotate-45')).toHaveClass('bg-danger')
  })

  it('opens and closes on focus/blur and fires onOpenChange', async () => {
    const onOpenChange = vi.fn()

    render(
      <Tooltip content="Focus tooltip" delay={0} onOpenChange={onOpenChange}>
        <button type="button">Focusable</button>
      </Tooltip>,
    )

    const trigger = screen.getByRole('button', { name: 'Focusable' }).parentElement!
    fireEvent.focus(trigger)

    expect(await screen.findByText('Focus tooltip')).toBeInTheDocument()
    expect(onOpenChange).toHaveBeenCalledWith(true)

    fireEvent.blur(trigger)

    await waitFor(() => {
      expect(screen.queryByText('Focus tooltip')).not.toBeInTheDocument()
    })
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('stays closed when disabled is true', async () => {
    render(
      <Tooltip content="Disabled tip" disabled delay={0}>
        <button type="button">Disabled trigger</button>
      </Tooltip>,
    )

    const trigger = screen.getByRole('button', { name: 'Disabled trigger' }).parentElement!
    fireEvent.focus(trigger)

    await new Promise((resolve) => setTimeout(resolve, 30))
    expect(screen.queryByText('Disabled tip')).not.toBeInTheDocument()
  })

  it('returns children directly when content is empty', () => {
    render(
      <Tooltip content={null}>
        <button type="button">Plain button</button>
      </Tooltip>,
    )

    const button = screen.getByRole('button', { name: 'Plain button' })
    expect(button.parentElement?.tagName).not.toBe('SPAN')
  })

  it('supports compound subcomponents with inherited arrow color', () => {
    render(
      <Tooltip.Provider delay={0}>
        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger>Open compound</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner side="bottom" sideOffset={10}>
              <Tooltip.Popup color="primary">
                <Tooltip.Arrow data-testid="compound-arrow" />
                Compound content
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>,
    )

    expect(screen.getByText('Compound content')).toHaveClass('bg-primary', 'text-on-primary')
    expect(screen.getByTestId('compound-arrow')).toHaveClass('bg-primary')
  })

  it('forwards HTML attributes and event handlers to flat Tooltip trigger', () => {
    const onMouseEnter = vi.fn()
    render(
      <Tooltip
        content="Forwarded tip"
        id="tip-trigger"
        data-testid="tooltip-trigger"
        aria-label="Info tooltip trigger"
        onMouseEnter={onMouseEnter}
      >
        <button type="button">Hover target</button>
      </Tooltip>,
    )

    const trigger = screen.getByTestId('tooltip-trigger')
    expect(trigger.tagName).toBe('SPAN')
    expect(trigger).toHaveAttribute('id', 'tip-trigger')
    expect(trigger).toHaveAttribute('aria-label', 'Info tooltip trigger')

    fireEvent.mouseEnter(trigger)
    expect(onMouseEnter).toHaveBeenCalledTimes(1)
  })
})
