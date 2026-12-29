import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { zhCN } from '../../locale/zh-CN'
import { VarletProvider } from '../../provider/varlet-provider'
import { ActionSheet, actionSheet } from './index'
import type { ActionSheetAction, ActionSheetResult } from './index'

const sampleActions: ActionSheetAction[] = [
  { name: 'Edit', key: 'edit' },
  { name: 'Share', key: 'share', color: 'rgb(255, 0, 0)' },
  { name: 'Delete', key: 'delete', disabled: true },
]

describe('ActionSheet', () => {
  it('renders locale default title and cancel button when open', () => {
    render(
      <VarletProvider locale={enUS}>
        <ActionSheet open actions={sampleActions} />
      </VarletProvider>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText(enUS.actionSheetTitle)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled()
    expect(screen.getByRole('button', { name: enUS.dialogCancelButtonText })).toBeInTheDocument()
  })

  it('uses zh-CN locale defaults and hides title when title={null}', () => {
    render(
      <VarletProvider locale={zhCN}>
        <ActionSheet open title={null} actions={sampleActions} />
      </VarletProvider>,
    )

    expect(screen.queryByText(zhCN.actionSheetTitle)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: zhCN.dialogCancelButtonText })).toBeInTheDocument()
  })

  it('fires onSelect and closes on action click by default, ignores disabled items', () => {
    const onSelect = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <VarletProvider locale={enUS}>
        <ActionSheet open actions={sampleActions} onSelect={onSelect} onOpenChange={onOpenChange} />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onSelect).not.toHaveBeenCalled()
    expect(onOpenChange).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Share' }))
    expect(onSelect).toHaveBeenCalledWith(sampleActions[1], 1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('keeps open when closeOnClickAction is false', () => {
    const onSelect = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <VarletProvider locale={enUS}>
        <ActionSheet
          open
          actions={sampleActions}
          closeOnClickAction={false}
          onSelect={onSelect}
          onOpenChange={onOpenChange}
        />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    expect(onSelect).toHaveBeenCalledWith(sampleActions[0], 0)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('applies custom color, classNames slots, safeArea, and hides cancelButton when false', () => {
    render(
      <VarletProvider locale={enUS}>
        <ActionSheet
          open
          title="Options"
          actions={sampleActions}
          cancelButton={false}
          safeArea
          className="custom-sheet"
          classNames={{
            backdrop: 'custom-backdrop',
            popup: 'slot-popup',
            title: 'slot-title',
            action: 'slot-action',
          }}
        />
      </VarletProvider>,
    )

    const popup = screen.getByRole('dialog')
    expect(popup).toHaveClass('custom-sheet', 'slot-popup', 'pb-[env(safe-area-inset-bottom)]')
    expect(document.querySelector('.custom-backdrop')).toBeInTheDocument()
    expect(screen.getByText('Options')).toHaveClass('slot-title')
    expect(screen.getByRole('button', { name: 'Share' })).toHaveClass('slot-action')
    expect(screen.getByRole('button', { name: 'Share' })).toHaveStyle({ color: 'rgb(255, 0, 0)' })
    expect(
      screen.queryByRole('button', { name: enUS.dialogCancelButtonText }),
    ).not.toBeInTheDocument()
  })

  it('closes on Escape and cancel button click', () => {
    const onOpenChange = vi.fn()

    render(
      <VarletProvider locale={enUS}>
        <ActionSheet open actions={sampleActions} onOpenChange={onOpenChange} />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: enUS.dialogCancelButtonText }))
    expect(onOpenChange).toHaveBeenCalledWith(false)

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })
    expect(onOpenChange).toHaveBeenCalledTimes(2)
  })

  it('supports imperative actionSheet.open() resolving selected action and close', async () => {
    render(
      <VarletProvider locale={enUS}>
        <div />
      </VarletProvider>,
    )

    let selectPromise!: Promise<ActionSheetResult>
    act(() => {
      selectPromise = actionSheet.open({ title: 'Pick', actions: sampleActions })
    })

    expect(await screen.findByText('Pick')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    expect(await selectPromise).toEqual(sampleActions[0])

    let cancelPromise!: Promise<ActionSheetResult>
    act(() => {
      cancelPromise = actionSheet.open({ title: 'Pick again', actions: sampleActions })
    })

    expect(await screen.findByText('Pick again')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: enUS.dialogCancelButtonText }))
    expect(await cancelPromise).toBe('close')

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('supports imperative actionSheet.close()', async () => {
    render(
      <VarletProvider locale={enUS}>
        <div />
      </VarletProvider>,
    )

    let promise!: Promise<ActionSheetResult>
    act(() => {
      promise = actionSheet.open({ title: 'Dismiss me', actions: sampleActions })
    })

    expect(await screen.findByText('Dismiss me')).toBeInTheDocument()
    act(() => {
      actionSheet.close()
    })
    expect(await promise).toBe('close')
  })
})
