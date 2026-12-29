import { isURL } from '@varlet/shared'
import { useEffect, useState } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getIconClasses } from './icon.styles'

export interface IconProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Icon name from `@varlet/icons` or an image URL.
   * When a URL is provided, an `<img>` element is rendered automatically.
   */
  name?: string
  /**
   * Icon size. Numbers are converted to `px`.
   */
  size?: number | string
  /**
   * Icon foreground color (font icons only).
   */
  color?: string
  /**
   * Icon font class namespace.
   * @default 'var-icon'
   */
  namespace?: string
  /**
   * Transition duration in milliseconds when `name` changes.
   * Set to a positive number to enable the shrink-swap transition.
   * @default 0
   */
  transition?: number
  /**
   * Custom animation class applied while transitioning between icon names.
   * Defaults to `'var-icon-shrinking'`.
   */
  animationClassName?: string
  /**
   * Accessible alternative text used when rendering an image URL icon.
   * @default ''
   */
  alt?: string
  /**
   * Native React 19 ref to the rendered `<i>` or `<img>` element.
   */
  ref?: Ref<HTMLElement>
}

export function Icon({
  name,
  size,
  color,
  namespace = 'var-icon',
  transition = 0,
  animationClassName,
  alt = '',
  className,
  style,
  ref,
  ...rest
}: IconProps): ReactNode {
  const [displayedName, setDisplayedName] = useState<string | undefined>(name)
  const [isShrinking, setIsShrinking] = useState(false)

  const duration = Math.max(0, Number(transition) || 0)
  const effectiveName = duration > 0 ? displayedName : name

  useEffect(() => {
    if (duration <= 0 || name === displayedName) {
      return
    }

    const startTimer = window.setTimeout(() => {
      setIsShrinking(true)
    }, 0)

    const swapTimer = window.setTimeout(() => {
      setDisplayedName(name)
      setIsShrinking(false)
    }, duration)

    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(swapTimer)
    }
  }, [name, displayedName, duration])

  const sizeUnit = toSizeUnit(size)
  const isImage = isURL(effectiveName)
  const shrinkingClass = isShrinking ? (animationClassName ?? 'var-icon-shrinking') : undefined

  const mergedStyle: CSSProperties = {
    ...(color !== undefined ? { color } : undefined),
    ...(sizeUnit !== undefined ? { fontSize: sizeUnit } : undefined),
    ...(isImage && sizeUnit !== undefined ? { width: sizeUnit, height: sizeUnit } : undefined),
    ...(duration > 0 ? { transitionDuration: `${duration}ms` } : undefined),
    ...style,
  }

  if (isImage) {
    return (
      <img
        ref={ref as Ref<HTMLImageElement>}
        src={effectiveName}
        alt={alt}
        className={cn(
          getIconClasses(),
          'object-cover',
          namespace,
          `${namespace}--set`,
          `${namespace}__image`,
          shrinkingClass,
          className,
        )}
        style={mergedStyle}
        {...rest}
      />
    )
  }

  return (
    <i
      ref={ref}
      aria-hidden={rest['aria-label'] ? undefined : true}
      className={cn(
        getIconClasses(),
        namespace,
        `${namespace}--set`,
        effectiveName ? `${namespace}-${effectiveName}` : undefined,
        shrinkingClass,
        className,
      )}
      style={mergedStyle}
      {...rest}
    />
  )
}
