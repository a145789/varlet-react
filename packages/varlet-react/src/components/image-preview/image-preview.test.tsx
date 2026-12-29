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
      imagePreview.close()
    })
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
})
