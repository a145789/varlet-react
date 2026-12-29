import { tv } from 'tailwind-variants'

const styleProviderTv = tv({
  base: 'var-style-provider',
})

export function getStyleProviderClasses(): string {
  return styleProviderTv()
}
