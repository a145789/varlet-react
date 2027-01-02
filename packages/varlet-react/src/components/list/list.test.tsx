import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { List } from './index'
import type { ListHandle } from './index'

describe('List', () => {
  it('calls onLoad immediately on mount when immediateCheck is true', () => {
    const onLoad = vi.fn()
    render(
      <List onLoad={onLoad}>
        <div>Item 1</div>
      </List>,
    )

    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(onLoad).toHaveBeenCalledTimes(1)
  })

  it('does not call onLoad on mount when immediateCheck is false', () => {
    const onLoad = vi.fn()
    render(
      <List immediateCheck={false} onLoad={onLoad}>
        <div>Item 1</div>
      </List>,
    )

    expect(onLoad).not.toHaveBeenCalled()
  })

  it('renders localized loading, finished, and error texts from VarletProvider', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <List loading immediateCheck={false}>
          <div>Row</div>
        </List>
      </VarletProvider>,
    )

    expect(screen.getByText('Loading')).toBeInTheDocument()
    expect(screen.getByRole('feed')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveClass('h-12.5', 'text-on-surface-variant', 'text-sm')

    rerender(
      <VarletProvider locale={enUS}>
        <List finished immediateCheck={false}>
          <div>Row</div>
        </List>
      </VarletProvider>,
    )
    expect(screen.getByText('No more')).toBeInTheDocument()
    expect(screen.getByText('No more')).toHaveClass('h-12.5', 'text-on-surface-variant', 'text-sm')

    const onErrorRetry = vi.fn()
    rerender(
      <VarletProvider locale={enUS}>
        <List error immediateCheck={false} onErrorRetry={onErrorRetry}>
          <div>Row</div>
        </List>
      </VarletProvider>,
    )
    const retryButton = screen.getByRole('button', { name: 'Load fail' })
    expect(retryButton).toHaveClass('h-12.5', 'text-on-surface-variant', 'text-sm')
    fireEvent.click(retryButton)
    expect(onErrorRetry).toHaveBeenCalledTimes(1)
  })

  it('supports custom status texts and native ref', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <List ref={rootRef} finished immediateCheck={false} finishedText="End of feed">
        <div>Entry</div>
      </List>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('End of feed')).toBeInTheDocument()
  })

  it('prevents duplicate onLoad calls when loading, finished, or error', () => {
    const onLoad = vi.fn()
    const { rerender } = render(<List loading onLoad={onLoad} />)
    fireEvent.scroll(window)
    rerender(<List finished onLoad={onLoad} />)
    fireEvent.scroll(window)
    rerender(<List error onLoad={onLoad} />)
    fireEvent.scroll(window)
    expect(onLoad).not.toHaveBeenCalled()
  })

  it('forwards HTML attributes and triggers check via actionsRef', () => {
    const actionsRef = createRef<ListHandle>()
    const rootRef = createRef<HTMLDivElement>()
    const onLoad = vi.fn()
    const onClick = vi.fn()

    render(
      <List
        ref={rootRef}
        actionsRef={actionsRef}
        immediateCheck={false}
        onLoad={onLoad}
        id="feed-list"
        data-testid="list-root"
        aria-label="Activity feed"
        onClick={onClick}
      >
        <div>Row</div>
      </List>,
    )

    const root = screen.getByTestId('list-root')
    expect(rootRef.current).toBe(root)
    expect(root).toHaveAttribute('id', 'feed-list')
    expect(root).toHaveAttribute('aria-label', 'Activity feed')

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)

    expect(onLoad).not.toHaveBeenCalled()
    actionsRef.current?.check()
    expect(onLoad).toHaveBeenCalledTimes(1)
  })
})
