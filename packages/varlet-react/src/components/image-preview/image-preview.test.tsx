import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider'
import { ImagePreview, imagePreview } from './index'

const SAMPLE_IMAGES = [
  'https://example.com/1.jpg',
  'https://example.com/2.jpg',
  'https://example.com/3.jpg',
]

describe('ImagePreview', () => {
  afterEach(() => {
    act(() => {
      imagePreview.resetDefaultOptions()
      imagePreview.close()
    })
    vi.useRealTimers()
  })

  it('renders indicator, navigation buttons, and close button when open', () => {
    const onOpenChange = vi.fn()
    const onChange = vi.fn()
    render(
      <ImagePreview
        open
        images={SAMPLE_IMAGES}
        closeable
        onOpenChange={onOpenChange}
        onChange={onChange}
      />,
    )

    expect(screen.getByRole('dialog', { name: 'Image preview' })).toBeInTheDocument()
    expect(screen.getByText('1 / 3')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }))
    expect(onChange).toHaveBeenCalledWith(1)
    expect(screen.getByText('2 / 3')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close preview' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('supports keyboard ArrowLeft, ArrowRight, and Escape', () => {
    const onOpenChange = vi.fn()
    const onChange = vi.fn()
    render(
      <ImagePreview
        open
        images={SAMPLE_IMAGES}
        initialIndex={0}
        onOpenChange={onOpenChange}
        onChange={onChange}
      />,
    )

    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith(1)

    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith(0)

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('supports double-click zoom toggle and wheel zoom', () => {
    render(<ImagePreview open images={SAMPLE_IMAGES} zoom={2.5} />)

    const img = screen.getByAltText('Preview 1 of 3')
    expect(img).toHaveAttribute('data-scale', '1')

    fireEvent.doubleClick(img)
    expect(img).toHaveAttribute('data-scale', '2.5')

    fireEvent.doubleClick(img)
    expect(img).toHaveAttribute('data-scale', '1')

    fireEvent.wheel(img.parentElement!.parentElement!.parentElement!, { deltaY: -100 })
    expect(Number(img.getAttribute('data-scale'))).toBeGreaterThan(1)
  })

  it('opens and closes imperatively via imagePreview.open/close with VarletProvider', () => {
    render(
      <VarletProvider>
        <div />
      </VarletProvider>,
    )

    act(() => {
      imagePreview.open({ images: SAMPLE_IMAGES, initialIndex: 1, closeable: true })
    })

    expect(screen.getByText('2 / 3')).toBeInTheDocument()

    act(() => {
      imagePreview.close()
    })

    expect(screen.queryByRole('dialog', { name: 'Image preview' })).not.toBeInTheDocument()
  })

  it('supports imagePreventDefault, onKeyEscape, and ...rest forwarding', () => {
    const onKeyEscape = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <ImagePreview
        open
        images={SAMPLE_IMAGES}
        imagePreventDefault
        closeOnKeyEscape={false}
        onKeyEscape={onKeyEscape}
        onOpenChange={onOpenChange}
        data-testid="preview-rest"
        id="custom-preview"
      />,
    )

    const root = screen.getByTestId('preview-rest')
    expect(root).toHaveAttribute('id', 'custom-preview')

    const img = screen.getByAltText('Preview 1 of 3')
    expect(img).toHaveAttribute('data-prevent-default', '')

    const ctxEvent = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
    img.dispatchEvent(ctxEvent)
    expect(ctxEvent.defaultPrevented).toBe(true)

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onKeyEscape).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('triggers onLongPress after ~500ms and cancels on move or pointerUp', () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    render(<ImagePreview open images={SAMPLE_IMAGES} initialIndex={1} onLongPress={onLongPress} />)

    const img = screen.getByAltText('Preview 2 of 3')
    const viewport = img.parentElement!.parentElement!.parentElement!
    Object.defineProperty(viewport, 'clientWidth', { value: 400, configurable: true })

    // Cancelled by pointerUp before 500ms
    fireEvent.pointerDown(viewport, { pointerId: 1, button: 0, clientX: 100, clientY: 100 })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    fireEvent.pointerUp(viewport, { pointerId: 1, clientX: 100, clientY: 100 })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(onLongPress).not.toHaveBeenCalled()

    // Cancelled by pointerMove > 4px (below swipe threshold of 80px)
    fireEvent.pointerDown(viewport, { pointerId: 2, button: 0, clientX: 100, clientY: 100 })
    act(() => {
      vi.advanceTimersByTime(200)
    })
    fireEvent.pointerMove(viewport, { pointerId: 2, clientX: 120, clientY: 100 })
    act(() => {
      vi.advanceTimersByTime(500)
    })
    fireEvent.pointerUp(viewport, { pointerId: 2, clientX: 120, clientY: 100 })
    expect(onLongPress).not.toHaveBeenCalled()

    // Fires after 500ms when held still
    fireEvent.pointerDown(viewport, { pointerId: 3, button: 0, clientX: 100, clientY: 100 })
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onLongPress).toHaveBeenCalledTimes(1)
    expect(onLongPress).toHaveBeenCalledWith(1)
    fireEvent.pointerUp(viewport, { pointerId: 3, clientX: 100, clientY: 100 })
  })

  it('fires onOpened and onClosed callbacks', () => {
    vi.useFakeTimers()
    const onOpened = vi.fn()
    const onClosed = vi.fn()

    const { rerender } = render(
      <ImagePreview open images={SAMPLE_IMAGES} onOpened={onOpened} onClosed={onClosed} />,
    )

    act(() => {
      vi.advanceTimersByTime(260)
    })
    expect(onOpened).toHaveBeenCalledTimes(1)

    rerender(
      <ImagePreview open={false} images={SAMPLE_IMAGES} onOpened={onOpened} onClosed={onClosed} />,
    )
    act(() => {
      vi.advanceTimersByTime(320)
    })
    expect(onClosed).toHaveBeenCalledTimes(1)
  })

  it('supports imagePreview.setDefaultOptions and imagePreview.resetDefaultOptions', () => {
    render(
      <VarletProvider>
        <div />
      </VarletProvider>,
    )

    imagePreview.setDefaultOptions({ closeable: true, initialIndex: 2 })

    act(() => {
      imagePreview.open(SAMPLE_IMAGES)
    })
    expect(screen.getByRole('button', { name: 'Close preview' })).toBeInTheDocument()
    expect(screen.getByText('3 / 3')).toBeInTheDocument()

    imagePreview.resetDefaultOptions()

    act(() => {
      imagePreview.open(SAMPLE_IMAGES)
    })
    expect(screen.queryByRole('button', { name: 'Close preview' })).not.toBeInTheDocument()
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
  })
})
