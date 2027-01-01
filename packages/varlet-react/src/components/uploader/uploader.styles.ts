import { tv } from '../../utils/tv'

export type UploaderVariant = 'standard' | 'outlined' | 'filled'

const uploaderTv = tv({
  slots: {
    root: ['inline-flex w-full flex-col gap-2'],
    grid: 'flex flex-wrap',
    item: [
      'group relative flex h-20 w-20 shrink-0 flex-col items-center justify-center overflow-hidden rounded-shape-sm text-on-surface', // vue: --uploader-file-size --uploader-file-border-radius
      'mr-2.5 mb-2.5', // vue: --uploader-file-margin
      'transition-[background-color,border-color,box-shadow] duration-200 ease-standard',
    ],
    thumbnail: 'h-full w-full cursor-pointer object-cover', // vue: --uploader-file-cover-fit@object-fit
    actionIcon: 'size-6 shrink-0', // vue: --uploader-action-icon-size
    filePlaceholder:
      'flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1 p-2.5 text-center text-on-surface-variant', // vue: --uploader-file-name-padding --uploader-file-name-color@color --uploader-file-text-align@text-align
    fileName: 'w-full truncate text-xs leading-tight', // vue: --uploader-file-name-font-size
    removeButton: [
      'absolute right-0 top-0 z-20 inline-flex size-6 cursor-pointer items-center justify-center', // vue: --uploader-file-close-size
      'bg-uploader-close-background text-uploader-close-icon text-sm leading-[inherit]', // vue: --uploader-file-close-background@background-color --uploader-file-close-icon-color --uploader-file-close-icon-font-size
      'transition-[background-color,scale] duration-200 ease-standard',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    stateOverlay: [
      'pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 px-1 py-0.5 text-2xs font-medium leading-tight',
      'transition-[opacity,background-color] duration-200 ease-standard starting:opacity-0',
      'data-[state=loading]:bg-on-surface/65 data-[state=loading]:text-surface',
      'data-[state=success]:bg-success/90 data-[state=success]:text-on-success',
      'data-[state=error]:bg-danger/90 data-[state=error]:text-on-danger',
    ],
    progressTrack: 'pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1 bg-disabled', // vue: --uploader-file-indicator-height --uploader-file-indicator-normal-color
    progressBar: [
      'h-full bg-primary', // vue: --uploader-file-progress-color
      'data-[state=success]:bg-success', // vue: --uploader-file-indicator-success-color
      'data-[state=error]:bg-danger', // vue: --uploader-file-indicator-error-color
      'transition-[width] duration-200 ease-standard',
    ],
    trigger: [
      'relative flex h-20 w-20 shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-shape-sm text-on-surface-variant', // vue: --uploader-file-size --uploader-file-border-radius --uploader-action-icon-color
      'mr-2.5 mb-2.5', // vue: --uploader-action-margin
      'transition-[background-color,border-color,color,box-shadow] duration-200 ease-standard',
      'var-state-layer',
      'focus-visible:outline-2 focus-visible:outline-primary',
      'data-[dragging]:border-primary data-[dragging]:bg-primary/[var(--opacity-hover)] data-[dragging]:text-primary',
      'data-[disabled]:cursor-not-allowed',
      'data-[disabled]:bg-disabled data-[disabled]:text-text-disabled', // vue: --uploader-disabled-color --uploader-disabled-text-color
    ],
    dropzone: [
      'relative flex min-h-24 w-full cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded-shape-sm border border-dashed border-outline px-4 py-5 text-sm leading-[inherit] text-on-surface-variant',
      'transition-[background-color,border-color,color] duration-200 ease-standard',
      'var-state-layer',
      'focus-visible:outline-2 focus-visible:outline-primary',
      'data-[dragging]:border-primary data-[dragging]:bg-primary/[var(--opacity-hover)] data-[dragging]:text-primary',
      'data-[disabled]:cursor-not-allowed',
      'data-[disabled]:bg-disabled data-[disabled]:text-text-disabled',
    ],
    input: 'hidden',
  },
  variants: {
    variant: {
      standard: {
        item: 'bg-uploader-surface', // vue: --uploader-file-cover-background@background-color --uploader-file-name-background@background-color
        trigger: 'bg-uploader-surface', // vue: --uploader-action-background@background-color
        dropzone: 'bg-uploader-surface', // vue: --uploader-action-background@background-color
      },
      outlined: {
        item: 'border border-outline bg-transparent', // vue: --uploader-outline-color@border-color --uploader-outlined-background@background-color
        trigger: 'border border-outline bg-transparent', // vue: --uploader-outline-color@border-color --uploader-outlined-background@background-color
        dropzone: 'bg-transparent',
      },
      filled: {
        item: 'border border-transparent bg-surface-container-highest', // vue: --uploader-filled-background@background-color
        trigger: 'border border-transparent bg-surface-container-highest', // vue: --uploader-filled-background@background-color
        dropzone: 'bg-surface-container-highest', // vue: --uploader-filled-background@background-color
      },
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export interface UploaderSlots {
  root: string
  grid: string
  item: string
  thumbnail: string
  actionIcon: string
  filePlaceholder: string
  fileName: string
  removeButton: string
  stateOverlay: string
  progressTrack: string
  progressBar: string
  trigger: string
  dropzone: string
  input: string
}

export interface GetUploaderStylesOptions {
  variant?: UploaderVariant
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Uploader.
 */
export function getUploaderStyles(options: GetUploaderStylesOptions = {}): UploaderSlots {
  const slots = uploaderTv({ variant: options.variant ?? 'standard' })
  return {
    root: slots.root(),
    grid: slots.grid(),
    item: slots.item(),
    thumbnail: slots.thumbnail(),
    actionIcon: slots.actionIcon(),
    filePlaceholder: slots.filePlaceholder(),
    fileName: slots.fileName(),
    removeButton: slots.removeButton(),
    stateOverlay: slots.stateOverlay(),
    progressTrack: slots.progressTrack(),
    progressBar: slots.progressBar(),
    trigger: slots.trigger(),
    dropzone: slots.dropzone(),
    input: slots.input(),
  }
}
