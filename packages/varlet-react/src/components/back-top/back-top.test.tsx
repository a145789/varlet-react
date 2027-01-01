import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { BackTop } from './index'

describe('BackTop', () => {
  it('becomes visible after scrolling past visibilityHeight and scrolls back to top', () => {
    const scroller = document.createElement('div')
    Object.defineProperty(scroller, 'scrollTop', { value: 0, writable: true, configurable: true })
    document.body.appendChild(scroller)

    const ref = createRef<HTMLDivElement>()
    const onClick = vi.fn()

    render(
      <VarletProvider>
        <BackTop
          ref={ref}
          target={() => scroller}
          visibilityHeight={100}
          duration={0}
          right={16}
          bottom={32}
          onClick={onClick}
        />
      </VarletProvider>,
    )

    expect(ref.current).not.toHaveAttribute('data-active')
    expect(ref.current).toHaveStyle({ right: '16px', bottom: '32px' })

    scroller.scrollTop = 150
    fireEvent.scroll(scroller)
    expect(ref.current).toHaveAttribute('data-active', '')

    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(scroller.scrollTop).toBe(0)

    document.body.removeChild(scroller)
  })

  it('supports custom children and sticky mode', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <VarletProvider>
        <BackTop ref={ref} fixed={false}>
          <span>TOP</span>
        </BackTop>
      </VarletProvider>,
    )

    expect(ref.current).toHaveClass('sticky', 'right-10', 'bottom-10')
    expect(screen.getByText('TOP')).toBeInTheDocument()
  })

  it('applies custom size to the default button', () => {
    render(
      <VarletProvider>
        <BackTop size={48} />
      </VarletProvider>,
    )

    const button = screen.getByRole('button', { name: 'Back to top' })
    expect(button).toHaveClass('h-10', 'w-10', 'rounded-shape-md')
    expect(button).toHaveStyle({ width: '48px', height: '48px' })
  })
})
