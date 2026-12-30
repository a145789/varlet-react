import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Uploader } from './index'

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
    expect(screen.getByRole('button', { name: 'Std' })).toHaveClass('var-elevation-2')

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
})
