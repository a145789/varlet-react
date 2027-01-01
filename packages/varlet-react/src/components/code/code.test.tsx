import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Code, HighlighterProvider, useHighlighter } from './index'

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
    expect(codeEl.parentElement).toHaveClass('text-sm', 'leading-[1.7]')
    expect(codeEl.parentElement!.parentElement).toHaveStyle({ maxHeight: '120px' })
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('supports HighlighterProvider, useHighlighter, and per-Code highlight/theme overrides', () => {
    const providerHighlight = vi.fn((source: string, lang?: string, theme?: string) => (
      <span data-testid="provider-hl" data-lang={lang} data-theme-name={theme}>
        {source.toUpperCase()}
      </span>
    ))
    const localHighlight = vi.fn((source: string, lang?: string, theme?: string) => (
      <span data-testid="local-hl" data-lang={lang} data-theme-name={theme}>
        {`[${source}]`}
      </span>
    ))

    function ContextReader() {
      const ctx = useHighlighter()
      return <span data-testid="ctx-theme">{ctx.theme}</span>
    }

    const { container } = render(
      <HighlighterProvider highlight={providerHighlight} theme="github-dark">
        <ContextReader />
        <Code language="ts" code="const x = 1" />
        <Code language="js" theme="github-light" highlight={localHighlight} code="let y = 2" />
      </HighlighterProvider>,
    )

    expect(screen.getByTestId('ctx-theme')).toHaveTextContent('github-dark')
    expect(providerHighlight).toHaveBeenCalledWith('const x = 1', 'ts', 'github-dark')
    expect(screen.getByTestId('provider-hl')).toHaveTextContent('CONST X = 1')

    expect(localHighlight).toHaveBeenCalledWith('let y = 2', 'js', 'github-light')
    expect(screen.getByTestId('local-hl')).toHaveTextContent('[let y = 2]')

    const codeRoots = container.querySelectorAll('[data-code-theme]')
    expect(codeRoots[0]).toHaveAttribute('data-code-theme', 'github-dark')
    expect(codeRoots[1]).toHaveAttribute('data-code-theme', 'github-light')
  })
})
