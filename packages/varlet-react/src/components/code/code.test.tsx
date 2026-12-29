import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Code } from './index'

describe('Code', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders code text, language badge, and optional line numbers', () => {
    render(<Code language="tsx" showLineNumbers code={'const a = 1\nconst b = 2'} />)

    expect(screen.getByText('tsx')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText(/const a = 1/)).toBeInTheDocument()
  })

  it('copies code on button click and calls onCopy', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    const onCopy = vi.fn()

    render(<Code language="js" code="console.log('hi')" onCopy={onCopy} />)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code' }))
      await Promise.resolve()
    })

    expect(writeText).toHaveBeenCalledWith("console.log('hi')")
    expect(onCopy).toHaveBeenCalledWith("console.log('hi')")
    expect(screen.getByRole('button', { name: 'Copied' })).toHaveAttribute('data-copied', '')

    act(() => {
      vi.advanceTimersByTime(1800)
    })
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument()
  })

  it('applies maxHeight and wordWrap styling', () => {
    const { container } = render(
      <Code code="long line" maxHeight={120} wordWrap copyable={false} />,
    )

    const codeEl = container.querySelector('code')!
    expect(codeEl.className).toContain('whitespace-pre-wrap')
    expect(codeEl.parentElement!.parentElement).toHaveStyle({ maxHeight: '120px' })
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
