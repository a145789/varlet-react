import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { imagePreview } from '../image-preview'
import { Uploader } from './index'
import type { UploaderHandle } from './index'

describe('Uploader', () => {
  it('reads selected files, enforces maxSize, and fires callbacks', () => {
    const onFilesChange = vi.fn()
    const onAfterRead = vi.fn()
    const onOversize = vi.fn()

    const { container } = render(
      <Uploader
        multiple
        maxSize={100}
        onFilesChange={onFilesChange}
        onAfterRead={onAfterRead}
        onOversize={onOversize}
      />,
    )

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    const smallFile = new File(['hello'], 'photo.png', { type: 'image/png' })
    const bigFile = new File(['x'.repeat(200)], 'huge.png', { type: 'image/png' })

    fireEvent.change(fileInput, { target: { files: [smallFile, bigFile] } })

    expect(onOversize).toHaveBeenCalledTimes(1)
    expect(onOversize.mock.calls[0][0].name).toBe('huge.png')
    expect(onAfterRead).toHaveBeenCalledTimes(1)
    expect(onAfterRead.mock.calls[0]).toHaveLength(1)
    expect(onFilesChange).toHaveBeenCalledTimes(1)
    expect(onFilesChange.mock.calls[0][0][0].name).toBe('photo.png')
  })

  it('removes files and hides trigger when maxLength is reached', () => {
    const onRemove = vi.fn()
    const onClickFile = vi.fn()

    render(
      <Uploader
        defaultFiles={[
          { id: '1', name: 'doc.pdf', type: 'application/pdf', state: 'success', message: 'Done' },
        ]}
        maxLength={1}
        uploadText="Upload"
        onRemove={onRemove}
        onClickFile={onClickFile}
      />,
    )

    expect(screen.queryByRole('button', { name: 'Upload' })).not.toBeInTheDocument()
    expect(screen.getByText('doc.pdf')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()

    fireEvent.click(screen.getByText('doc.pdf'))
    expect(onClickFile).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Remove doc.pdf' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(screen.queryByText('doc.pdf')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Upload' })).toBeInTheDocument()
  })

  it('supports dropzone mode and disables interactions when disabled', () => {
    const onFilesChange = vi.fn()
    const { rerender } = render(
      <Uploader dropzone uploadText="Drop files here" onFilesChange={onFilesChange} />,
    )

    const dropButton = screen.getByRole('button', { name: 'Drop files here' })
    const file = new File(['abc'], 'note.txt', { type: 'text/plain' })

    fireEvent.drop(dropButton, {
      dataTransfer: { files: [file] },
    })

    expect(onFilesChange).toHaveBeenCalledTimes(1)
    expect(screen.getByText('note.txt')).toBeInTheDocument()

    rerender(<Uploader disabled uploadText="Upload" />)
    expect(screen.getByRole('button', { name: 'Upload' })).toBeDisabled()
  })

  it('supports standard, outlined, and filled variants', () => {
    const { container, rerender } = render(<Uploader variant="standard" uploadText="Std" />)
    expect(container.firstChild).toHaveAttribute('data-variant', 'standard')
    expect(screen.getByRole('button', { name: 'Std' })).toHaveClass('shadow-elevation-2')

    rerender(<Uploader variant="outlined" uploadText="Out" />)
    expect(container.firstChild).toHaveAttribute('data-variant', 'outlined')
    expect(screen.getByRole('button', { name: 'Out' })).toHaveClass(
      'border-outline',
      'bg-transparent',
    )

    rerender(<Uploader variant="filled" uploadText="Fill" />)
    expect(container.firstChild).toHaveAttribute('data-variant', 'filled')
    expect(screen.getByRole('button', { name: 'Fill' })).toHaveClass('bg-surface-container-highest')
  })

  it('uses the uploader background token instead of dark arbitrary variants', () => {
    const { rerender } = render(
      <Uploader
        uploadText="Upload"
        defaultFiles={[{ id: '1', name: 'doc.pdf', type: 'application/pdf' }]}
      />,
    )

    const trigger = screen.getByRole('button', { name: 'Upload' })
    expect(trigger).toHaveClass('bg-[var(--uploader-standard-background)]')
    expect(trigger).toHaveClass('data-[disabled]:hover:bg-[var(--uploader-standard-background)]')
    expect(trigger.className).not.toContain('data-theme=')
    expect(trigger).not.toHaveClass('bg-surface-container-low')
    expect(trigger).not.toHaveClass('bg-surface-container-highest')

    const item = screen.getByText('doc.pdf').closest('.group') as HTMLElement
    expect(item).not.toBeNull()
    expect(item).toHaveClass('bg-[var(--uploader-standard-background)]')
    expect(item.className).not.toContain('data-theme=')

    rerender(<Uploader dropzone uploadText="Drop files" />)
    const dropzone = screen.getByRole('button', { name: 'Drop files' })
    expect(dropzone).toHaveClass('bg-[var(--uploader-standard-background)]')
    expect(dropzone).toHaveClass('data-[disabled]:hover:bg-[var(--uploader-standard-background)]')
    expect(dropzone.className).not.toContain('data-theme=')

    rerender(<Uploader dropzone disabled uploadText="Drop files" />)
    expect(screen.getByRole('button', { name: 'Drop files' })).toHaveClass(
      'data-[disabled]:hover:bg-[var(--uploader-standard-background)]',
    )
  })

  it('supports resolveType file and data-url modes', async () => {
    const onAfterReadFile = vi.fn()
    const { container, rerender } = render(
      <Uploader resolveType="file" onAfterRead={onAfterReadFile} />,
    )

    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const txtFile = new File(['hello'], 'note.txt', { type: 'text/plain' })
    fireEvent.change(input, { target: { files: [txtFile] } })

    expect(onAfterReadFile).toHaveBeenCalledTimes(1)
    expect(onAfterReadFile.mock.calls[0][0][0].url).toBeUndefined()
    expect(onAfterReadFile.mock.calls[0][0][0].file).toBe(txtFile)

    const onAfterReadDataUrl = vi.fn()
    rerender(<Uploader resolveType="data-url" onAfterRead={onAfterReadDataUrl} />)
    const imgFile = new File(['png-bytes'], 'avatar.png', { type: 'image/png' })
    fireEvent.change(container.querySelector('input[type="file"]') as HTMLInputElement, {
      target: { files: [imgFile] },
    })

    await waitFor(() => {
      expect(onAfterReadDataUrl).toHaveBeenCalledTimes(1)
    })
    expect(onAfterReadDataUrl.mock.calls[0][0][0].url).toMatch(/^data:image\/png;base64,/)
    expect(onAfterReadDataUrl.mock.calls[0][0][0].cover).toMatch(/^data:image\/png;base64,/)
  })

  it('supports onBeforeFilter, onBeforeRead, and onBeforeRemove hooks (sync and async)', async () => {
    const onFilesChange = vi.fn()
    const onBeforeFilter = vi.fn(async (items: readonly { name?: string }[]) =>
      items.filter((item) => item.name !== 'skip.txt'),
    )
    const onBeforeRead = vi.fn((item: { name?: string }) => item.name !== 'block.txt')
    const onBeforeRemove = vi.fn(() => false)
    const onRemove = vi.fn()

    const { container } = render(
      <Uploader
        multiple
        onFilesChange={onFilesChange}
        onBeforeFilter={onBeforeFilter}
        onBeforeRead={onBeforeRead}
        onBeforeRemove={onBeforeRemove}
        onRemove={onRemove}
      />,
    )

    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const keepFile = new File(['1'], 'keep.txt', { type: 'text/plain' })
    const skipFile = new File(['2'], 'skip.txt', { type: 'text/plain' })
    const blockFile = new File(['3'], 'block.txt', { type: 'text/plain' })

    fireEvent.change(input, { target: { files: [keepFile, skipFile, blockFile] } })

    await waitFor(() => {
      expect(onFilesChange).toHaveBeenCalledTimes(1)
    })
    expect(onBeforeFilter).toHaveBeenCalledTimes(1)
    expect(onBeforeRead).toHaveBeenCalledTimes(2)
    expect(onFilesChange.mock.calls[0][0]).toHaveLength(1)
    expect(onFilesChange.mock.calls[0][0][0].name).toBe('keep.txt')

    fireEvent.click(screen.getByRole('button', { name: 'Remove keep.txt' }))
    expect(onBeforeRemove).toHaveBeenCalledTimes(1)
    expect(onRemove).not.toHaveBeenCalled()
    expect(screen.getByText('keep.txt')).toBeInTheDocument()
  })

  it('supports onClickAction, hideList, elevation, ripple, progress, fit, and ...rest', () => {
    const chooseSpy = vi.fn()
    const onClickAction = vi.fn((chooseFile: () => void) => {
      chooseSpy()
      expect(typeof chooseFile).toBe('function')
    })
    const rootRef = createRef<HTMLDivElement>()

    const { rerender } = render(
      <Uploader
        ref={rootRef}
        data-testid="uploader-root"
        aria-label="Document uploader"
        uploadText="Pick"
        elevation={6}
        ripple={false}
        onClickAction={onClickAction}
        defaultFiles={[
          {
            id: 'img-1',
            name: 'pic.png',
            url: 'https://example.com/pic.png',
            type: 'image/png',
            state: 'loading',
            progress: 45,
            fit: 'contain',
          },
        ]}
      />,
    )

    const root = screen.getByTestId('uploader-root')
    expect(rootRef.current).toBe(root)
    expect(root).toHaveAttribute('aria-label', 'Document uploader')
    expect(screen.getByRole('button', { name: 'Pick' })).toHaveClass('shadow-elevation-6')
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '45')
    expect(screen.getByAltText('pic.png')).toHaveStyle({ objectFit: 'contain' })

    fireEvent.click(screen.getByRole('button', { name: 'Pick' }))
    expect(onClickAction).toHaveBeenCalledTimes(1)
    expect(chooseSpy).toHaveBeenCalledTimes(1)

    rerender(
      <Uploader
        hideList
        elevation={false}
        uploadText="Pick"
        defaultFiles={[
          {
            id: 'img-1',
            name: 'pic.png',
            url: 'https://example.com/pic.png',
            type: 'image/png',
          },
        ]}
      />,
    )
    expect(screen.queryByAltText('pic.png')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Pick' })).not.toHaveClass('shadow-elevation-2')
  })

  it('supports onPreview, preventDefaultPreview, and actionsRef.closePreview()', () => {
    const openSpy = vi.spyOn(imagePreview, 'open').mockImplementation(() => {})
    const closeSpy = vi.spyOn(imagePreview, 'close').mockImplementation(() => {})
    const onPreview = vi.fn()
    const actionsRef = createRef<UploaderHandle>()

    const { rerender } = render(
      <Uploader
        actionsRef={actionsRef}
        onPreview={onPreview}
        defaultFiles={[
          {
            id: 'img-1',
            name: 'photo.png',
            url: 'https://example.com/photo.png',
            type: 'image/png',
          },
        ]}
      />,
    )

    fireEvent.click(screen.getByAltText('photo.png'))
    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(openSpy).toHaveBeenCalledWith({ images: ['https://example.com/photo.png'] })

    actionsRef.current?.closePreview()
    expect(closeSpy).toHaveBeenCalledTimes(1)

    openSpy.mockClear()
    rerender(
      <Uploader
        actionsRef={actionsRef}
        onPreview={onPreview}
        preventDefaultPreview
        defaultFiles={[
          {
            id: 'img-1',
            name: 'photo.png',
            url: 'https://example.com/photo.png',
            type: 'image/png',
          },
        ]}
      />,
    )

    fireEvent.click(screen.getByAltText('photo.png'))
    expect(onPreview).toHaveBeenCalledTimes(2)
    expect(openSpy).not.toHaveBeenCalled()

    openSpy.mockRestore()
    closeSpy.mockRestore()
  })

  it('avoids nested button when custom children button is passed and keeps progress above overlay', async () => {
    const fileA = { id: 'a', name: 'a.txt', type: 'text/plain' }
    const fileB = {
      id: 'b',
      name: 'b.txt',
      type: 'text/plain',
      state: 'loading' as const,
      progress: 60,
    }
    let resolveRemoveA: ((ok: boolean) => void) | undefined
    const onRemove = vi.fn()

    render(
      <Uploader
        defaultFiles={[fileA, fileB]}
        onBeforeRemove={(item) => {
          if (item.id === 'a') {
            return new Promise<boolean>((resolve) => {
              resolveRemoveA = resolve
            })
          }
          return true
        }}
        onRemove={onRemove}
      >
        <button type="button">Custom Upload</button>
      </Uploader>,
    )

    // Custom trigger should not nest <button> inside <button>
    const customBtn = screen.getByRole('button', { name: 'Custom Upload' })
    expect(customBtn.closest('button')).toBe(customBtn)
    expect(customBtn.parentElement?.tagName).not.toBe('BUTTON')

    // Progress track should sit above state overlay
    expect(screen.getByRole('progressbar')).toHaveClass('z-10')

    // Async onBeforeRemove removes by identity even if order shifts
    fireEvent.click(screen.getByRole('button', { name: 'Remove a.txt' }))
    fireEvent.click(screen.getByRole('button', { name: 'Remove b.txt' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(onRemove.mock.calls[0][0].id).toBe('b')

    resolveRemoveA?.(true)
    await waitFor(() => {
      expect(onRemove).toHaveBeenCalledTimes(2)
    })
    expect(onRemove.mock.calls[1][0].id).toBe('a')
  })
})
