import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Card } from './index'

describe('Card', () => {
  it('renders elevated variant with default elevation-1 and column layout', () => {
    const { container } = render(<Card title="Title" description="Description" />)
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveAttribute('data-variant', 'elevated')
    expect(el).toHaveAttribute('data-layout', 'column')
    expect(el).toHaveClass(
      'bg-[var(--card-surface-low-background)]',
      'shadow-elevation-1',
      'flex-col',
    )
    expect(screen.getByText('Title')).toHaveClass('text-[var(--card-title-color)]')
    expect(screen.getByText('Description')).toBeInTheDocument()
  })

  it('supports filled, outlined, and custom elevation overrides', () => {
    const { container, rerender } = render(<Card variant="filled" />)
    let el = container.firstElementChild as HTMLDivElement
    expect(el).toHaveClass('bg-surface-container-highest')
    expect(el).not.toHaveClass('shadow-elevation-1')

    rerender(<Card variant="outlined" />)
    el = container.firstElementChild as HTMLDivElement
    expect(el).toHaveClass('border', 'border-outline', 'bg-transparent')

    rerender(<Card variant="elevated" elevation={4} />)
    el = container.firstElementChild as HTMLDivElement
    expect(el).toHaveClass('shadow-elevation-4')

    rerender(<Card variant="elevated" elevation={false} />)
    el = container.firstElementChild as HTMLDivElement
    expect(el).not.toHaveClass('shadow-elevation-1')
  })

  it('renders cover image with alt, fit, width, height, and row layout', () => {
    const { container } = render(
      <Card
        layout="row"
        src="https://example.com/cover.jpg"
        alt="Cover image"
        fit="contain"
        imageWidth={120}
        imageHeight="10rem"
        title="Row Card"
        subtitle="Subtitle text"
        extra={<button type="button">Action</button>}
      />,
    )
    const el = container.firstElementChild as HTMLDivElement
    const img = screen.getByRole('img', { name: 'Cover image' })

    expect(el).toHaveAttribute('data-layout', 'row')
    expect(el).toHaveClass('flex-row')
    expect(img).toHaveAttribute('src', 'https://example.com/cover.jpg')
    expect(img).toHaveClass('object-contain')
    expect(img.style.width).toBe('120px')
    expect(img.style.height).toBe('10rem')
    expect(screen.getByText('Subtitle text')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
  })

  it('supports compound Card.Header, Card.Body, and Card.Footer subcomponents', () => {
    render(
      <Card variant="outlined">
        <Card.Header data-testid="card-header">Header Content</Card.Header>
        <Card.Body data-testid="card-body">Body Content</Card.Body>
        <Card.Footer data-testid="card-footer">Footer Content</Card.Footer>
      </Card>,
    )

    expect(screen.getByTestId('card-header')).toHaveTextContent('Header Content')
    expect(screen.getByTestId('card-body')).toHaveTextContent('Body Content')
    expect(screen.getByTestId('card-footer')).toHaveTextContent('Footer Content')
  })

  it('attaches ripple wave on pointerdown when ripple is enabled', () => {
    const { container } = render(<Card ripple title="Ripple Card" />)
    const el = container.firstElementChild as HTMLDivElement

    fireEvent.pointerDown(el, { button: 0, pointerType: 'mouse', clientX: 12, clientY: 12 })
    expect(el.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })

  it('supports slot classNames and merges root className', () => {
    const { container } = render(
      <Card
        src="https://example.com/a.jpg"
        title="T"
        subtitle="S"
        description="D"
        extra={<span>E</span>}
        className="rounded-none"
        classNames={{
          root: 'custom-root',
          image: 'custom-image',
          container: 'custom-container',
          title: 'custom-title',
          subtitle: 'custom-subtitle',
          description: 'custom-description',
          extra: 'custom-extra',
        }}
      />,
    )
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveClass('custom-root', 'rounded-none')
    expect(el.querySelector('.custom-image')).toBeInTheDocument()
    expect(el.querySelector('.custom-container')).toBeInTheDocument()
    expect(el.querySelector('.custom-title')).toBeInTheDocument()
    expect(el.querySelector('.custom-subtitle')).toBeInTheDocument()
    expect(el.querySelector('.custom-description')).toBeInTheDocument()
    expect(el.querySelector('.custom-extra')).toBeInTheDocument()
  })

  it('supports React 19 native ref prop', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Card ref={ref} title="Ref Card" />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('supports hoverable boolean and object config with custom color', () => {
    const { container, rerender } = render(<Card hoverable title="Hover Card" />)
    const root = container.firstElementChild as HTMLDivElement

    expect(root).toHaveAttribute('data-hoverable', '')
    const overlay = root.querySelector('[data-card-hover-overlay]') as HTMLElement
    expect(overlay).toBeInTheDocument()

    fireEvent.mouseEnter(root)
    expect(root).toHaveAttribute('data-hovered', '')
    expect(overlay.style.opacity).toBe('0.08')

    fireEvent.mouseLeave(root)
    expect(root).not.toHaveAttribute('data-hovered')

    rerender(<Card hoverable={{ color: 'rgb(255, 0, 0)' }} title="Custom Hover" />)
    const coloredOverlay = root.querySelector('[data-card-hover-overlay]') as HTMLElement
    expect(coloredOverlay.style.backgroundColor).toBe('rgb(255, 0, 0)')

    rerender(<Card hoverable={{ disabled: true }} title="Disabled Hover" />)
    expect(root).not.toHaveAttribute('data-hoverable')
    expect(root.querySelector('[data-card-hover-overlay]')).not.toBeInTheDocument()
  })

  it('supports floating overlay, floatingContent, floatingDuration, uncontrolled/controlled mode, and Escape close', () => {
    const onFloatingChange = vi.fn()
    const { container, rerender } = render(
      <Card
        title="Float Card"
        defaultFloating={false}
        onFloatingChange={onFloatingChange}
        floatingDuration={400}
        floatingContent={<div>Expanded details</div>}
        classNames={{
          floatingOverlay: 'custom-floating-overlay',
          floatingContent: 'custom-floating-content',
          closeButton: 'custom-close-btn',
        }}
      />,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByText('Expanded details')).not.toBeInTheDocument()

    rerender(
      <Card
        title="Float Card"
        floating
        onFloatingChange={onFloatingChange}
        floatingDuration={400}
        floatingContent={<div>Expanded details</div>}
        classNames={{
          floatingOverlay: 'custom-floating-overlay',
          floatingContent: 'custom-floating-content',
          closeButton: 'custom-close-btn',
        }}
      />,
    )

    const root = container.firstElementChild as HTMLDivElement
    const dialog = screen.getByRole('dialog')
    const content = dialog.querySelector('[data-floating-content]') as HTMLElement
    const closeBtn = screen.getByRole('button', { name: 'Close' })

    expect(root).toHaveAttribute('data-floating', '')
    expect(dialog).toHaveClass('custom-floating-overlay')
    expect(dialog).toHaveClass('bg-[var(--card-surface-low-background)]')
    expect(dialog.style.transitionDuration).toBe('400ms')
    expect(content).toHaveClass('custom-floating-content')
    expect(content).toHaveTextContent('Expanded details')
    expect(closeBtn).toHaveClass(
      'custom-close-btn',
      'bg-primary-container',
      'text-on-primary-container',
    )

    fireEvent.click(closeBtn)
    expect(onFloatingChange).toHaveBeenCalledWith(false)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onFloatingChange).toHaveBeenCalledTimes(2)
  })
})
