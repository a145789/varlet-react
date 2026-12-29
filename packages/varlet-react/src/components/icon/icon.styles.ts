import { tv } from 'tailwind-variants'

const iconTv = tv({
  base: 'inline-block shrink-0 leading-none select-none align-middle',
})

export function getIconClasses(): string {
  return iconTv()
}
