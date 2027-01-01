import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Result } from './index'
import type { ResultType } from './index'
import { RESULT_COLOR_MAP } from './result.styles'

const ALL_TYPES: ResultType[] = ['info', 'success', 'warning', 'error', 'question', 'empty']
const ICON_TYPES: Exclude<ResultType, 'success'>[] = [
  'info',
  'warning',
  'error',
  'question',
  'empty',
]

const ICON_VIEW_BOX: Record<Exclude<ResultType, 'success'>, string> = {
  info: '2 3.6 20 20',
  warning: '-6 -4 35 35',
  error: '2 2 20 20',
  question: '-3 -3 30 30',
  empty: '-4 -4 32 32',
}

function part(frame: HTMLElement, name: string): HTMLElement {
  const element = frame.querySelector<HTMLElement>(`[data-result-part="${name}"]`)
  if (!element) {
    throw new Error(`missing illustration part: ${name}`)
  }
  return element
}

function parts(frame: HTMLElement): string[] {
  return Array.from(frame.children).map((child) => child.getAttribute('data-result-part') ?? '')
}

function utilityBlock(css: string, name: string): string {
  const start = css.indexOf(`@utility ${name} {`)
  if (start === -1) {
    return ''
  }
  let depth = 0
  for (let index = css.indexOf('{', start); index < css.length; index += 1) {
    if (css[index] === '{') {
      depth += 1
    }
    if (css[index] === '}') {
      depth -= 1
      if (depth === 0) {
        return css.slice(start, index + 1)
      }
    }
  }
  return ''
}

function readAnimationsCss(): string {
  const candidates = [
    resolve(process.cwd(), 'src/styles/animations.css'),
    resolve(process.cwd(), 'packages/varlet-react/src/styles/animations.css'),
  ]
  const file = candidates.find((candidate) => existsSync(candidate))
  if (!file) {
    throw new Error(`animations.css not found from ${process.cwd()}`)
  }
  return readFileSync(file, 'utf8')
}

