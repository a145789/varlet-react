import { tv } from '../../utils/tv'

export type AvatarPresetSize = 'mini' | 'small' | 'normal' | 'large'
export type AvatarSize = AvatarPresetSize | number
export type AvatarFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

const avatarTv = tv({
  base: [
    'relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none',
    'bg-primary text-avatar-text',
    'transition-[background-color] duration-250',
  ],
  variants: {
    size: {
      mini: 'size-7',
      small: 'size-9',
      normal: 'size-12',
      large: 'size-16',
    },
    round: {
      true: 'rounded-full',
      false: 'rounded-shape-xs',
    },
    bordered: {
      true: '[border:2px_solid_var(--color-avatar-border)]',
      false: '',
    },
    hoverable: {
      true: 'transition-[transform] duration-200 hover:[transform:scale(1.1)] cursor-pointer',
      false: '',
    },
  },
  defaultVariants: {
    size: 'normal',
    round: true,
    bordered: false,
    hoverable: false,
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
  hoverable?: boolean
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
