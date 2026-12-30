import { tv } from 'tailwind-variants'

export type UploaderVariant = 'standard' | 'outlined' | 'filled'

const uploaderTv = tv({
  slots: {
    root: [
      'inline-flex w-full flex-col gap-2',
      'data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    grid: 'flex flex-wrap gap-2.5',
    item: [
      'group relative flex h-20 w-20 shrink-0 flex-col items-center justify-center overflow-hidden rounded-[8px] text-on-surface',
      'transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--cubic-bezier)]',
    ],
    thumbnail: 'h-full w-full cursor-pointer object-cover',
    filePlaceholder:
      'flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1 p-1.5 text-center text-on-surface-variant',
    fileName: 'w-full truncate text-[12px] leading-tight',
    removeButton: [
      'absolute right-1 top-1 z-10 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-on-surface/70 text-surface',
      'transition-[background-color,scale] duration-200 ease-[var(--cubic-bezier)]',
      'hover:bg-on-surface active:scale-90 focus-visible:outline-2 focus-visible:outline-primary',
    ],
    stateOverlay: [
      'pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 px-1 py-0.5 text-[10px] font-medium leading-tight',
      'transition-[opacity,background-color] duration-200 ease-[var(--cubic-bezier)] starting:opacity-0',
      'data-[state=loading]:bg-on-surface/65 data-[state=loading]:text-surface',
      'data-[state=success]:bg-success/90 data-[state=success]:text-on-success',
      'data-[state=error]:bg-danger/90 data-[state=error]:text-on-danger',
    ],
    progressTrack: 'pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-on-surface/20',
    progressBar:
      'h-full bg-primary transition-[width] duration-200 ease-[var(--cubic-bezier)] data-[state=success]:bg-success data-[state=error]:bg-danger',
    trigger: [
      'relative flex h-20 w-20 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-[8px] text-on-surface-variant',
      'transition-[background-color,border-color,color,box-shadow] duration-200 ease-[var(--cubic-bezier)]',
      'hover:text-primary',
      'focus-visible:outline-2 focus-visible:outline-primary',
      'data-[dragging]:border-primary data-[dragging]:bg-primary/[var(--opacity-hover)] data-[dragging]:text-primary',
      'data-[disabled]:cursor-not-allowed data-[disabled]:hover:text-on-surface-variant',
    ],
    dropzone: [
      'relative flex min-h-24 w-full cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded-[8px] border border-dashed border-outline px-4 py-5 text-sm text-on-surface-variant',
      'transition-[background-color,border-color,color] duration-200 ease-[var(--cubic-bezier)]',
      'hover:border-primary hover:bg-primary/[0.08] hover:text-primary',
      'focus-visible:outline-2 focus-visible:outline-primary',
      'data-[dragging]:border-primary data-[dragging]:bg-primary/[var(--opacity-hover)] data-[dragging]:text-primary',
      'data-[disabled]:cursor-not-allowed data-[disabled]:hover:border-outline data-[disabled]:hover:text-on-surface-variant',
    ],
    input: 'hidden',
  },
  variants: {
    variant: {
      standard: {
        item: 'border border-outline-variant bg-surface-container-low [[data-theme=dark]_&]:bg-surface-container-highest',
        trigger: [
          'border border-dashed border-outline bg-surface-container-low [[data-theme=dark]_&]:bg-surface-container-highest',
          'hover:border-primary hover:bg-primary/[0.08]',
          'data-[disabled]:hover:border-outline data-[disabled]:hover:bg-surface-container-low data-[disabled]:[[data-theme=dark]_&]:hover:bg-surface-container-highest',
        ],
        dropzone: [
          'bg-surface-container-low [[data-theme=dark]_&]:bg-surface-container-highest',
          'data-[disabled]:hover:bg-surface-container-low data-[disabled]:[[data-theme=dark]_&]:hover:bg-surface-container-highest',
        ],
      },
      outlined: {
        item: 'border border-outline bg-transparent',
        trigger: [
          'border border-outline bg-transparent',
          'hover:border-primary hover:bg-primary/[0.06]',
          'data-[disabled]:hover:border-outline data-[disabled]:hover:bg-transparent',
        ],
        dropzone: 'bg-transparent data-[disabled]:hover:bg-transparent',
      },
      filled: {
        item: 'border border-transparent bg-surface-container-highest',
        trigger: [
          'border border-transparent bg-surface-container-highest',
          'hover:bg-on-surface/[0.08]',
          'data-[disabled]:hover:bg-surface-container-highest',
        ],
        dropzone: 'bg-surface-container-highest data-[disabled]:hover:bg-surface-container-highest',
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
