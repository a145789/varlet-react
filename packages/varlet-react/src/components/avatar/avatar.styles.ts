import { tv } from 'tailwind-variants'

export type AvatarPresetSize = 'mini' | 'small' | 'normal' | 'large'
export type AvatarSize = AvatarPresetSize | number
export type AvatarFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

const avatarTv = tv({
  base: [
    'relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none',
    'bg-surface-container-highest text-on-surface-variant font-medium leading-none',
    'transition-[background-color,color,border-color] duration-200',
  ],
  variants: {
    size: {
      mini: 'w-7 h-7 text-xs',
      small: 'w-9 h-9 text-sm',
      normal: 'w-12 h-12 text-md',
      large: 'w-16 h-16 text-lg',
    },
    round: {
      true: 'rounded-full',
      false: 'rounded-[4px]',
    },
    bordered: {
      true: 'border-2 border-surface',
      false: '',
    },
  },
  defaultVariants: {
    size: 'normal',
    round: true,
    bordered: false,
  },
})

const avatarImageTv = tv({
  base: 'w-full h-full',
  variants: {
    fit: {
      fill: 'object-fill',
      contain: 'object-contain',
      cover: 'object-cover',
      none: 'object-none',
      'scale-down': 'object-scale-down',
    },
  },
  defaultVariants: {
    fit: 'cover',
  },
})

const avatarGroupTv = tv({
  base: 'inline-flex items-center',
  variants: {
    vertical: {
      true: 'flex-col',
      false: 'flex-row',
    },
  },
  defaultVariants: {
    vertical: false,
  },
})

export interface AvatarStyleOptions {
  size?: AvatarPresetSize
  round?: boolean
  bordered?: boolean
}

export function getAvatarClasses(options: AvatarStyleOptions = {}): string {
  return avatarTv(options)
}

export function getAvatarImageClasses(fit: AvatarFit = 'cover'): string {
  return avatarImageTv({ fit })
}

export function getAvatarGroupClasses(vertical = false): string {
  return avatarGroupTv({ vertical })
}
