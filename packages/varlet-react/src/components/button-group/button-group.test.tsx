import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Button } from '../button'
import { ButtonGroup, useButtonGroupContext } from './index'

function ContextReader() {
  const ctx = useButtonGroupContext()
  return (
    <span data-testid="ctx">
      {ctx
        ? `${ctx.mode}:${ctx.direction}:${ctx.variant ?? 'none'}:${ctx.color ?? 'none'}`
        : 'null'}
    </span>
  )
}

describe('ButtonGroup', () => {
  it('renders a horizontal group with connected border radius and context', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ButtonGroup ref={ref} color="primary" size="small" elevation={2}>
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>,
    )

    const group = screen.getByRole('group')
    expect(ref.current).toBe(group)
    expect(group).toHaveAttribute('data-mode', 'normal')
    expect(group).toHaveAttribute('data-direction', 'row')
    expect(group).toHaveClass('flex-row', 'var-elevation-2', '[&>*]:bg-primary', '[&>*]:h-7')
    expect(screen.getByRole('button', { name: 'One' })).toBeInTheDocument()
  })

  it('supports vertical direction, text mode, icon-container mode, and block', () => {
    const { rerender } = render(
      <ButtonGroup mode="text" direction="column" color="danger" block>
        <Button>A</Button>
        <Button>B</Button>
      </ButtonGroup>,
    )

    const group = screen.getByRole('group')
    expect(group).toHaveClass('flex-col', 'w-full', '[&>*]:bg-transparent', '[&>*]:text-danger')
    expect(group).not.toHaveClass('var-elevation-2')

    rerender(
      <ButtonGroup mode="icon-container" variant="tonal" color="info">
        <Button>I1</Button>
        <Button>I2</Button>
      </ButtonGroup>,
    )
    expect(group).toHaveAttribute('data-mode', 'icon-container')
    expect(group).toHaveClass('[&>*]:bg-info-container', 'gap-0.5')
  })

  it('provides context values to descendants via React 19 <Context value>', () => {
    render(
      <ButtonGroup mode="text" direction="column" color="success">
        <ContextReader />
      </ButtonGroup>,
    )

    expect(screen.getByTestId('ctx')).toHaveTextContent('text:column:text:success')
  })
})
