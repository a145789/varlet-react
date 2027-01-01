import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ChangeEvent, DragEvent, HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { useFormContext } from '../form/form-context'
import { imagePreview } from '../image-preview'
import { getUploaderStyles } from './uploader.styles'
import type { UploaderVariant } from './uploader.styles'

export type { UploaderVariant }

/**
 * How selected files are resolved into `UploaderFile` preview fields.
 * - `'default'`: synchronously attaches an object URL for preview
 * - `'file'`: attaches only the raw `File` instance without generating `url`/`cover`
 * - `'data-url'`: asynchronously reads each file as a Base64 data URL
 */
export type UploaderResolveType = 'default' | 'file' | 'data-url'

export type UploaderFileState = 'loading' | 'success' | 'error'

export type UploaderFileFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export interface UploaderFile {
  /**
   * Optional unique identifier for the file entry. Auto-generated for newly picked files.
   */
  id?: string
  /**
   * Underlying browser `File` instance when selected by the user.
   */
  file?: File
  /**
   * Display file name.
   */
  name?: string
  /**
   * Preview URL for the file (data URL, object URL, or remote URL).
   */
  url?: string
  /**
   * Optional custom cover image URL for non-image files.
   */
  cover?: string
  /**
   * MIME type of the file.
   */
  type?: string
  /**
   * Upload status indicator displayed on the thumbnail badge.
   */
  state?: UploaderFileState
  /**
   * Optional upload progress percentage (`0` to `100`).
   */
  progress?: number
  /**
   * CSS `object-fit` mode applied to the thumbnail image.
   */
  fit?: UploaderFileFit
  /**
   * Optional status message shown next to the status icon.
   */
  message?: string
}

export interface UploaderHandle {
  /**
   * Closes any active image preview opened by the uploader.
   */
  closePreview: () => void
}

export interface UploaderClassNames {
  /**
   * Custom class name for the outer root element.
   */
  root?: string
  /**
   * Custom class name for the thumbnail grid container.
   */
  grid?: string
  /**
   * Custom class name for each file preview tile.
   */
  item?: string
  /**
   * Custom class name for preview `<img>` thumbnails.
   */
  thumbnail?: string
  /**
   * Custom class name for the remove icon button.
   */
  removeButton?: string
  /**
   * Custom class name for the upload trigger button or dropzone.
   */
  trigger?: string
  /**
   * Custom class name for the upload state overlay badge.
   */
  status?: string
}

