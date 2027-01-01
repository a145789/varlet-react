import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Avatar, AvatarGroup } from './index'

describe('Avatar', () => {
  it('renders image with default cover fit, normal size, and round shape', () => {
    render(<Avatar src="https://example.com/u.png" alt="Alice" />)
    const img = screen.getByRole('img', { name: 'Alice' })
    const root = img.parentElement

    expect(img).toHaveAttribute('src', 'https://example.com/u.png')
    expect(img).toHaveClass('object-cover')
    expect(root).toHaveClass(
      'size-12',
      'rounded-full',
      'bg-primary',
      'text-avatar-text',
      'transition-[background-color]',
      'duration-250',
    )
  })

  it('supports preset sizes, custom numeric size, square shape, fit, border, and color', () => {
    const { container, rerender } = render(
      <Avatar size="large" round={false} bordered borderColor="#ff0000" color="#123456">
        AB
      </Avatar>,
    )
    const root = container.firstChild as HTMLElement

    expect(root).toHaveClass(
      'size-16',
      'rounded-shape-xs',
      '[border:2px_solid_var(--color-avatar-border)]',
    )
    expect(root).toHaveStyle({ borderColor: '#ff0000', backgroundColor: '#123456' })

    rerender(<Avatar src="https://example.com/u.png" alt="Bob" size={40} fit="contain" />)
    const img = screen.getByRole('img', { name: 'Bob' })
    expect(img).toHaveClass('object-contain')
    expect(img.parentElement).toHaveStyle({ width: '40px', height: '40px' })
  })

  it('falls back to children, fallback prop, alt initial, or default SVG icon when image errors', () => {
    const onError = vi.fn()
    const onLoad = vi.fn()
    const { rerender, container } = render(
      <Avatar
        src="https://example.com/broken.png"
        alt="Alice"
        fallback="FB"
        onError={onError}
        onLoad={onLoad}
      />,
    )

    const img = screen.getByRole('img', { name: 'Alice' })
    fireEvent.load(img)
    expect(onLoad).toHaveBeenCalledTimes(1)

    fireEvent.error(img)
    expect(onError).toHaveBeenCalledTimes(1)
    expect(screen.getByText('FB')).toBeInTheDocument()

    // Changing src retries image loading
    rerender(<Avatar src="https://example.com/valid.png" alt="Alice" fallback="FB" />)
    expect(screen.getByRole('img', { name: 'Alice' })).toHaveAttribute(
      'src',
      'https://example.com/valid.png',
    )

    rerender(<Avatar alt="charlie" />)
    expect(screen.getByText('C')).toBeInTheDocument()

    rerender(<Avatar />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('forwards native React 19 ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Avatar ref={ref}>U</Avatar>)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('defers image loading until entering view when lazy is enabled', () => {
    let observerCallback: IntersectionObserverCallback | null = null
    const disconnect = vi.fn()
    const observe = vi.fn()

    const OriginalIntersectionObserver = globalThis.IntersectionObserver
    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        observerCallback = cb
      }
      observe = observe
      disconnect = disconnect
      unobserve = vi.fn()
      takeRecords = vi.fn(() => [])
      root = null
      rootMargin = ''
      thresholds = []
    }
    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver

    try {
      const ref = createRef<HTMLDivElement>()
      render(<Avatar ref={ref} lazy src="https://example.com/lazy.png" alt="Lazy User" />)

      expect(ref.current).toHaveAttribute('data-lazy', '')
      expect(observe).toHaveBeenCalledWith(ref.current)
      expect(screen.queryByRole('img')).not.toBeInTheDocument()

      act(() => {
        observerCallback?.(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          {} as IntersectionObserver,
        )
      })

      const img = screen.getByRole('img', { name: 'Lazy User' })
      expect(img).toHaveAttribute('src', 'https://example.com/lazy.png')
      expect(disconnect).toHaveBeenCalled()
    } finally {
      globalThis.IntersectionObserver = OriginalIntersectionObserver
    }
  })
})

describe('AvatarGroup', () => {
  it('cascades size via context and applies horizontal overlap offset', () => {
    const { container } = render(
      <AvatarGroup size="small" offset={-8}>
        <Avatar>A</Avatar>
        <Avatar>B</Avatar>
        <Avatar>C</Avatar>
      </AvatarGroup>,
    )

    const avatarA = screen.getByText('A').parentElement
    const avatarB = screen.getByText('B').parentElement

    expect(avatarA).toHaveClass('size-9')
    expect(avatarB).toHaveClass('size-9')

    const group = container.firstChild as HTMLElement
    expect(group.children).toHaveLength(3)
    expect(group.children[1]).toHaveStyle({ marginLeft: '-8px' })
  })

  it('supports vertical stacking and max overflow badge', () => {
    const { container } = render(
      <AvatarGroup vertical offset={-6} max={2}>
        <Avatar>1</Avatar>
        <Avatar>2</Avatar>
        <Avatar>3</Avatar>
        <Avatar>4</Avatar>
      </AvatarGroup>,
    )

    const group = container.firstChild as HTMLElement
    expect(group).toHaveAttribute('data-vertical', '')
    expect(group).toHaveClass('flex-col')
    expect(group.children[1]).toHaveStyle({ marginTop: '-6px' })
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.queryByText('3')).not.toBeInTheDocument()
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('forwards native React 19 ref on AvatarGroup', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <AvatarGroup ref={ref}>
        <Avatar>A</Avatar>
      </AvatarGroup>,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('applies hoverable hover styles', () => {
    const { rerender } = render(<Avatar hoverable>A</Avatar>)
    const avatar = screen.getByText('A').parentElement as HTMLElement
    expect(avatar).toHaveClass(
      'transition-[transform]',
      'duration-200',
      'hover:[transform:scale(1.1)]',
      'cursor-pointer',
    )

    rerender(<Avatar>A</Avatar>)
    expect(avatar).not.toHaveClass('hover:[transform:scale(1.1)]')
  })

  it('auto-scales overflowing text content to fit inside the avatar width', () => {
    const { rerender } = render(<Avatar>VARLET</Avatar>)
    const textEl = screen.getByText('VARLET')
    const avatarEl = textEl.parentElement as HTMLElement

    Object.defineProperty(avatarEl, 'clientWidth', { configurable: true, value: 48 })
    Object.defineProperty(avatarEl, 'offsetWidth', { configurable: true, value: 48 })
    Object.defineProperty(textEl, 'offsetWidth', { configurable: true, value: 96 })

    rerender(<Avatar>VARLET UI</Avatar>)
    expect(textEl.style.transform).toBe('scale(0.5)')

    Object.defineProperty(textEl, 'offsetWidth', { configurable: true, value: 24 })
    rerender(<Avatar>A</Avatar>)
    expect(textEl.style.transform).toBe('')

    Object.defineProperty(avatarEl, 'clientWidth', { configurable: true, value: 0 })
    Object.defineProperty(avatarEl, 'offsetWidth', { configurable: true, value: 0 })
    Object.defineProperty(textEl, 'offsetWidth', { configurable: true, value: 0 })
    rerender(<Avatar>ZERO</Avatar>)
    expect(textEl.style.transform).toBe('')
  })
})
