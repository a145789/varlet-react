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
  it('renders a horizontal group with connected border radius and context propagation', () => {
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
    expect(group).toHaveClass('flex-row', 'rounded-full', 'shadow-elevation-2')

    const one = screen.getByRole('button', { name: 'One' })
    expect(one).toHaveClass(
      'bg-(--button-primary-color)',
      'text-(--button-primary-text-color)',
      'h-(--button-small-height)',
    )
    expect(one).not.toHaveClass('shadow-elevation-2')
  })

  it('supports text, outline, tonal, and icon-container modes with vertical direction', () => {
    const { rerender } = render(
      <ButtonGroup mode="text" direction="column" color="danger" block>
        <Button>A</Button>
        <Button>B</Button>
      </ButtonGroup>,
    )

    const group = screen.getByRole('group')
    expect(group).toHaveClass('flex-col', 'w-full', '[&>*]:bg-transparent')
    expect(group).not.toHaveClass('shadow-elevation-2')
    expect(screen.getByRole('button', { name: 'A' })).toHaveClass('text-(--button-danger-color)')

    rerender(
      <ButtonGroup mode="outline" color="primary">
        <Button>O1</Button>
        <Button>O2</Button>
      </ButtonGroup>,
    )
    expect(group).toHaveAttribute('data-mode', 'outline')
    expect(group).toHaveClass('[&>*:not(:first-child)]:border-l-0')
    expect(screen.getByRole('button', { name: 'O1' })).toHaveClass(
      'border-current',
      'text-(--button-primary-color)',
    )

    rerender(
      <ButtonGroup mode="tonal">
        <Button color="warning">W</Button>
        <Button color="info">I</Button>
        <Button color="success">S</Button>
      </ButtonGroup>,
    )
    expect(group).toHaveAttribute('data-mode', 'tonal')
    expect(screen.getByRole('button', { name: 'W' })).toHaveClass(
      'bg-(--button-warning-icon-container-color)',
    )
    expect(screen.getByRole('button', { name: 'I' })).toHaveClass(
      'bg-(--button-info-icon-container-color)',
    )
    expect(screen.getByRole('button', { name: 'S' })).toHaveClass(
      'bg-(--button-success-icon-container-color)',
    )

    rerender(
      <ButtonGroup mode="icon-container" color="info">
        <Button>I1</Button>
        <Button>I2</Button>
      </ButtonGroup>,
    )
    expect(group).toHaveAttribute('data-mode', 'icon-container')
    expect(group).toHaveClass('gap-0.5')
    expect(screen.getByRole('button', { name: 'I1' })).toHaveClass(
      'bg-(--button-info-icon-container-color)',
    )
  })

  it('applies custom gradient background to container and transparent background to children', () => {
    const gradient = 'linear-gradient(to bottom right, #6750A4, #D0BCFF)'
    render(
      <ButtonGroup color="primary" background={gradient} textColor="#fff">
        <Button>G1</Button>
        <Button>G2</Button>
      </ButtonGroup>,
    )

    const group = screen.getByRole('group')
    expect(group.style.background).toContain('linear-gradient')
    expect(screen.getByRole('button', { name: 'G1' }).style.background).toBe('transparent')
    expect(screen.getByRole('button', { name: 'G1' }).style.color).toBe('#fff')
  })

  it('applies w-fit when block is false and w-full when block is true', () => {
    const { rerender } = render(
      <ButtonGroup>
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    )
    const group = screen.getByRole('group')
    expect(group).toHaveClass('w-fit')
    expect(group).not.toHaveClass('w-full')

    rerender(
      <ButtonGroup block>
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    )
    expect(group).toHaveClass('w-full')
    expect(group).not.toHaveClass('w-fit')
  })

  it('defaults elevation to true and allows opting out with elevation={false}', () => {
    const { rerender } = render(
      <ButtonGroup color="primary">
        <ContextReader />
      </ButtonGroup>,
    )
    const group = screen.getByRole('group')

    expect(group).toHaveClass('shadow-elevation-2')
    expect(screen.getByTestId('ctx')).toHaveTextContent('normal:row:elevated:primary')

    rerender(
      <ButtonGroup color="primary" elevation={false}>
        <ContextReader />
      </ButtonGroup>,
    )
    expect(group).not.toHaveClass('shadow-elevation-2')
    expect(screen.getByTestId('ctx')).toHaveTextContent('normal:row:filled:primary')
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
