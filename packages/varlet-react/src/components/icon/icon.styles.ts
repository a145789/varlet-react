import { tv } from '../../utils/tv'

const iconTv = tv({
  base: 'inline-block shrink-0 text-xl leading-none select-none align-middle',
})

export function getIconClasses(): string {
  return iconTv()
}
