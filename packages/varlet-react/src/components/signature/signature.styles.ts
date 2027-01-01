import { tv } from '../../utils/tv'

const signatureTv = tv({
  slots: {
    root: [
      'relative block h-50 w-full overflow-hidden rounded-shape-md bg-signature-background text-option-text transition-colors', // vue: --signature-background-color --signature-height --signature-border-radius --signature-stroke-color@color
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    canvas: [
      'block h-full w-full cursor-crosshair touch-none select-none',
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
