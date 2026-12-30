import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Image } from './index'

describe('Image', () => {
  const originalIntersectionObserver = globalThis.IntersectionObserver

  afterEach(() => {
    globalThis.IntersectionObserver = originalIntersectionObserver
    vi.restoreAllMocks()
  })

  it('renders img with dimensions, radius, fit, block mode, and forwards ref to img', () => {
    const ref = createRef<HTMLImageElement>()
    render(
      <Image
        ref={ref}
        src="https://example.com/photo.png"
        alt="Sample"
        width={120}
        height="80px"
        radius={12}
        fit="cover"
        block={false}
        className="root-extra"
        classNames={{ root: 'root-slot', img: 'img-slot' }}
      />,
    )

    const img = screen.getByRole('img', { name: 'Sample' })
    const root = img.parentElement as HTMLElement

    expect(ref.current).toBe(img)
    expect(img).toHaveAttribute('src', 'https://example.com/photo.png')
    expect(img).toHaveClass('object-cover', 'img-slot')
    expect(root).toHaveClass('inline-block', 'root-slot', 'root-extra')
    expect(root).toHaveStyle({ width: '120px', height: '80px', borderRadius: '12px' })
  })

  it('shows loadingSlot until loaded and errorSlot on failure', () => {
    const onLoad = vi.fn()
    const onError = vi.fn()
    const { rerender } = render(
      <Image
        src="https://example.com/slow.png"
        alt="Slow"
        loadingSlot={<span>Loading...</span>}
        errorSlot={<span>Failed</span>}
        onLoad={onLoad}
        onError={onError}
      />,
    )

    expect(screen.getByText('Loading...')).toBeInTheDocument()
    const img = screen.getByRole('img', { name: 'Slow' })
    expect(img).toHaveClass('opacity-0')

    fireEvent.load(img)
    expect(onLoad).toHaveBeenCalledTimes(1)
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
    expect(img).toHaveClass('opacity-100')

    fireEvent.error(img)
    expect(onError).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Failed')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()

    // Switching src clears previous error state
    rerender(
      <Image
        src="https://example.com/retry.png"
        alt="Retry"
        loadingSlot={<span>Loading...</span>}
        errorSlot={<span>Failed</span>}
      />,
    )
    expect(screen.queryByText('Failed')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Retry' })).toBeInTheDocument()
  })

  it('defers loading until entering viewport when lazy is true', () => {
    let observerCallback: IntersectionObserverCallback | undefined
    const disconnect = vi.fn()

    class MockIntersectionObserver implements IntersectionObserver {
      readonly root = null
      readonly rootMargin = ''
      readonly scrollMargin = ''
      readonly thresholds = []

      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {
        disconnect()
      }
      takeRecords(): IntersectionObserverEntry[] {
        return []
      }
    }

    globalThis.IntersectionObserver = MockIntersectionObserver

    render(<Image src="https://example.com/lazy.png" alt="Lazy" lazy />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()

    act(() => {
      observerCallback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
    })

    const img = screen.getByRole('img', { name: 'Lazy' })
    expect(img).toHaveAttribute('loading', 'lazy')
    expect(img).toHaveAttribute('src', 'https://example.com/lazy.png')
    expect(disconnect).toHaveBeenCalledTimes(1)
  })

  it('falls back to loading immediately when IntersectionObserver is unavailable', async () => {
    // @ts-expect-error simulating legacy environment without IntersectionObserver
    globalThis.IntersectionObserver = undefined

    render(<Image src="https://example.com/fallback.png" alt="Fallback" lazy />)

    await waitFor(() => {
      expect(screen.getByRole('img', { name: 'Fallback' })).toHaveAttribute(
        'src',
        'https://example.com/fallback.png',
      )
    })
  })

  it('attaches ripple wave on pointerdown when ripple is enabled', () => {
    render(<Image src="https://example.com/ripple.png" alt="Ripple" ripple />)
    const root = screen.getByRole('img', { name: 'Ripple' }).parentElement as HTMLElement

    fireEvent.pointerDown(root, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(root.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })

  it('applies object-position via the position prop', () => {
    render(<Image src="https://example.com/position.png" alt="Positioned" position="top left" />)
    expect(screen.getByRole('img', { name: 'Positioned' })).toHaveStyle({
      objectPosition: 'top left',
    })
  })
})
