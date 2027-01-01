import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getResultStyles, RESULT_COLOR_MAP } from './result.styles'
import type { ResultSlots, ResultType } from './result.styles'

export type { ResultType }

export interface ResultProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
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
   * Enables the built-in illustration animation: ring sweep and checkmark draw for `success`;
   * every other status keeps a static ring and runs one 1200ms icon motion (`warning` shakes,
   * `info`/`error`/`empty` pulse, `question` tilts right and returns). Disabled renders the final
   * static illustration immediately.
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

const RESULT_ICONS: Record<Exclude<ResultType, 'success'>, { viewBox: string; d: string }> = {
  info: {
    viewBox: '2 3.6 20 20',
    d: 'M11,9H13V7H11M11,20H13V11H11V20Z',
  },
  warning: {
    viewBox: '-6 -4 35 35',
    d: 'M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61M1,11',
  },
  error: {
    viewBox: '2 2 20 20',
    d: 'M19,3V5H19V19M17,8.4L13.4,12L17,15.6L15.6,17L12,13.4L8.4,17L7,15.6L10.6,12L7,8.4L8.4,7L12,10.6L15.6,7L17,8.4Z',
  },
  question: {
    viewBox: '-3 -3 30 30',
    d: 'M10,19H13V22H10V19M12,2C17.35,2.22 19.68,7.62 16.5,11.67C15.67,12.67 14.33,13.33 13.67,14.17C13,15 13,16 13,17H10C10,15.33 10,13.92 10.67,12.92C11.33,11.92 12.67,11.33 13.5,10.67C15.92,8.43 15.32,5.26 12,5A3,3 0 0,0 9,8H6A6,6 0 0,1 12,2Z',
  },
  empty: {
    viewBox: '-4 -4 32 32',
    d: 'M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z',
  },
}

const RESULT_ICON_ANIMATIONS: Record<Exclude<ResultType, 'success'>, string> = {
  info: 'var-result-icon-pulse',
  warning: 'var-result-icon-shake',
  error: 'var-result-icon-pulse',
  question: 'var-result-icon-tilt',
  empty: 'var-result-icon-pulse',
}

interface ResultIllustrationProps {
  type: ResultType
  animation: boolean
  size: string
  styles: ResultSlots
}

/**
 * Built-in status illustration mirroring Vue Varlet's `Result.vue` structure: a content-box
 * bordered frame (`circleSize = size * 0.9`, `borderSize = size * 0.05`) wrapping the success
 * checkmark layers or the status icon. Only `success` gets the bordered sweep layers; the other
 * statuses render Vue's static tinted ring with a one-shot icon motion.
 */
function ResultIllustration({ type, animation, size, styles }: ResultIllustrationProps): ReactNode {
  const palette = RESULT_COLOR_MAP[type]
  const circleSize = `calc(${size} * 0.9)`
  const borderSize = `calc(${size} * 0.05)`
  const icon = type === 'success' ? null : RESULT_ICONS[type]
  const iconAnimation = type !== 'success' && animation ? RESULT_ICON_ANIMATIONS[type] : undefined

  return (
    <div
      role="img"
      aria-label={type}
      className={cn(styles.frame, palette.frame)}
      style={{ width: circleSize, height: circleSize, borderWidth: borderSize }}
    >
      {type === 'success' ? (
        <>
          <span data-result-part="cover-left" className={styles.coverLeft} />
          <span
            data-result-part="line-tip"
            className={cn(styles.line, styles.lineTip, palette.fg, 'var-result-success-tip')}
            style={{
              animationDuration: animation ? '760ms' : '0ms',
              borderRadius: `calc(${borderSize} * 0.625)`,
            }}
          />
          <span
            data-result-part="line-long"
            className={cn(styles.line, styles.lineLong, palette.fg, 'var-result-success-long')}
            style={{
              animationDuration: animation ? '770ms' : '0ms',
              borderRadius: `calc(${borderSize} * 0.625)`,
            }}
          />
          <span
            data-result-part="circle"
            className={cn(styles.tintCircle, palette.tint)}
            style={{
              left: `calc(${borderSize} * -1)`,
              top: `calc(${borderSize} * -1)`,
              borderWidth: borderSize,
            }}
          />
          {/* Vue's success-line-fix is a background-colored bar over the check elbow. It also
              seals the cover-left/cover-right seam gaps, keeping the solid base frame hidden
              at rest. */}
          <span data-result-part="line-fix" className={styles.lineFix} />
          <span
            data-result-part="cover-right"
            className={cn(styles.coverRight, 'var-result-sweep')}
            style={{ animationDuration: animation ? '4250ms' : '0ms' }}
          />
        </>
      ) : icon ? (
        <svg
          data-result-part="icon"
          viewBox={icon.viewBox}
          aria-hidden="true"
          focusable="false"
          className={cn(styles.icon, iconAnimation)}
        >
          <path className={palette.fg} d={icon.d} />
        </svg>
      ) : null}
    </div>
  )
}

/**
 * Feedback result screen with built-in MD3 illustrations for all 6 status types.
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
  ...rest
}: ResultProps): ReactNode {
  const styles = getResultStyles()
  const resolvedSize = toSizeUnit(imageSize) ?? '80px'

  return (
    <div
      {...rest}
      ref={ref}
      data-result-type={type}
      className={cn(styles.root, className)}
      style={style}
    >
      <div
        className={cn(styles.imageContainer, !image && styles.image)}
        style={image ? undefined : { width: resolvedSize, height: resolvedSize }}
      >
        {image ?? (
          <ResultIllustration
            key={type}
            type={type}
            animation={animation}
            size={resolvedSize}
            styles={styles}
          />
        )}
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
