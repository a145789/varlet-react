import { tv } from 'tailwind-variants'

const signatureTv = tv({
  slots: {
    root: [
      'relative block w-full overflow-hidden rounded-shape-md border border-outline bg-surface-container-low text-on-surface transition-colors',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    canvas: [
      'block h-full w-full cursor-crosshair touch-none select-none text-[var(--signature-stroke-color)]',
      'data-[disabled]:cursor-not-allowed',
    ],
  },
})

export interface SignatureSlots {
  root: string
  canvas: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Signature.
 */
export function getSignatureStyles(): SignatureSlots {
  const slots = signatureTv()
  return {
    root: slots.root(),
    canvas: slots.canvas(),
  }
}
