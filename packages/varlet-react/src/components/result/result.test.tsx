import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Result } from './index'
import type { ResultType } from './index'
import { RESULT_COLOR_MAP } from './result.styles'

describe('Result', () => {
  const allTypes: ResultType[] = ['info', 'success', 'warning', 'error', 'question', 'empty']

  it.each(allTypes)('renders built-in inline SVG illustration for type "%s"', (type) => {
    const { container } = render(<Result type={type} title={`Title ${type}`} />)
    expect(container.firstChild).toHaveAttribute('data-result-type', type)
    expect(screen.getByRole('img', { name: type })).toBeInTheDocument()
    expect(screen.getByText(`Title ${type}`)).toBeInTheDocument()
  })

  it('renders custom image, description, footer, and native ref', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Result
        ref={rootRef}
        type="info"
        title="All Set"
        description="Your configuration has been saved."
        image={<span data-testid="custom-image">Custom</span>}
        footer={<button type="button">Continue</button>}
      />,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByTestId('custom-image')).toBeInTheDocument()
    expect(screen.getByText('Your configuration has been saved.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument()
  })

  it('applies custom imageSize and animation toggle', () => {
    const { container, rerender } = render(<Result type="success" imageSize={112} animation />)
    const successSvg = screen.getByRole('img', { name: 'success' })
    expect(successSvg.parentElement).toHaveStyle({ width: '112px', height: '112px' })
    expect(container.querySelector('.var-result-circle-pop')).toBeInTheDocument()
    expect(container.querySelector('.var-result-check-draw')).toBeInTheDocument()
    expect(container.querySelector('.animate-pulse')).not.toBeInTheDocument()

    rerender(<Result type="warning" imageSize={112} animation={false} />)
    expect(container.querySelector('.var-result-circle-pop')).not.toBeInTheDocument()
    expect(container.querySelector('.animate-pulse')).not.toBeInTheDocument()
  })

  it('forwards HTML attributes and event handlers to the root element', () => {
    const onClick = vi.fn()
    render(
      <Result
        type="success"
        title="Done"
        id="result-panel"
        data-testid="result-root"
        aria-label="Operation result"
        onClick={onClick}
      />,
    )

    const root = screen.getByTestId('result-root')
    expect(root).toHaveAttribute('id', 'result-panel')
    expect(root).toHaveAttribute('aria-label', 'Operation result')

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('maps every result type to result theme tokens without hardcoded light colors', () => {
    allTypes.forEach((type) => {
      const palette = RESULT_COLOR_MAP[type]
      expect(palette.border).toMatch(new RegExp(`var\\(--result-${type}-(border-)?color`))
      expect(palette.fg).toMatch(new RegExp(`var\\(--result-${type}-color`))
    })
    expect(RESULT_COLOR_MAP.success.track).toBe('var(--result-success-border-color)')

    const serialized = JSON.stringify(RESULT_COLOR_MAP)
    expect(serialized).not.toMatch(/#[0-9a-f]{3,6}/i)
    expect(serialized).not.toContain('rgba(')
  })

  it.each(allTypes)('uses theme tokens in the "%s" illustration and title', (type) => {
    const { container } = render(<Result type={type} title={`Title ${type}`} />)
    const svg = screen.getByRole('img', { name: type })
    const circles = svg.querySelectorAll('circle')

    if (type === 'success') {
      expect(circles[0]).toHaveAttribute('stroke', 'var(--result-success-border-color)')
      expect(circles[1]).toHaveAttribute(
        'stroke',
        'var(--result-success-color, var(--color-success))',
      )
    } else {
      expect(circles[0]).toHaveAttribute('stroke', RESULT_COLOR_MAP[type].border)
      expect(svg.querySelector('path')).toHaveAttribute('fill', RESULT_COLOR_MAP[type].fg)
    }

    expect(container.firstChild).toHaveClass('text-[var(--result-title-color)]')
    expect(screen.getByText(`Title ${type}`)).toHaveClass('text-[var(--result-title-color)]')
  })
})
