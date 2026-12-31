import { tv } from '../../utils/tv'

const styleProviderTv = tv({
  base: 'var-style-provider',
})

export function getStyleProviderClasses(): string {
  return styleProviderTv()
}
