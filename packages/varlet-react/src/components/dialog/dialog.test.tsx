import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { zhCN } from '../../locale/zh-CN'
import { VarletProvider } from '../../provider/varlet-provider'
import { StyleProvider } from '../style-provider'
import { Dialog, dialog } from './index'

describe('Dialog', () => {
  it('renders controlled dialog with locale default title and buttons', () => {
    render(
      <VarletProvider locale={enUS}>
        <Dialog open message="Are you sure?" />
      </VarletProvider>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText(enUS.dialogTitle)).toBeInTheDocument()
    expect(screen.getByText('Are you sure?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: enUS.dialogConfirmButtonText })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: enUS.dialogCancelButtonText })).toBeInTheDocument()
  })

  it('keeps default action buttons primary and respects custom button variants', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <Dialog open message="Default actions" />
      </VarletProvider>,
    )

    const defaultConfirm = screen.getByRole('button', { name: enUS.dialogConfirmButtonText })
    const defaultCancel = screen.getByRole('button', { name: enUS.dialogCancelButtonText })
    expect(defaultConfirm).toHaveClass('text-primary', 'ml-2')
    expect(defaultConfirm).not.toHaveClass('bg-primary')
    expect(defaultCancel).toHaveClass('text-primary', 'ml-2')
    expect(defaultCancel).not.toHaveClass('bg-primary')

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          message="Custom actions"
          confirmButtonProps={{ color: 'primary', variant: 'filled' }}
          cancelButtonProps={{ color: 'primary', variant: 'outlined' }}
        />
      </VarletProvider>,
    )

    const filledConfirm = screen.getByRole('button', { name: enUS.dialogConfirmButtonText })
    const outlinedCancel = screen.getByRole('button', { name: enUS.dialogCancelButtonText })
    expect(filledConfirm).toHaveClass('bg-primary', 'text-on-primary', 'ml-2')
    expect(filledConfirm).not.toHaveClass('text-primary')
    expect(outlinedCancel).toHaveClass('border-current', 'text-primary', 'ml-2')
    expect(outlinedCancel).not.toHaveClass('bg-primary')

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog open message="Custom text color" confirmButtonProps={{ textColor: '#123456' }} />
      </VarletProvider>,
    )

    const tintedConfirm = screen.getByRole('button', { name: enUS.dialogConfirmButtonText })
    expect(tintedConfirm.style.color).toBe('#123456')
    expect(screen.getByRole('button', { name: enUS.dialogCancelButtonText })).toHaveClass(
      'text-primary',
    )
  })

  it('uses zh-CN locale defaults when provided', () => {
    render(
      <VarletProvider locale={zhCN}>
        <Dialog open message="确定删除吗？" />
      </VarletProvider>,
    )

    expect(screen.getByText(zhCN.dialogTitle)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: zhCN.dialogConfirmButtonText })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: zhCN.dialogCancelButtonText })).toBeInTheDocument()
  })

  it('fires onConfirm, onCancel, and onOpenChange callbacks', () => {
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    const onOpenChange = vi.fn()

    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          title="Confirm Action"
          message="Proceed?"
          onConfirm={onConfirm}
          onCancel={onCancel}
          onOpenChange={onOpenChange}
        />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          title="Confirm Action"
          message="Proceed?"
          onConfirm={onConfirm}
          onCancel={onCancel}
          onOpenChange={onOpenChange}
        />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('supports onBeforeClose interception with callback done()', () => {
    const onOpenChange = vi.fn()
    let finishClose!: () => void

    render(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          message="Wait before closing"
          onOpenChange={onOpenChange}
          onBeforeClose={(_action, done) => {
            finishClose = done
          }}
        />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(onOpenChange).not.toHaveBeenCalled()

    act(() => {
      finishClose()
    })
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('supports onBeforeClose returning false to prevent close', () => {
    const onOpenChange = vi.fn()

    render(
      <VarletProvider locale={enUS}>
        <Dialog open message="Blocked" onOpenChange={onOpenChange} onBeforeClose={() => false} />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('supports showCloseButton with inline SVG and custom classNames slots', () => {
    render(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          title="Styled"
          message="Body"
          showCloseButton
          classNames={{
            popup: 'custom-popup',
            title: 'custom-title',
            message: 'custom-message',
            actions: 'custom-actions',
          }}
        />
      </VarletProvider>,
    )

    const popup = screen.getByRole('dialog')
    expect(popup).toHaveClass('custom-popup', 'w-78', 'rounded-shape-xl')
    expect(screen.getByText('Styled')).toHaveClass('custom-title', 'text-xl', 'text-on-surface-ink')
    expect(screen.getByText('Body')).toHaveClass('custom-message')
    expect(screen.getByRole('button', { name: 'Close' }).querySelector('svg')).toBeInTheDocument()
  })

  it('supports compound subcomponents', () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Compound Title</Dialog.Title>
            <Dialog.Description>Compound Description</Dialog.Description>
            <Dialog.Close>Dismiss</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>,
    )

    expect(screen.getByText('Compound Title')).toBeInTheDocument()
    expect(screen.getByText('Compound Description')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dismiss' })).toBeInTheDocument()
  })

  it('supports imperative dialog.open() resolving confirm and cancel', async () => {
    render(
      <VarletProvider locale={enUS}>
        <div>App</div>
      </VarletProvider>,
    )

    let confirmPromise!: Promise<'confirm' | 'cancel' | 'close'>
    act(() => {
      confirmPromise = dialog.open({ title: 'Imperative', message: 'Confirm me' })
    })

    expect(await screen.findByText('Confirm me')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(await confirmPromise).toBe('confirm')

    let cancelPromise!: Promise<'confirm' | 'cancel' | 'close'>
    act(() => {
      cancelPromise = dialog.open('Cancel me')
    })

    expect(await screen.findByText('Cancel me')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(await cancelPromise).toBe('cancel')

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('supports messageAlign in both flat Dialog and imperative dialog.open()', async () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <Dialog open message="Centered body" messageAlign="center" />
      </VarletProvider>,
    )

    const centered = screen.getByText('Centered body')
    expect(centered).toHaveAttribute('data-message-align', 'center')
    expect(centered).toHaveClass('text-center')

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog open message="Right body" messageAlign="right" />
      </VarletProvider>,
    )

    const rightAligned = screen.getByText('Right body')
    expect(rightAligned).toHaveAttribute('data-message-align', 'right')
    expect(rightAligned).toHaveClass('text-right')

    rerender(
      <VarletProvider locale={enUS}>
        <div>Host</div>
      </VarletProvider>,
    )

    let promise!: Promise<'confirm' | 'cancel' | 'close'>
    act(() => {
      promise = dialog.open({ message: 'Imperative center', messageAlign: 'center' })
    })

    const imperativeMsg = await screen.findByText('Imperative center')
    expect(imperativeMsg).toHaveAttribute('data-message-align', 'center')
    expect(imperativeMsg).toHaveClass('text-center')
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(await promise).toBe('confirm')
  })

  it('applies width, style, dialogStyle, and overlayStyle props', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          message="Sized dialog"
          width={400}
          style={{ padding: 8 }}
          dialogStyle={{ padding: 12, backgroundColor: 'red' }}
          overlayStyle={{ backgroundColor: 'blue' }}
        />
      </VarletProvider>,
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog.style.width).toBe('400px')
    expect(dialog.style.padding).toBe('12px')
    expect(dialog.style.backgroundColor).toBe('red')
    const backdrop = document.querySelector('.bg-scrim') as HTMLElement
    expect(backdrop.style.backgroundColor).toBe('blue')

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog open message="Sized dialog" width="50%" />
      </VarletProvider>,
    )
    expect(screen.getByRole('dialog').style.width).toBe('50%')
  })

  it('supports overlay={false}, onClickOverlay, onKeyEscape, and ...rest forwarding', () => {
    const onClickOverlay = vi.fn()
    const onKeyEscape = vi.fn()
    const onOpenChange = vi.fn()

    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          message="With overlay"
          data-testid="custom-dialog"
          aria-describedby="custom-desc"
          closeOnClickOverlay={false}
          closeOnEscape={false}
          onClickOverlay={onClickOverlay}
          onKeyEscape={onKeyEscape}
          onOpenChange={onOpenChange}
        />
      </VarletProvider>,
    )

    const popup = screen.getByTestId('custom-dialog')
    expect(popup).toHaveAttribute('aria-describedby', 'custom-desc')

    const backdrop = document.querySelector('.bg-scrim') as HTMLElement
    fireEvent.click(backdrop)
    expect(onClickOverlay).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })
    expect(onKeyEscape).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog open message="No overlay" overlay={false} lockScroll={false} />
      </VarletProvider>,
    )
    expect(document.querySelector('.bg-scrim')).not.toBeInTheDocument()
  })

  it('supports onOpenChangeComplete, onOpened, and onClosed callbacks', async () => {
    const onOpenChangeComplete = vi.fn()
    const onOpened = vi.fn()
    const onClosed = vi.fn()

    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <Dialog
          open={false}
          message="Lifecycle"
          onOpenChangeComplete={onOpenChangeComplete}
          onOpened={onOpened}
          onClosed={onClosed}
        />
      </VarletProvider>,
    )

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog
          open
          message="Lifecycle"
          onOpenChangeComplete={onOpenChangeComplete}
          onOpened={onOpened}
          onClosed={onClosed}
        />
      </VarletProvider>,
    )

    await waitFor(() => {
      expect(onOpened).toHaveBeenCalledTimes(1)
    })
    expect(onOpenChangeComplete).toHaveBeenCalledWith(true)

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog
          open={false}
          message="Lifecycle"
          onOpenChangeComplete={onOpenChangeComplete}
          onOpened={onOpened}
          onClosed={onClosed}
        />
      </VarletProvider>,
    )

    await waitFor(() => {
      expect(onClosed).toHaveBeenCalledTimes(1)
    })
    expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
  })

  it('supports dialog.setDefaultOptions and dialog.resetDefaultOptions', async () => {
    dialog.setDefaultOptions({ title: 'Default Title', confirmButtonText: 'OK!' })

    render(
      <VarletProvider locale={enUS}>
        <div>Host</div>
      </VarletProvider>,
    )

    try {
      let firstPromise!: Promise<'confirm' | 'cancel' | 'close'>
      act(() => {
        firstPromise = dialog.open('First')
      })

      expect(await screen.findByText('Default Title')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'OK!' })).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: 'OK!' }))
      expect(await firstPromise).toBe('confirm')

      dialog.resetDefaultOptions()

      let secondPromise!: Promise<'confirm' | 'cancel' | 'close'>
      act(() => {
        secondPromise = dialog.open('Second')
      })

      expect(await screen.findByText(enUS.dialogTitle)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: enUS.dialogConfirmButtonText })).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: enUS.dialogConfirmButtonText }))
      expect(await secondPromise).toBe('confirm')
    } finally {
      dialog.resetDefaultOptions()
      dialog.close()
    }
  })

  it('portals into the nearest VarletProvider theme wrapper, including nested providers', () => {
    const { unmount } = render(
      <VarletProvider theme="dark">
        <Dialog open message="Dark portal" />
      </VarletProvider>,
    )

    const darkDialog = screen.getByRole('dialog')
    expect(darkDialog.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
    unmount()

    render(
      <VarletProvider theme="dark">
        <VarletProvider theme="light">
          <Dialog open message="Nested light portal" />
        </VarletProvider>
      </VarletProvider>,
    )

    const nestedLightDialog = screen.getByRole('dialog')
    expect(nestedLightDialog.closest('[data-theme]')).toHaveAttribute('data-theme', 'light')
  })

  it('portals compound Dialog.Portal and imperative dialog.open() inside VarletProvider', async () => {
    const { unmount } = render(
      <VarletProvider theme="dark">
        <Dialog.Root defaultOpen>
          <Dialog.Portal>
            <Dialog.Popup>
              <Dialog.Title>Compound Dark</Dialog.Title>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </VarletProvider>,
    )

    expect(screen.getByRole('dialog').closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
    unmount()

    render(
      <VarletProvider theme="dark" locale={enUS}>
        <div>Host</div>
      </VarletProvider>,
    )

    try {
      act(() => {
        void dialog.open('Imperative dark')
      })

      const imperativeDialog = await screen.findByRole('dialog')
      expect(imperativeDialog.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
    } finally {
      dialog.close()
    }
  })

  it('portals inside StyleProvider to inherit styleVars and falls back to document.body outside providers', () => {
    const { unmount } = render(
      <StyleProvider data-testid="style-scope" styleVars={{ '--color-primary': '#123456' }}>
        <Dialog open message="Styled portal" />
      </StyleProvider>,
    )

    const styleScope = screen.getByTestId('style-scope')
    const styledDialog = screen.getByRole('dialog')
    expect(styleScope.contains(styledDialog)).toBe(true)
    expect(styleScope.style.getPropertyValue('--color-primary')).toBe('#123456')
    unmount()

    render(<Dialog open message="Standalone portal" />)
    const standaloneDialog = screen.getByRole('dialog')
    expect(standaloneDialog.closest('[data-theme]')).toBeNull()
    expect(document.body.contains(standaloneDialog)).toBe(true)
  })
})
