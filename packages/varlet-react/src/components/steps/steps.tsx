import { Children, createContext, isValidElement, useContext } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from 'react'
import { cn } from '../../utils/cn'
import { getStepStyles, getStepsRootClass } from './steps.styles'
import type { StepStatus, StepsDirection } from './steps.styles'

export type { StepStatus, StepsDirection }

export interface StepClassNames {
  /**
   * Custom class name for the step root container.
   */
  root?: string
  /**
   * Custom class name for the circular step badge/icon.
   */
  tag?: string
  /**
   * Custom class name for the connecting line.
   */
  line?: string
  /**
   * Custom class name for the step title text.
   */
  title?: string
  /**
   * Custom class name for the step description text.
   */
  description?: string
}

export interface StepsProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Zero-based index of the currently active step.
   * @default 0
   */
  active?: number
  /**
   * Layout direction of the step sequence.
   * @default 'horizontal'
   */
  direction?: StepsDirection
  /**
   * Custom CSS color applied to finished and active step indicators.
   */
  activeColor?: string
  /**
   * Custom CSS color applied to inactive step indicators.
   */
  inactiveColor?: string
  /**
   * Callback invoked when a user clicks a step.
   */
  onClickStep?: (index: number) => void
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Step elements (`<Step />`).
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface StepProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Overrides the automatically derived status (`'finish' | 'process' | 'wait'`).
   */
  status?: StepStatus
  /**
   * Primary title displayed for the step. Falls back to `children` when omitted.
   */
  title?: ReactNode
  /**
   * Optional secondary description text below the title.
   */
  description?: ReactNode
  /**
   * Custom icon rendered when the step status is `'finish'`.
   */
  activeIcon?: ReactNode
  /**
   * Custom icon rendered when the step status is `'process'`.
   */
  currentIcon?: ReactNode
  /**
   * Custom icon rendered when the step status is `'wait'`.
   */
  inactiveIcon?: ReactNode
  /**
   * Custom icon rendered when the step status is `'error'`.
   */
  errorIcon?: ReactNode
  /**
   * Explicit zero-based index overriding automatic order detection.
   */
  index?: number
  /**
   * Custom class name merged onto the step container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: StepClassNames
  /**
   * Label content rendered as the step title when `title` is omitted.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the step root element.
   */
  ref?: Ref<HTMLDivElement>
}

interface StepsContextValue {
  active: number
  direction: StepsDirection
  activeColor?: string
  inactiveColor?: string
  count: number
  onClickStep?: (index: number) => void
}

const StepsContext = createContext<StepsContextValue>({
  active: 0,
  direction: 'horizontal',
  count: 0,
})

const StepIndexContext = createContext<number>(0)

function CheckIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ErrorIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Guides users through a multi-step process horizontally or vertically.
 */
export function Steps({
  active = 0,
  direction = 'horizontal',
  activeColor,
  inactiveColor,
  onClickStep,
  className,
  children,
  ref,
  ...rest
}: StepsProps): ReactNode {
  const validChildren = Children.toArray(children).filter((child) => isValidElement(child))
  const contextValue: StepsContextValue = {
    active,
    direction,
    activeColor,
    inactiveColor,
    count: validChildren.length,
    onClickStep,
  }

  return (
    <StepsContext value={contextValue}>
      <div
        {...rest}
        ref={ref}
        role="list"
        data-direction={direction}
        className={cn(getStepsRootClass(direction), className)}
      >
        {validChildren.map((child, idx) => (
          <StepIndexContext key={child.key ?? idx} value={idx}>
            {child}
          </StepIndexContext>
        ))}
      </div>
    </StepsContext>
  )
}

/**
 * Individual step rendered inside `<Steps>`.
 */
