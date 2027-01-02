import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { CountTo } from './index'
import type { CountToHandle } from './index'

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

describe('CountTo', () => {
  it('formats initial value with precision and separator when autoStart is false', () => {
    render(<CountTo from={1234.5} to={5000} precision={2} separator="," autoStart={false} />)
    expect(screen.getByText('1,234.50')).toBeInTheDocument()
  })

  it('animates to target value and invokes onEnd', () => {
    const raf = mockAnimationFrames()
    const onEnd = vi.fn()

    render(<CountTo from={0} to={100} duration={1000} onEnd={onEnd} />)

    act(() => {
      raf.flush(0)
    })
    act(() => {
      raf.flush(500)
    })
    expect(screen.getByText('50')).toBeInTheDocument()

    act(() => {
      raf.flush(1000)
    })
    expect(screen.getByText('100')).toBeInTheDocument()
    expect(onEnd).toHaveBeenCalledTimes(1)
  })

  it('supports imperative start, pause, and reset via ref', () => {
    const raf = mockAnimationFrames()
    const ref = createRef<CountToHandle>()

    render(<CountTo ref={ref} from={0} to={200} duration={1000} autoStart={false} />)
    expect(screen.getByText('0')).toBeInTheDocument()

    act(() => {
      ref.current?.start()
      raf.flush(500)
    })
    expect(screen.getByText('100')).toBeInTheDocument()

    act(() => {
      ref.current?.pause()
      raf.flush(1000)
    })
    expect(screen.getByText('100')).toBeInTheDocument()

    act(() => {
      ref.current?.reset()
    })
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('supports render prop children', () => {
    render(
      <CountTo from={12} to={100} precision={1} autoStart={false}>
        {(value, formatted) => <strong data-testid="custom">{`${value}:${formatted}`}</strong>}
      </CountTo>,
    )

    expect(screen.getByTestId('custom')).toHaveTextContent('12:12.0')
  })

  it('forwards HTML attributes and event handlers to the root span', () => {
    const onClick = vi.fn()
    render(
      <CountTo
        from={42}
        to={100}
        autoStart={false}
        id="revenue-counter"
        data-testid="count-to-root"
        aria-label="Revenue"
        onClick={onClick}
      />,
    )

    const root = screen.getByTestId('count-to-root')
    expect(root).toHaveClass('text-on-surface', 'text-base', 'leading-[inherit]')
    expect(root.tagName).toBe('SPAN')
    expect(root).toHaveAttribute('id', 'revenue-counter')
    expect(root).toHaveAttribute('aria-label', 'Revenue')

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
