import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Step, Steps } from './index'

describe('Steps', () => {
  it('derives finish/process/wait statuses from active index', () => {
    render(
      <Steps active={1}>
        <Step title="Step 1" />
        <Step title="Step 2" description="In progress" />
        <Step title="Step 3" />
      </Steps>,
    )

    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveAttribute('data-status', 'finish')
    expect(items[1]).toHaveAttribute('data-status', 'process')
    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[2]).toHaveAttribute('data-status', 'wait')
    expect(screen.getByText('In progress')).toBeInTheDocument()
    expect(screen.getByText('Step 1')).toHaveClass('text-[var(--step-content-active-color)]')
    expect(screen.getByText('Step 2')).toHaveClass(
      'text-[var(--step-content-active-color)]',
      'font-medium',
    )
    expect(screen.getByText('Step 3')).toHaveClass('text-[var(--step-content-color)]')
    expect(screen.getByText('In progress')).toHaveClass('text-[var(--step-content-color)]')
    expect(items[0].querySelector('[aria-hidden="true"]')).toHaveClass(
      'bg-[var(--step-line-background)]',
    )
  })

  it('supports explicit error status and vertical direction', () => {
    render(
      <Steps active={1} direction="vertical">
        <Step>Done</Step>
        <Step status="error">Failed</Step>
        <Step>Pending</Step>
      </Steps>,
    )

    expect(screen.getByRole('list')).toHaveAttribute('data-direction', 'vertical')
    expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('data-status', 'error')
  })

  it('invokes onClickStep on click and Enter key', () => {
    const onClickStep = vi.fn()
    render(
      <Steps active={0} onClickStep={onClickStep}>
        <Step title="First" />
        <Step title="Second" />
      </Steps>,
    )

    const items = screen.getAllByRole('listitem')
    fireEvent.click(items[1])
    expect(onClickStep).toHaveBeenCalledWith(1)

    fireEvent.keyDown(items[0], { key: 'Enter' })
    expect(onClickStep).toHaveBeenCalledWith(0)
  })
})
