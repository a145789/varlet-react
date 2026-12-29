import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { List } from './index'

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

    rerender(
      <VarletProvider locale={enUS}>
        <List finished immediateCheck={false}>
          <div>Row</div>
        </List>
      </VarletProvider>,
    )
    expect(screen.getByText('No more')).toBeInTheDocument()

    const onErrorRetry = vi.fn()
    rerender(
      <VarletProvider locale={enUS}>
        <List error immediateCheck={false} onErrorRetry={onErrorRetry}>
          <div>Row</div>
        </List>
      </VarletProvider>,
    )
    const retryButton = screen.getByRole('button', { name: 'Load fail' })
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
})