export function Step({
  status: statusProp,
  title,
  description,
  activeIcon,
  currentIcon,
  inactiveIcon,
  errorIcon,
  index: indexProp,
  className,
  classNames,
  children,
  onClick,
  onKeyDown,
  ref,
  ...rest
}: StepProps): ReactNode {
  const ctx = useContext(StepsContext)
  const autoIndex = useContext(StepIndexContext)
  const stepIndex = indexProp ?? autoIndex

  const status: StepStatus =
    statusProp ??
    (stepIndex < ctx.active ? 'finish' : stepIndex === ctx.active ? 'process' : 'wait')

  const isClickable = Boolean(ctx.onClickStep)
  const isFirst = stepIndex === 0
  const isLast = stepIndex >= ctx.count - 1
  const isActive = status === 'finish' || status === 'process'
  const isBeforeLineActive = stepIndex <= ctx.active
  const isAfterLineActive = stepIndex < ctx.active

  const styles = getStepStyles(ctx.direction, status, isClickable)

  const tagStyle: CSSProperties | undefined =
    status === 'error'
      ? undefined
      : isActive && ctx.activeColor
        ? { backgroundColor: ctx.activeColor, borderColor: ctx.activeColor, color: '#ffffff' }
        : !isActive && ctx.inactiveColor
          ? { borderColor: ctx.inactiveColor, color: ctx.inactiveColor }
          : undefined

  const titleStyle: CSSProperties | undefined =
    status === 'process' && ctx.activeColor
      ? { color: ctx.activeColor }
      : status === 'wait' && ctx.inactiveColor
        ? { color: ctx.inactiveColor }
        : undefined

  const beforeLineStyle: CSSProperties | undefined =
    isBeforeLineActive && ctx.activeColor
      ? { backgroundColor: ctx.activeColor }
      : !isBeforeLineActive && ctx.inactiveColor
        ? { backgroundColor: ctx.inactiveColor }
        : undefined

  const afterLineStyle: CSSProperties | undefined =
    isAfterLineActive && ctx.activeColor
      ? { backgroundColor: ctx.activeColor }
      : !isAfterLineActive && ctx.inactiveColor
        ? { backgroundColor: ctx.inactiveColor }
        : undefined

  function renderIcon(): ReactNode {
    if (status === 'finish') {
      return activeIcon ?? <CheckIcon />
    }
    if (status === 'error') {
      return errorIcon ?? <ErrorIcon />
    }
    if (status === 'process') {
      return currentIcon ?? stepIndex + 1
    }
    return inactiveIcon ?? stepIndex + 1
  }

  function handleClick(event: MouseEvent<HTMLDivElement>): void {
    onClick?.(event)
    if (!event.defaultPrevented) {
      ctx.onClickStep?.(stepIndex)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    onKeyDown?.(event)
    if (event.defaultPrevented || !isClickable) {
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      ctx.onClickStep?.(stepIndex)
    }
  }

  const resolvedTitle = title ?? children

  return (
    <div
      {...rest}
      ref={ref}
      role="listitem"
      data-status={status}
      aria-current={status === 'process' ? 'step' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(styles.step, classNames?.root, className)}
    >
      {ctx.direction === 'horizontal' ? (
        <div className={styles.indicatorRow}>
          <div
            aria-hidden="true"
            style={beforeLineStyle}
            className={cn(
              styles.line,
              isBeforeLineActive && 'bg-primary',
              isFirst && 'invisible',
              classNames?.line,
            )}
          />
          <div style={tagStyle} className={cn(styles.tag, classNames?.tag)}>
            {renderIcon()}
          </div>
          <div
            aria-hidden="true"
            style={afterLineStyle}
            className={cn(
              styles.line,
              isAfterLineActive && 'bg-primary',
              isLast && 'invisible',
              classNames?.line,
            )}
          />
        </div>
      ) : (
        <div className={styles.indicatorRow}>
          <div style={tagStyle} className={cn(styles.tag, classNames?.tag)}>
            {renderIcon()}
          </div>
          {!isLast && (
            <div
              aria-hidden="true"
              style={afterLineStyle}
              className={cn(styles.line, isAfterLineActive && 'bg-primary', classNames?.line)}
            />
          )}
        </div>
      )}

      <div className={styles.content}>
        {resolvedTitle !== undefined && resolvedTitle !== null && resolvedTitle !== false && (
          <div style={titleStyle} className={cn(styles.title, classNames?.title)}>
            {resolvedTitle}
          </div>
        )}
        {description !== undefined && description !== null && description !== false && (
          <div className={cn(styles.description, classNames?.description)}>{description}</div>
        )}
      </div>
    </div>
  )
}
