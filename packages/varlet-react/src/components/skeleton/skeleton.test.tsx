import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Skeleton } from './index'

describe('Skeleton', () => {
  it('renders default 3 animated rows while loading', () => {
    render(
      <Skeleton>
        <div>Loaded content</div>
      </Skeleton>,
    )

    const root = screen.getByRole('status')
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(root).toHaveAttribute('data-animated', '')
    expect(screen.queryByText('Loaded content')).not.toBeInTheDocument()

    const animatedEls = root.querySelectorAll('.var-skeleton-shimmer')
    expect(animatedEls).toHaveLength(3)
  })

  it('renders children directly when loading is false', () => {
    render(
      <Skeleton loading={false}>
        <div>Loaded content</div>
      </Skeleton>,
    )

    expect(screen.getByText('Loaded content')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('renders card, avatar, title, custom rowsWidth, and supports disabling animation', () => {
    render(
      <Skeleton
        card
        cardHeight={200}
        avatar
        avatarSize={48}
        title
        titleWidth="60%"
        rows={2}
        rowsWidth={['90%', 120]}
        animated={false}
      />,
    )

    const root = screen.getByRole('status')
    expect(root).not.toHaveAttribute('data-animated')
    expect(root.querySelectorAll('.var-skeleton-shimmer')).toHaveLength(0)

    const card = root.firstChild as HTMLElement
    expect(card).toHaveStyle({ height: '200px' })
    expect(card).toHaveClass('bg-[var(--skeleton-card-background-color)]')

    const article = root.children[1] as HTMLElement
    const avatar = article.firstChild as HTMLElement
    expect(avatar).toHaveStyle({ width: '48px', height: '48px' })
    expect(avatar).toHaveClass('bg-[var(--skeleton-avatar-background-color)]')

    const section = article.children[1] as HTMLElement
    expect(section.children).toHaveLength(3)
    expect(section.children[0]).toHaveStyle({ width: '60%' })
    expect(section.children[0]).toHaveClass('bg-[var(--skeleton-title-background-color)]')
    expect(section.children[1]).toHaveClass('bg-[var(--skeleton-title-background-color)]')
    expect(section.children[1]).toHaveStyle({ width: '90%' })
    expect(section.children[2]).toHaveStyle({ width: '120px' })
  })

  it('renders fullscreen mode and forwards native React 19 ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Skeleton fullscreen ref={ref} />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveAttribute('data-fullscreen', '')
    expect(ref.current).toHaveClass('fixed', 'inset-0', 'var-skeleton-shimmer')
    expect(ref.current).toHaveClass('bg-[var(--skeleton-title-background-color)]')
    expect(ref.current).toHaveStyle({ zIndex: '100' })
  })

  it('applies fullscreenZIndex to the fullscreen overlay', () => {
    render(<Skeleton fullscreen fullscreenZIndex={200} />)
    expect(screen.getByRole('status')).toHaveStyle({ zIndex: '200' })
  })
})
