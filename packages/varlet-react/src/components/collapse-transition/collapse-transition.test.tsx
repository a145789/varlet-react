import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { CollapseTransition } from './index'

describe('CollapseTransition', () => {
  it('hides content by default when collapsed', () => {
    render(
      <CollapseTransition>
        <div>Hidden Body</div>
      </CollapseTransition>,
    )

    expect(screen.queryByText('Hidden Body')).not.toBeInTheDocument()
  })

  it('reveals content when expand prop is true', () => {
    const { rerender } = render(
      <CollapseTransition expand={false}>
        <div>Expandable Content</div>
      </CollapseTransition>,
    )

    expect(screen.queryByText('Expandable Content')).not.toBeInTheDocument()

    rerender(
      <CollapseTransition expand>
        <div>Expandable Content</div>
      </CollapseTransition>,
    )

    expect(screen.getByText('Expandable Content')).toBeInTheDocument()
  })

  it('supports Base UI open prop and prioritizes it over expand', () => {
    render(
      <CollapseTransition open={true} expand={false}>
        <div>Open Wins</div>
      </CollapseTransition>,
    )

    expect(screen.getByText('Open Wins')).toBeInTheDocument()
  })

  it('supports defaultOpen, keepMounted, disabled, and native ref', () => {
    const rootRef = createRef<HTMLDivElement>()
    const { container } = render(
      <CollapseTransition ref={rootRef} defaultOpen={false} keepMounted disabled className="custom">
        <div>Mounted While Closed</div>
      </CollapseTransition>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(rootRef.current).toHaveClass('custom')
    expect(rootRef.current).toHaveAttribute('data-disabled', '')
    expect(screen.getByText('Mounted While Closed')).toBeInTheDocument()
    expect(container.querySelector('[data-closed]')).toBeInTheDocument()
  })
})