export interface UploaderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'children' | 'defaultValue'
> {
  /**
   * Controlled list of uploaded/selected files.
   */
  files?: readonly UploaderFile[]
  /**
   * Initial list of files when uncontrolled.
   * @default []
   */
  defaultFiles?: readonly UploaderFile[]
  /**
   * Callback fired whenever files are added or removed.
   */
  onFilesChange?: (files: UploaderFile[]) => void
  /**
   * Native `accept` attribute passed to `<input type="file">`.
   */
  accept?: string
  /**
   * Allows selecting multiple files at once.
   * @default false
   */
  multiple?: boolean
  /**
   * Maximum allowed file size in bytes. Oversized files trigger `onOversize` and are excluded.
   */
  maxSize?: number
  /**
   * Maximum total number of files allowed.
   */
  maxLength?: number
  /**
   * Material Design 3 visual style for preview tiles and the upload trigger.
   * @default 'standard'
   */
  variant?: UploaderVariant
  /**
   * Controls how selected browser `File` objects are resolved into `UploaderFile` entries.
   * @default 'default'
   */
  resolveType?: UploaderResolveType
  /**
   * Disables file picking and removal. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Prevents adding or removing files while preserving preview clicks. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Renders preview thumbnails for selected files.
   * @default true
   */
  preview?: boolean
  /**
   * Hides the rendered uploaded file list while keeping the upload trigger visible.
   * @default false
   */
  hideList?: boolean
  /**
   * Prevents the default image preview overlay from opening when clicking an image thumbnail.
   * @default false
   */
  preventDefaultPreview?: boolean
  /**
   * Elevation shadow level (`0`–`24`) for the `standard` variant. Defaults to level `2` when `true`.
   * @default true
   */
  elevation?: boolean | number | string
  /**
   * Enables the MD3 ripple effect on the upload trigger.
   * @default true
   */
  ripple?: boolean
  /**
   * Displays a remove button on each preview tile.
   * @default true
   */
  removable?: boolean
  /**
   * Renders a full-width drag-and-drop zone instead of a compact tile trigger.
   * @default false
   */
  dropzone?: boolean
  /**
   * Mobile camera capture hint passed to the file input.
   */
  capture?: 'user' | 'environment'
  /**
   * Optional helper label rendered inside the upload trigger/dropzone.
   */
  uploadText?: ReactNode
  /**
   * Callback fired before size/length validation to filter or transform selected files.
   */
  onBeforeFilter?: (files: UploaderFile[]) => UploaderFile[] | Promise<UploaderFile[]>
  /**
   * Callback fired before each resolved file is appended. Return `false` (or a promise resolving to `false`) to skip it.
   */
  onBeforeRead?: (file: UploaderFile) => boolean | void | Promise<boolean | void>
  /**
   * Callback fired after valid files have been read and appended.
   */
  onAfterRead?: (files: UploaderFile[]) => void
  /**
   * Callback fired for each file exceeding `maxSize`.
   */
  onOversize?: (file: UploaderFile) => void
  /**
   * Callback fired before removing a file. Return `false` (or a promise resolving to `false`) to cancel removal.
   */
  onBeforeRemove?: (file: UploaderFile, index: number) => boolean | void | Promise<boolean | void>
  /**
   * Callback fired when a file is removed.
   */
  onRemove?: (file: UploaderFile, index: number) => void
  /**
   * Callback fired when a file thumbnail or placeholder is clicked.
   */
  onClickFile?: (file: UploaderFile, index: number) => void
  /**
   * Callback fired when a file is previewed (when `preview` is enabled and not disabled).
   */
  onPreview?: (file: UploaderFile, index: number) => void
  /**
   * Callback intercepting clicks on the upload trigger button/dropzone. Call `chooseFile()` to open the native file picker.
   */
  onClickAction?: (chooseFile: () => void, event: MouseEvent<HTMLElement>) => void
  /**
   * Custom upload trigger content rendered inside the clickable trigger container.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: UploaderClassNames
  /**
   * Imperative handle ref exposing `closePreview()`.
   */
  actionsRef?: Ref<UploaderHandle>
  /**
   * Native React 19 ref to the root `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|avif|svg|bmp|ico)$/i

let nextUploaderId = 0

function createUploaderId(): string {
  nextUploaderId += 1
  return `var-upload-${nextUploaderId}`
}

function isImageFile(item: UploaderFile): boolean {
  if (item.cover) {
    return true
  }
  const mime = item.type ?? item.file?.type ?? ''
  if (mime.startsWith('image/')) {
    return true
  }
  const target = item.name ?? item.url ?? ''
  return IMAGE_EXT_RE.test(target) || target.startsWith('data:image/')
}

function UploadIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v1a2 2 0 002 2h12a2 2 0 002-2v-1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FileIcon(): ReactNode {
  return (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

function TrashIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 4h11M6 4V2.5h4V4m-5.5 0l.75 9.5h5.5L11.5 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckBadgeIcon(): ReactNode {
  return (
    <svg className="h-3 w-3 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5l3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ErrorBadgeIcon(): ReactNode {
  return (
    <svg className="h-3 w-3 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5l7 7M11.5 4.5l-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SpinnerIcon(): ReactNode {
  return (
    <svg
      className="h-3 w-3 shrink-0 animate-[var-spin_0.8s_linear_infinite]"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
      <path d="M14 8a6 6 0 00-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function createObjectUrlSafe(file: File): string | undefined {
  if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return undefined
  }
  return URL.createObjectURL(file)
}

function revokeObjectUrlSafe(url: string | undefined): void {
  if (!url || typeof URL === 'undefined' || typeof URL.revokeObjectURL !== 'function') {
    return
  }
  URL.revokeObjectURL(url)
}

function isPromiseLike<T>(value: unknown): value is PromiseLike<T> {
  return (
    value !== null &&
    (typeof value === 'object' || typeof value === 'function') &&
    typeof (value as PromiseLike<T>).then === 'function'
  )
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (typeof FileReader === 'undefined') {
      resolve('')
      return
    }
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

export function Uploader({
  files,
  defaultFiles = [],
  onFilesChange,
  accept,
  multiple = false,
  maxSize,
  maxLength,
  variant = 'standard',
  resolveType = 'default',
  disabled = false,
  readOnly = false,
  preview = true,
  hideList = false,
  preventDefaultPreview = false,
  elevation = true,
  ripple = true,
  removable = true,
  dropzone = false,
  capture,
  uploadText,
  onBeforeFilter,
  onBeforeRead,
  onAfterRead,
  onOversize,
  onBeforeRemove,
  onRemove,
  onClickFile,
  onPreview,
  onClickAction,
  children,
  className,
  classNames,
  actionsRef,
  ref,
  ...rest
}: UploaderProps): ReactNode {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const ownedUrlsRef = useRef<Set<string>>(new Set())
  const formContext = useFormContext()
  const [currentFiles, setFiles] = useControllableState<readonly UploaderFile[]>({
    value: files,
    defaultValue: defaultFiles,
    onChange: (next) => onFilesChange?.([...next]),
  })
  const latestFilesRef = useRef<readonly UploaderFile[]>(currentFiles)
  const [isDragging, setIsDragging] = useState(false)

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const isInteractive = !isDisabled && !isReadOnly
  const rippleRef = useRipple({ disabled: !isInteractive || !ripple })
  const reachedMaxLength = maxLength !== undefined && currentFiles.length >= maxLength
  const showTrigger = !reachedMaxLength
  const showFileList = preview && !hideList
  const elevationClass = variant === 'standard' ? formatElevation(elevation, 2) : undefined
  const styles = getUploaderStyles({ variant })

  useEffect(() => {
    latestFilesRef.current = currentFiles
  }, [currentFiles])

  useImperativeHandle(actionsRef, () => ({
    closePreview: () => {
      imagePreview.close()
    },
  }))

  useEffect(() => {
    const ownedUrls = ownedUrlsRef.current
    return () => {
      for (const url of ownedUrls) {
        revokeObjectUrlSafe(url)
      }
      ownedUrls.clear()
    }
  }, [])

  function commitAcceptedFiles(accepted: UploaderFile[]): void {
    if (accepted.length === 0) {
      return
    }
    const nextFiles = [...latestFilesRef.current, ...accepted]
    latestFilesRef.current = nextFiles
    setFiles(nextFiles)
    onAfterRead?.(accepted)
  }

  function applyBeforeRead(resolved: UploaderFile[]): void {
    if (!onBeforeRead) {
      commitAcceptedFiles(resolved)
      return
    }

    const checks = resolved.map((item) => ({
      item,
      result: onBeforeRead(item),
    }))
    const hasAsync = checks.some((entry) => isPromiseLike(entry.result))

    if (!hasAsync) {
      const accepted = checks.filter((entry) => entry.result !== false).map((entry) => entry.item)
      commitAcceptedFiles(accepted)
      return
    }

    void Promise.all(
      checks.map(async (entry) => ({
        item: entry.item,
        allowed: (await entry.result) !== false,
      })),
    ).then((results) => {
      const accepted = results.filter((entry) => entry.allowed).map((entry) => entry.item)
      commitAcceptedFiles(accepted)
    })
  }

  function processFilteredFiles(filtered: readonly UploaderFile[]): void {
    const baseLength = latestFilesRef.current.length
    const remaining =
      maxLength !== undefined ? Math.max(0, maxLength - baseLength) : filtered.length
    const validItems: UploaderFile[] = []

    for (const candidate of filtered) {
      if (validItems.length >= remaining) {
        break
      }

      if (maxSize !== undefined && candidate.file && candidate.file.size > maxSize) {
        onOversize?.(candidate)
        continue
      }

      validItems.push(candidate)
    }

    if (validItems.length === 0) {
      return
    }

    if (resolveType === 'data-url') {
      void Promise.all(
        validItems.map(async (item): Promise<UploaderFile> => {
          if (!item.file) {
            return item
          }
          const dataUrl = await readFileAsDataUrl(item.file)
          const isImage = item.file.type.startsWith('image/') || IMAGE_EXT_RE.test(item.file.name)
          return {
            ...item,
            url: dataUrl || undefined,
            cover: isImage && dataUrl ? dataUrl : item.cover,
          }
        }),
      ).then(applyBeforeRead)
      return
    }

    const accepted: UploaderFile[] = validItems.map((item) => {
      if (resolveType === 'file' || !item.file) {
        return item
      }

      const objectUrl = createObjectUrlSafe(item.file)
      if (objectUrl) {
        ownedUrlsRef.current.add(objectUrl)
      }

      return {
        ...item,
        url: objectUrl,
      }
    })

    applyBeforeRead(accepted)
  }

  function ingestFiles(rawFiles: readonly File[]): void {
    if (!isInteractive || rawFiles.length === 0) {
      return
    }

    const candidates: UploaderFile[] = rawFiles.map((file) => ({
      id: createUploaderId(),
      file,
      name: file.name,
      type: file.type,
    }))

    if (!onBeforeFilter) {
      processFilteredFiles(candidates)
      return
    }

    const filterResult = onBeforeFilter(candidates)
    if (isPromiseLike(filterResult)) {
      void Promise.resolve(filterResult).then(processFilteredFiles)
      return
    }
    processFilteredFiles(filterResult)
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    const list = event.target.files
    if (list && list.length > 0) {
      ingestFiles(Array.from(list))
    }
    event.target.value = ''
  }

  function handleOpenPicker(): void {
    if (!isInteractive || reachedMaxLength) {
      return
    }
    inputRef.current?.click()
  }

  function handleTriggerClick(event: MouseEvent<HTMLElement>): void {
    if (!isInteractive || reachedMaxLength) {
      return
    }
    if (onClickAction) {
      onClickAction(handleOpenPicker, event as MouseEvent<HTMLButtonElement>)
      return
    }
    handleOpenPicker()
  }

  function performRemove(index: number): void {
    const list = latestFilesRef.current
    const target = list[index]
    if (!target) {
      return
    }
    if (target.url && ownedUrlsRef.current.has(target.url)) {
      revokeObjectUrlSafe(target.url)
      ownedUrlsRef.current.delete(target.url)
    }
    const nextFiles = list.filter((_, itemIndex) => itemIndex !== index)
    latestFilesRef.current = nextFiles
    setFiles(nextFiles)
    onRemove?.(target, index)
  }

  function handleRemove(index: number): void {
    if (!isInteractive) {
      return
    }
    const target = latestFilesRef.current[index]
    if (!target) {
      return
    }
    if (!onBeforeRemove) {
      performRemove(index)
      return
    }
    const result = onBeforeRemove(target, index)
    if (isPromiseLike(result)) {
      void Promise.resolve(result).then((allowed) => {
        if (allowed !== false) {
          const currentIndex = latestFilesRef.current.indexOf(target)
          if (currentIndex !== -1) {
            performRemove(currentIndex)
          }
        }
      })
      return
    }
    if (result !== false) {
      performRemove(index)
    }
  }

  function handleFileClick(item: UploaderFile, index: number): void {
    if (isDisabled) {
      return
    }
    onClickFile?.(item, index)
    if (!preview) {
      return
    }
    onPreview?.(item, index)
    if (!preventDefaultPreview && item.url && isImageFile(item)) {
      imagePreview.open({ images: [item.url] })
    }
  }

  function handleDragOver(event: DragEvent<HTMLElement>): void {
    if (!isInteractive) {
      return
    }
    event.preventDefault()
    setIsDragging(true)
  }

  function handleDragLeave(): void {
    setIsDragging(false)
  }

  function handleDrop(event: DragEvent<HTMLElement>): void {
    event.preventDefault()
    setIsDragging(false)
    if (!isInteractive) {
      return
    }
    const dropped = Array.from(event.dataTransfer.files)
    ingestFiles(multiple ? dropped : dropped.slice(0, 1))
  }

  const triggerNode = showTrigger ? (
    children !== undefined && children !== null && !dropzone ? (
      <div
        aria-disabled={isDisabled || isReadOnly || undefined}
        data-disabled={isDisabled || isReadOnly ? '' : undefined}
        data-dragging={isDragging ? '' : undefined}
        onClick={handleTriggerClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn('inline-flex', classNames?.trigger)}
      >
        {children}
      </div>
    ) : (
      <button
        ref={rippleRef}
        type="button"
        disabled={isDisabled || isReadOnly}
        data-disabled={isDisabled || isReadOnly ? '' : undefined}
        data-dragging={isDragging ? '' : undefined}
        aria-label={typeof uploadText === 'string' ? uploadText : 'Upload file'}
        onClick={handleTriggerClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          dropzone ? styles.dropzone : styles.trigger,
          !dropzone && elevationClass,
          classNames?.trigger,
        )}
      >
        {children ?? (
          <>
            <UploadIcon className={styles.actionIcon} />
            {uploadText !== undefined && uploadText !== null && (
              <span className="truncate px-1 text-xs leading-tight">{uploadText}</span>
            )}
          </>
        )}
      </button>
    )
  ) : null

  return (
    <div
      {...rest}
      ref={ref}
      data-variant={variant}
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        capture={capture}
        disabled={isDisabled || isReadOnly}
        onChange={handleInputChange}
        className={styles.input}
      />

      {dropzone && triggerNode}

      <div className={cn(styles.grid, classNames?.grid)}>
        {showFileList &&
          currentFiles.map((item, index) => {
            const key = item.id ?? item.url ?? `${item.name ?? 'file'}-${index}`
            const displayUrl = item.cover ?? item.url
            const canRenderImage = Boolean(displayUrl) && isImageFile(item)
            const showProgress = item.progress !== undefined
            const progressPercent =
              item.state === 'success' || item.state === 'error'
                ? 100
                : Math.min(100, Math.max(0, item.progress ?? 0))

            return (
              <div key={key} className={cn(styles.item, elevationClass, classNames?.item)}>
                {canRenderImage ? (
                  <img
                    src={displayUrl}
                    alt={item.name ?? `file-${index + 1}`}
                    style={item.fit ? { objectFit: item.fit } : undefined}
                    onClick={() => handleFileClick(item, index)}
                    className={cn(styles.thumbnail, classNames?.thumbnail)}
                  />
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => handleFileClick(item, index)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        handleFileClick(item, index)
                      }
                    }}
                    className={styles.filePlaceholder}
                  >
                    <FileIcon />
                    <span className={styles.fileName}>{item.name ?? 'File'}</span>
                  </div>
                )}

                {removable && isInteractive && (
                  <button
                    type="button"
                    aria-label={`Remove ${item.name ?? `file ${index + 1}`}`}
                    onClick={(event) => {
                      event.stopPropagation()
                      handleRemove(index)
                    }}
                    className={cn(styles.removeButton, classNames?.removeButton)}
                  >
                    <TrashIcon />
                  </button>
                )}

                {showProgress && (
                  <div
                    role="progressbar"
                    aria-valuenow={progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className={styles.progressTrack}
                  >
                    <div
                      data-state={item.state}
                      style={{ width: `${progressPercent}%` }}
                      className={styles.progressBar}
                    />
                  </div>
                )}

                {item.state && (
                  <div
                    data-state={item.state}
                    className={cn(styles.stateOverlay, classNames?.status)}
                  >
                    {item.state === 'loading' && <SpinnerIcon />}
                    {item.state === 'success' && <CheckBadgeIcon />}
                    {item.state === 'error' && <ErrorBadgeIcon />}
                    {item.message && <span className="truncate">{item.message}</span>}
                  </div>
                )}
              </div>
            )
          })}

        {!dropzone && triggerNode}
      </div>
    </div>
  )
}