describe('Result', () => {
  it.each(ALL_TYPES)('renders built-in illustration role, preset and title for "%s"', (type) => {
    const { container } = render(<Result type={type} title={`Title ${type}`} />)
    expect(container.firstChild).toHaveAttribute('data-result-type', type)
    const frame = screen.getByRole('img', { name: type })
    expect(frame).toHaveClass('rounded-full')
    expect(screen.getByText(`Title ${type}`)).toBeInTheDocument()
  })

  it('renders custom image, description, footer, and native ref', () => {
    const rootRef = createRef<HTMLDivElement>()
    const { container } = render(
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
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector('[data-result-part]')).not.toBeInTheDocument()
    expect(container.querySelector('.var-result-sweep')).not.toBeInTheDocument()
    expect(container.querySelector('.var-result-icon-pop')).not.toBeInTheDocument()
    expect(screen.getByTestId('custom-image').parentElement).not.toHaveAttribute('style')
  })

  it('draws the success checkmark with Vue Varlet layer structure and timing', () => {
    const { container } = render(<Result type="success" animation />)
    const frame = screen.getByRole('img', { name: 'success' })

    expect(parts(frame)).toEqual([
      'cover-left',
      'line-tip',
      'line-long',
      'circle',
      'line-fix',
      'cover-right',
    ])

    const tip = part(frame, 'line-tip')
    const long = part(frame, 'line-long')
    const circle = part(frame, 'circle')
    const fix = part(frame, 'line-fix')
    const sweep = part(frame, 'cover-right')

    expect(frame).toHaveClass('border-success')
    expect(frame).toHaveClass('box-content')
    expect(circle).toHaveClass('border-result-success-border')
    expect(fix).toHaveClass('bg-result-background')

    expect(tip).toHaveClass('var-result-success-tip')
    expect(tip).toHaveClass('bg-success')
    expect(tip).toHaveStyle({ animationDuration: '760ms' })
    expect(tip.className).toContain('rotate(45deg)')
    expect(long).toHaveClass('var-result-success-long')
    expect(long).toHaveClass('bg-success')
    expect(long).toHaveStyle({ animationDuration: '770ms' })
    expect(long.className).toContain('rotate(-45deg)')
    expect(sweep).toHaveClass('var-result-sweep')
    expect(sweep).toHaveStyle({ animationDuration: '4250ms' })
    expect(sweep.className).toContain('transform-origin:0_50%')

    // Success renders the Vue span check only; the icon SVG is used by the other 5 statuses.
    expect(frame.querySelector('svg')).toBeNull()
    // The previous SVG-only animation utilities must not linger.
    expect(container.querySelector('.var-result-circle-pop')).not.toBeInTheDocument()
    expect(container.querySelector('.var-result-check-draw')).not.toBeInTheDocument()
    expect(container.querySelector('.animate-pulse')).not.toBeInTheDocument()
  })

  it('switches the success layers to the final static frame when animation is disabled', () => {
    const { rerender } = render(<Result type="success" animation={false} />)
    let frame = screen.getByRole('img', { name: 'success' })

    expect(part(frame, 'line-tip')).toHaveClass('var-result-success-tip')
    expect(part(frame, 'line-tip')).toHaveStyle({ animationDuration: '0ms' })
    expect(part(frame, 'line-long')).toHaveStyle({ animationDuration: '0ms' })
    expect(part(frame, 'cover-right')).toHaveStyle({ animationDuration: '0ms' })
    expect(frame.querySelector('.var-result-icon-pop')).toBeNull()

    rerender(<Result type="success" animation />)
    frame = screen.getByRole('img', { name: 'success' })
    expect(part(frame, 'line-tip')).toHaveStyle({ animationDuration: '760ms' })
    expect(part(frame, 'line-long')).toHaveStyle({ animationDuration: '770ms' })
    expect(part(frame, 'cover-right')).toHaveStyle({ animationDuration: '4250ms' })
  })

  it.each(ICON_TYPES)('reuses the ring sweep and adds an icon entrance for "%s"', (type) => {
    render(<Result type={type} animation />)
    const frame = screen.getByRole('img', { name: type })

    expect(parts(frame)).toEqual(['cover-left', 'circle', 'line-fix', 'icon', 'cover-right'])

    const icon = part(frame, 'icon')
    expect(icon.tagName.toLowerCase()).toBe('svg')
    expect(icon).toHaveAttribute('viewBox', ICON_VIEW_BOX[type])
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon).toHaveClass('var-result-icon-pop')
    expect(icon.querySelector('path')).toHaveClass(RESULT_COLOR_MAP[type].fg)
    expect(frame).toHaveClass(RESULT_COLOR_MAP[type].frame)
    expect(part(frame, 'circle')).toHaveClass(RESULT_COLOR_MAP[type].tint)

    const sweep = part(frame, 'cover-right')
    expect(sweep).toHaveClass('var-result-sweep')
    expect(sweep).toHaveStyle({ animationDuration: '4250ms' })
    expect(frame.querySelector('[data-result-part="line-tip"]')).toBeNull()
    expect(frame.querySelector('[data-result-part="line-long"]')).toBeNull()
    expect(part(frame, 'line-fix')).toHaveClass('bg-result-background')
  })

  it.each(ALL_TYPES)(
    'renders the final static illustration immediately when animation is false for "%s"',
    (type) => {
      render(<Result type={type} animation={false} />)
      const frame = screen.getByRole('img', { name: type })
      const sweep = part(frame, 'cover-right')

      expect(sweep).toHaveClass('var-result-sweep')
      expect(sweep).toHaveStyle({ animationDuration: '0ms' })
      expect(part(frame, 'circle')).toBeInTheDocument()

      if (type === 'success') {
        expect(part(frame, 'line-tip')).toHaveStyle({ animationDuration: '0ms' })
        expect(part(frame, 'line-long')).toHaveStyle({ animationDuration: '0ms' })
        expect(frame.querySelector('.var-result-icon-pop')).toBeNull()
      } else {
        expect(part(frame, 'icon')).toBeInTheDocument()
        expect(part(frame, 'icon')).not.toHaveClass('var-result-icon-pop')
      }
    },
  )

  it('scales frame geometry with imageSize like Vue (90% content box plus 5% border)', () => {
    const { rerender } = render(<Result type="success" imageSize={112} animation />)
    const frame = screen.getByRole('img', { name: 'success' })

    expect(frame.parentElement).toHaveStyle({ width: '112px', height: '112px' })
    expect(frame.style.width).toBe('calc(112px * 0.9)')
    expect(frame.style.height).toBe('calc(112px * 0.9)')

    const circle = part(frame, 'circle')
    expect(circle.style.left).toBe('calc(calc(112px * 0.05) * -1)')
    expect(circle.style.top).toBe('calc(calc(112px * 0.05) * -1)')
    expect(part(frame, 'line-tip').style.borderRadius).toBe('calc(calc(112px * 0.05) * 0.625)')
    expect(part(frame, 'line-long').style.borderRadius).toBe('calc(calc(112px * 0.05) * 0.625)')

    rerender(<Result type="info" imageSize="5rem" animation />)
    const infoFrame = screen.getByRole('img', { name: 'info' })
    expect(infoFrame.style.width).toBe('calc(5rem * 0.9)')
    expect(infoFrame.style.height).toBe('calc(5rem * 0.9)')
    expect(infoFrame.parentElement?.style.width).toBe('5rem')
    expect(infoFrame.parentElement?.style.height).toBe('5rem')
  })

  it('serializes the Vue border width for the frame and the tint circle', () => {
    const successMarkup = renderToStaticMarkup(<Result type="success" imageSize={112} animation />)
    expect(successMarkup).toContain('border-width:calc(112px * 0.05)')
    expect(successMarkup).toContain('width:calc(112px * 0.9)')
    expect(successMarkup).toContain('height:calc(112px * 0.9)')

    const warningMarkup = renderToStaticMarkup(<Result type="warning" imageSize={112} />)
    expect(warningMarkup).toContain('border-width:calc(112px * 0.05)')
    expect(warningMarkup).toContain('border-result-warning-border')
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

  it('maps every result type to frame, tint and glyph theme color classes', () => {
    ALL_TYPES.forEach((type) => {
      const palette = RESULT_COLOR_MAP[type]
      expect(palette.frame).toMatch(/^border-/)
      expect(palette.tint).toMatch(/^border-/)
      expect(palette.fg).toMatch(/^(?:fill|bg)-/)
    })
    expect(RESULT_COLOR_MAP.info).toEqual({
      frame: 'border-info',
      tint: 'border-result-info-border',
      fg: 'fill-info',
    })
    expect(RESULT_COLOR_MAP.success).toEqual({
      frame: 'border-success',
      tint: 'border-result-success-border',
      fg: 'bg-success',
    })
    expect(RESULT_COLOR_MAP.warning).toEqual({
      frame: 'border-warning',
      tint: 'border-result-warning-border',
      fg: 'fill-warning',
    })
    expect(RESULT_COLOR_MAP.error).toEqual({
      frame: 'border-danger',
      tint: 'border-danger/30',
      fg: 'fill-danger',
    })
    expect(RESULT_COLOR_MAP.question).toEqual({
      frame: 'border-result-question',
      tint: 'border-result-question-border',
      fg: 'fill-result-question',
    })
    expect(RESULT_COLOR_MAP.empty).toEqual({
      frame: 'border-result-empty',
      tint: 'border-result-empty-border',
      fg: 'fill-result-empty',
    })

    const serialized = JSON.stringify(RESULT_COLOR_MAP)
    expect(serialized).not.toMatch(/#[0-9a-f]{3,6}/i)
    expect(serialized).not.toContain('rgba(')
    expect(serialized).not.toContain('var(')
  })

  it.each(ALL_TYPES)('uses theme color classes in the "%s" illustration and title', (type) => {
    const { container } = render(<Result type={type} title={`Title ${type}`} />)
    const frame = screen.getByRole('img', { name: type })
    const palette = RESULT_COLOR_MAP[type]

    expect(frame).toHaveClass(palette.frame)
    expect(part(frame, 'circle')).toHaveClass(palette.tint)
    if (type === 'success') {
      expect(part(frame, 'line-tip')).toHaveClass('bg-success')
      expect(part(frame, 'line-long')).toHaveClass('bg-success')
    } else {
      expect(frame.querySelector('path')).toHaveClass(palette.fg)
    }

    expect(container.firstChild).toHaveClass('bg-result-background')
    expect(screen.getByText(`Title ${type}`)).toHaveClass('text-result-title')
  })

  it('keeps the result utilities reduced-motion aware with static final geometry', () => {
    const css = readAnimationsCss()

    for (const keyframe of [
      '@keyframes var-result-success-tip',
      '@keyframes var-result-success-long',
      '@keyframes var-result-rotate-circle',
      '@keyframes var-result-icon-pop',
    ]) {
      expect(css).toContain(keyframe)
    }
    expect(css).not.toContain('var-result-circle-pop')
    expect(css).not.toContain('var-result-check-draw')

    const sweep = utilityBlock(css, 'var-result-sweep')
    expect(sweep).toContain('animation: var-result-rotate-circle 4250ms ease-in')
    expect(sweep).toContain('@media (prefers-reduced-motion: reduce)')
    expect(sweep).toContain('animation: none !important')

    const tip = utilityBlock(css, 'var-result-success-tip')
    expect(tip).toContain('animation: var-result-success-tip 760ms ease forwards')
    expect(tip).toContain('@media (prefers-reduced-motion: reduce)')
    expect(tip).toContain('animation: none !important')
    expect(tip).toContain('top: 56.25%')
    expect(tip).toContain('left: 17.5%')
    expect(tip).toContain('width: 31.25%')

    const long = utilityBlock(css, 'var-result-success-long')
    expect(long).toContain('animation: var-result-success-long 770ms ease forwards')
    expect(long).toContain('@media (prefers-reduced-motion: reduce)')
    expect(long).toContain('animation: none !important')
    expect(long).toContain('top: 47%')
    expect(long).toContain('right: 9%')
    expect(long).toContain('width: 58.75%')

    const icon = utilityBlock(css, 'var-result-icon-pop')
    expect(icon).toContain('animation: var-result-icon-pop 420ms var(--ease-standard) 180ms both')
    expect(icon).toContain('@media (prefers-reduced-motion: reduce)')
    expect(icon).toContain('animation: none !important')
  })
})
