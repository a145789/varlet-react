import type { CSSProperties, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getResultStyles, RESULT_COLOR_MAP } from './result.styles'
import type { ResultType } from './result.styles'

export type { ResultType }

export interface ResultProps {
  /**
   * Result status illustration preset.
   * @default 'success'
   */
  type?: ResultType
  /**
   * Primary heading text or node.
   */
  title?: ReactNode
  /**
   * Secondary explanatory description text or node.
   */
  description?: ReactNode
  /**
   * Custom image or illustration slot replacing the default inline SVG.
   */
  image?: ReactNode
  /**
   * Width and height of the default illustration container (numbers default to `px`).
   * @default 80
   */
  imageSize?: number | string
  /**
   * Action buttons or extra footer content rendered below the description.
   */
  footer?: ReactNode
  /**
   * Enables subtle pulsing halo animation around the built-in status illustration.
   * @default true
   */
  animation?: boolean
  /**
   * Custom class name merged on the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline styles applied to the root element.
   */
  style?: CSSProperties
  /**
   * Optional body content rendered between description and footer.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

function ResultIllustration({
  type,
  animation,
}: {
  type: ResultType
  animation: boolean
}): ReactNode {
  const palette = RESULT_COLOR_MAP[type]

  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" fill="none" role="img" aria-label={type}>
      <circle
        cx="48"
        cy="48"
        r="44"
        fill={palette.bg}
        opacity="0.65"
        className={animation ? 'origin-center animate-pulse' : undefined}
      />
      <circle cx="48" cy="48" r="34" fill={palette.bg} stroke={palette.border} strokeWidth="2.5" />
      {type === 'info' && (
        <g stroke={palette.fg} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="48" cy="34" r="2" fill={palette.fg} stroke="none" />
          <path d="M48 44v18" />
        </g>
      )}
      {type === 'success' && (
        <path
          d="M34 49.5 43.5 59 63 39"
          stroke={palette.fg}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {type === 'warning' && (
        <g>
          <path d="M48 31v21" stroke={palette.fg} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="48" cy="61" r="2.8" fill={palette.fg} />
        </g>
      )}
      {type === 'error' && (
        <path
          d="M37 37l22 22M59 37L37 59"
          stroke={palette.fg}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}
      {type === 'question' && (
        <g>
          <path
            d="M39.5 39a8.5 8.5 0 1 1 12.6 7.4c-2.6 1.5-4.1 3.2-4.1 6.1v1.5"
            stroke={palette.fg}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="63" r="2.6" fill={palette.fg} />
        </g>
      )}
      {type === 'empty' && (
        <g stroke={palette.fg} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M30 43.5 48 33l18 10.5v16L48 70l-18-10.5v-16Z" />
          <path d="M30 43.5 48 54l18-10.5" />
          <path d="M48 54v16" />
          <path d="M39 38.2 57 48.7" strokeOpacity="0.6" />
        </g>
      )}
    </svg>
  )
}

/**
 * Feedback result screen with built-in MD3 inline SVG illustrations for all 6 status types.
 */
export function Result({
  type = 'success',
  title,
  description,
  image,
  imageSize = 80,
  footer,
  animation = true,
  className,
  style,
  children,
  ref,
}: ResultProps): ReactNode {
  const styles = getResultStyles()
  const resolvedSize = toSizeUnit(imageSize) ?? '80px'

  return (
    <div ref={ref} data-result-type={type} className={cn(styles.root, className)} style={style}>
      <div
        className={styles.imageContainer}
        style={image ? undefined : { width: resolvedSize, height: resolvedSize }}
      >
        {image ?? <ResultIllustration type={type} animation={animation} />}
      </div>

      {title !== undefined && title !== null && <h3 className={styles.title}>{title}</h3>}
      {description !== undefined && description !== null && (
        <p className={styles.description}>{description}</p>
      )}
      {children}
      {footer !== undefined && footer !== null && <div className={styles.footer}>{footer}</div>}
    </div>
  )
}
