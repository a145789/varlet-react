import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { zhCN } from '../../locale/zh-CN'
import { VarletProvider } from '../../provider/varlet-provider'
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
    expect(popup).toHaveClass('custom-popup')
    expect(screen.getByText('Styled')).toHaveClass('custom-title')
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
    const backdrop = document.querySelector('.bg-black\\/60') as HTMLElement
    expect(backdrop.style.backgroundColor).toBe('blue')

    rerender(
      <VarletProvider locale={enUS}>
        <Dialog open message="Sized dialog" width="50%" />
      </VarletProvider>,
    )
    expect(screen.getByRole('dialog').style.width).toBe('50%')
  })
})
