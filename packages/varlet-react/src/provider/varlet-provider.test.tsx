import { act, render, screen } from '@testing-library/react'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { dialog } from '../components/dialog/dialog-store'
import { enUS, zhCN } from '../locale'
import { getImperativeHostsSnapshot, registerImperativeHost } from './host-registry'
import {
  VarletProvider,
  useLocale,
  usePortalContainer,
  useTheme,
  useVarletContext,
} from './varlet-provider'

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
  afterEach(() => {
    dialog.close()
  })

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

  it('does not mount any imperative host until triggered', () => {
    render(
      <VarletProvider>
        <Consumer />
      </VarletProvider>,
    )

    expect(getImperativeHostsSnapshot()).toHaveLength(0)
    expect(document.querySelector('[data-varlet-dialog-host]')).toBeNull()
    expect(document.querySelector('[data-varlet-snackbar-host]')).toBeNull()
    expect(document.querySelector('[data-varlet-action-sheet-host]')).toBeNull()
    expect(document.querySelector('[data-varlet-image-preview-host]')).toBeNull()
    expect(document.querySelector('[data-varlet-loading-bar-host]')).toBeNull()
    expect(document.querySelector('[data-varlet-picker-host]')).toBeNull()
  })

  it('mounts DialogHost inside the themed provider without creating a fallback root', () => {
    render(
      <VarletProvider theme="dark">
        <Consumer />
      </VarletProvider>,
    )

    act(() => {
      void dialog.open('Hello')
    })

    expect(document.querySelector('[data-varlet-dialog-host]')).toBeNull()
    const message = screen.getByText('Hello')
    expect(message.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
    expect(getImperativeHostsSnapshot().map((entry) => entry.key)).toContain('dialog')
  })

  it('mounts singleton imperative hosts only once across nested VarletProviders', () => {
    const spy = vi.fn()
    function SpyHost() {
      spy()
      return <span data-testid="spy-host" />
    }

    render(
      <VarletProvider theme="light">
        <VarletProvider theme="dark">
          <Consumer />
        </VarletProvider>
      </VarletProvider>,
    )

    act(() => {
      expect(registerImperativeHost('spy-host', SpyHost)).toBe(true)
    })

    expect(spy).toHaveBeenCalledTimes(1)
    expect(screen.getAllByTestId('spy-host')).toHaveLength(1)
    expect(screen.getByTestId('consumer')).toHaveAttribute('data-theme-value', 'dark')
  })

  it('clears registered hosts cleanly when the root VarletProvider unmounts', () => {
    function SpyHost() {
      return null
    }

    const { unmount } = render(
      <VarletProvider>
        <Consumer />
      </VarletProvider>,
    )

    act(() => {
      expect(registerImperativeHost('spy-cleanup', SpyHost)).toBe(true)
    })
    expect(getImperativeHostsSnapshot().map((entry) => entry.key)).toContain('spy-cleanup')

    unmount()

    expect(getImperativeHostsSnapshot()).toHaveLength(0)
    expect(registerImperativeHost('after-unmount', SpyHost)).toBe(false)
    expect(getImperativeHostsSnapshot()).toHaveLength(0)
  })

  it('handles dialog.open() called inside a child useEffect without creating a fallback root', () => {
    function AutoOpen() {
      useEffect(() => {
        void dialog.open('Opened from effect')
      }, [])
      return null
    }

    render(
      <VarletProvider theme="dark">
        <AutoOpen />
      </VarletProvider>,
    )

    expect(document.querySelector('[data-varlet-dialog-host]')).toBeNull()
    const message = screen.getByText('Opened from effect')
    expect(message.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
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
