import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { createPortal } from 'react-dom'
import { describe, expect, it } from 'vite-plus/test'
import { VarletProvider, usePortalContainer } from '../../provider'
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

  it('provides a portal container inside StyleProvider when displayContents is true', () => {
    function PortalProbe() {
      const portalContainer = usePortalContainer()
      return portalContainer
        ? createPortal(<span data-testid="scoped-portal" />, portalContainer)
        : null
    }

    render(
      <StyleProvider data-testid="scoped" styleVars={{ '--color-primary': '#123456' }}>
        <PortalProbe />
      </StyleProvider>,
    )

    const scopedEl = screen.getByTestId('scoped')
    const portaledEl = screen.getByTestId('scoped-portal')
    expect(scopedEl.contains(portaledEl)).toBe(true)
    expect(scopedEl.style.getPropertyValue('--color-primary')).toBe('#123456')
  })

  it('inherits parent portal container when displayContents is false to avoid clipping', () => {
    function PortalProbe() {
      const portalContainer = usePortalContainer()
      return portalContainer
        ? createPortal(<span data-testid="inherited-portal" />, portalContainer)
        : null
    }

    render(
      <VarletProvider theme="dark">
        <StyleProvider
          data-testid="clipped"
          displayContents={false}
          className="overflow-hidden"
          styleVars={{ '--color-primary': '#123456' }}
        >
          <PortalProbe />
        </StyleProvider>
      </VarletProvider>,
    )

    const clippedEl = screen.getByTestId('clipped')
    const portaledEl = screen.getByTestId('inherited-portal')
    expect(clippedEl.contains(portaledEl)).toBe(false)
    expect(portaledEl.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
  })
})
