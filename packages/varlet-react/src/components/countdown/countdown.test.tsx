import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Countdown } from './index'
import type { CountdownHandle } from './index'

afterEach(() => {
  vi.restoreAllMocks()
})

function mockAnimationFrames(): {
  flush: (timestamp: number) => void
} {
  let queue: FrameRequestCallback[] = []
  let nextId = 1

  vi.spyOn(performance, 'now').mockReturnValue(0)
  vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((cb) => {
    queue.push(cb)
    return nextId++
  })
  vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {
    queue = []
  })

  return {
    flush(timestamp: number): void {
      vi.spyOn(performance, 'now').mockReturnValue(timestamp)
      const current = queue
      queue = []
      for (const cb of current) {
        cb(timestamp)
      }
    },
  }
}

describe('Countdown', () => {
  it('formats initial time across DD/HH/mm/ss/SSS tokens', () => {
    const time = (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000 + 678
    render(<Countdown time={time} format="DD HH:mm:ss:SSS" autoStart={false} />)
    expect(screen.getByText('02 03:04:05:678')).toBeInTheDocument()
  })

  it('counts down using requestAnimationFrame and triggers onChange/onEnd', () => {
    const raf = mockAnimationFrames()
    const onChange = vi.fn()
    const onEnd = vi.fn()

    render(<Countdown time={3000} format="ss" onChange={onChange} onEnd={onEnd} />)

    act(() => {
      raf.flush(0)
    })
    act(() => {
      raf.flush(1000)
    })
    expect(screen.getByText('02')).toBeInTheDocument()
    expect(onChange).toHaveBeenCalled()

    act(() => {
      raf.flush(3000)
    })
    expect(screen.getByText('00')).toBeInTheDocument()
    expect(onEnd).toHaveBeenCalledTimes(1)
  })

  it('supports imperative start, pause, and reset via ref', () => {
    const raf = mockAnimationFrames()
    const ref = createRef<CountdownHandle>()

    render(<Countdown ref={ref} time={5000} format="ss" autoStart={false} />)
    expect(screen.getByText('05')).toBeInTheDocument()

    act(() => {
      ref.current?.start()
      raf.flush(2000)
    })
    expect(screen.getByText('03')).toBeInTheDocument()

    act(() => {
      ref.current?.pause()
      raf.flush(4000)
    })
    expect(screen.getByText('03')).toBeInTheDocument()

    act(() => {
      ref.current?.reset()
    })
    expect(screen.getByText('05')).toBeInTheDocument()
  })

  it('supports render prop children', () => {
    render(
      <Countdown time={3661000} autoStart={false}>
        {({ hours, minutes, seconds, formatted }) => (
          <div data-testid="custom">{`${hours}h ${minutes}m ${seconds}s (${formatted})`}</div>
        )}
      </Countdown>,
    )

    expect(screen.getByTestId('custom')).toHaveTextContent('1h 1m 1s (01:01:01)')
  })

  it('forwards HTML attributes and event handlers to the root span', () => {
    const onClick = vi.fn()
    render(
      <Countdown
        time={5000}
        autoStart={false}
        id="sale-timer"
        data-testid="countdown-root"
        aria-label="Remaining time"
        onClick={onClick}
      />,
    )

    const root = screen.getByTestId('countdown-root')
    expect(root).toHaveClass('text-on-surface', 'text-base', 'leading-[inherit]')
    expect(root.tagName).toBe('SPAN')
    expect(root).toHaveAttribute('id', 'sale-timer')
    expect(root).toHaveAttribute('aria-label', 'Remaining time')

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
