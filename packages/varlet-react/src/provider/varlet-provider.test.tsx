import { render, screen } from '@testing-library/react'
import { createPortal } from 'react-dom'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS, zhCN } from '../locale'
import {
  VarletProvider,
  useLocale,
  usePortalContainer,
  useTheme,
  useVarletContext,
} from './varlet-provider'

const dialogHostRenderSpy = vi.fn()
vi.mock('../components/dialog/dialog-store', () => ({
  DialogHost: () => {
    dialogHostRenderSpy()
    return null
  },
}))

function Consumer() {
  const ctx = useVarletContext()
  const theme = useTheme()
  const locale = useLocale()

  return (
    <div
      data-testid="consumer"
      data-theme-value={theme}
      data-locale={locale.lang}
      data-confirm-text={locale.dialogConfirmButtonText}
      data-ripple={String(ctx.ripple)}
      data-button-variant={ctx.defaults.button?.variant ?? ''}
      data-button-color={ctx.defaults.button?.color ?? ''}
      data-button-size={ctx.defaults.button?.size ?? ''}
      data-button-ripple={String(ctx.defaults.button?.ripple ?? '')}
    />
  )
}

describe('VarletProvider', () => {
  it('provides light theme, zhCN locale, ripple=true, and empty defaults by default', () => {
    const { container } = render(
      <VarletProvider>
        <Consumer />
      </VarletProvider>,
    )

    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper).toHaveAttribute('data-theme', 'light')
    expect(wrapper).not.toHaveClass('dark')
    expect(wrapper.style.display).toBe('contents')

    const consumer = screen.getByTestId('consumer')
    expect(consumer).toHaveAttribute('data-theme-value', 'light')
    expect(consumer).toHaveAttribute('data-locale', zhCN.lang)
    expect(consumer).toHaveAttribute('data-confirm-text', zhCN.dialogConfirmButtonText)
    expect(consumer).toHaveAttribute('data-ripple', 'true')
    expect(consumer).toHaveAttribute('data-button-variant', '')
  })

  it('applies dark theme attribute and class', () => {
    const { container } = render(
      <VarletProvider theme="dark">
        <Consumer />
      </VarletProvider>,
    )

    const wrapper = container.firstElementChild as HTMLElement
    expect(wrapper).toHaveAttribute('data-theme', 'dark')
    expect(wrapper).toHaveClass('dark')
    expect(screen.getByTestId('consumer')).toHaveAttribute('data-theme-value', 'dark')
  })

  it('switches locale dictionary', () => {
    render(
      <VarletProvider locale={enUS}>
        <Consumer />
      </VarletProvider>,
    )

    const consumer = screen.getByTestId('consumer')
    expect(consumer).toHaveAttribute('data-locale', enUS.lang)
    expect(consumer).toHaveAttribute('data-confirm-text', enUS.dialogConfirmButtonText)
  })

  it('propagates component defaults and global ripple toggle', () => {
    render(
      <VarletProvider
        ripple={false}
        defaults={{
          button: {
            variant: 'tonal',
            color: 'danger',
            size: 'large',
            ripple: false,
          },
        }}
      >
        <Consumer />
      </VarletProvider>,
    )

    const consumer = screen.getByTestId('consumer')
    expect(consumer).toHaveAttribute('data-ripple', 'false')
    expect(consumer).toHaveAttribute('data-button-variant', 'tonal')
    expect(consumer).toHaveAttribute('data-button-color', 'danger')
    expect(consumer).toHaveAttribute('data-button-size', 'large')
    expect(consumer).toHaveAttribute('data-button-ripple', 'false')
  })

  it('allows consumers to read defaults outside VarletProvider', () => {
    render(<Consumer />)

    const consumer = screen.getByTestId('consumer')
    expect(consumer).toHaveAttribute('data-theme-value', 'light')
    expect(consumer).toHaveAttribute('data-locale', 'zh-CN')
    expect(consumer).toHaveAttribute('data-ripple', 'true')
  })

  it('mounts singleton imperative hosts only once across nested VarletProviders', () => {
    dialogHostRenderSpy.mockClear()
    render(
      <VarletProvider theme="light">
        <VarletProvider theme="dark">
          <Consumer />
        </VarletProvider>
      </VarletProvider>,
    )

    expect(dialogHostRenderSpy).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('consumer')).toHaveAttribute('data-theme-value', 'dark')
  })

  it('provides a portal container inside the nearest themed wrapper and null outside', () => {
    function PortalProbe() {
      const portalContainer = usePortalContainer()
      return (
        <>
          <span data-testid="probe" data-has-container={String(portalContainer !== null)} />
          {portalContainer && createPortal(<span data-testid="portaled-node" />, portalContainer)}
        </>
      )
    }

    const { unmount } = render(<PortalProbe />)
    expect(screen.getByTestId('probe')).toHaveAttribute('data-has-container', 'false')
    expect(screen.queryByTestId('portaled-node')).not.toBeInTheDocument()
    unmount()

    render(
      <VarletProvider theme="dark">
        <VarletProvider theme="light">
          <PortalProbe />
        </VarletProvider>
      </VarletProvider>,
    )

    expect(screen.getByTestId('probe')).toHaveAttribute('data-has-container', 'true')
    expect(screen.getByTestId('portaled-node').closest('[data-theme]')).toHaveAttribute(
      'data-theme',
      'light',
    )
  })
})
