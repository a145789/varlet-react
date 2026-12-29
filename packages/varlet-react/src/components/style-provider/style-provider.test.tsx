import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { StyleProvider } from './index'

describe('StyleProvider', () => {
  it('injects CSS custom properties and uses display: contents by default', () => {
    render(
      <StyleProvider
        data-testid="provider"
        styleVars={{
          '--color-primary': '#009688',
          'color-success': '#4caf50',
          '--ignored': undefined,
          '--also-ignored': null,
        }}
      >
        <span>Child</span>
      </StyleProvider>,
    )

    const el = screen.getByTestId('provider')
    expect(el.tagName).toBe('DIV')
    expect(el.style.display).toBe('contents')
    expect(el.style.getPropertyValue('--color-primary')).toBe('#009688')
    expect(el.style.getPropertyValue('--color-success')).toBe('#4caf50')
    expect(el.style.getPropertyValue('--ignored')).toBe('')
    expect(screen.getByText('Child')).toBeInTheDocument()
  })

  it('supports custom tag, displayContents=false, and merging style', () => {
    const ref = createRef<HTMLElement>()
    render(
      <StyleProvider
        ref={ref}
        tag="section"
        displayContents={false}
        styleVars={{ '--custom-gap': '12px' }}
        style={{ padding: '8px' }}
        className="custom-wrapper"
        data-testid="section"
      >
        <span>Content</span>
      </StyleProvider>,
    )

    const el = screen.getByTestId('section')
    expect(el.tagName).toBe('SECTION')
    expect(el.style.display).toBe('')
    expect(el.style.padding).toBe('8px')
    expect(el.style.getPropertyValue('--custom-gap')).toBe('12px')
    expect(el).toHaveClass('var-style-provider', 'custom-wrapper')
    expect(ref.current).toBe(el)
  })
})
