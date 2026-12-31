import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getFieldDecoratorStyles } from './field-decorator.styles'
import type { FieldSize, FieldVariant } from './field-decorator.styles'

export type { FieldSize, FieldVariant }

export interface FieldDecoratorLabelRenderProps {
  className: string
  'data-floating'?: ''
  'data-focused'?: ''
  'data-disabled'?: ''
  'data-invalid'?: ''
  children: ReactNode
}

export interface FieldDecoratorClassNames {
  root?: string
  wrapper?: string
  label?: string
  message?: string
}

export interface FieldDecoratorProps {
  variant: FieldVariant
  size: FieldSize
  label?: ReactNode
  htmlFor?: string
  renderLabel?: (props: FieldDecoratorLabelRenderProps) => ReactNode
  required?: boolean
  focused: boolean
  floating: boolean
  disabled?: boolean
  readOnly?: boolean
  invalid?: boolean
  multiline?: boolean
  prefix?: ReactNode
  suffix?: ReactNode
  hint?: ReactNode
  errorMessage?: ReactNode
  countText?: string
  onControlClick?: (event: MouseEvent<HTMLDivElement>) => void
  /**
   * Native React 19 ref to the inner control wrapper element.
   */
  wrapperRef?: Ref<HTMLDivElement>
  className?: string
  classNames?: FieldDecoratorClassNames
  children: ReactNode
}

const PREFIX_GAP_PX = 8

function assignRef<T>(target: Ref<T> | undefined, value: T | null): (() => void) | void {
  if (typeof target === 'function') {
    return target(value)
  }
  if (target != null) {
    target.current = value
  }
}

export function FieldDecorator({
  variant,
  size,
  label,
  htmlFor,
  renderLabel,
  required = false,
  focused,
  floating,
  disabled = false,
  readOnly = false,
  invalid = false,
  multiline = false,
  prefix,
  suffix,
  hint,
  errorMessage,
  countText,
  onControlClick,
  wrapperRef: externalWrapperRef,
  className,
  classNames,
  children,
}: FieldDecoratorProps): ReactNode {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const prefixRef = useRef<HTMLSpanElement | null>(null)

  function setWrapperRef(node: HTMLDivElement | null): () => void {
    wrapperRef.current = node
    const cleanupExternal = assignRef(externalWrapperRef, node)
    return () => {
      wrapperRef.current = null
      if (typeof cleanupExternal === 'function') {
        cleanupExternal()
      } else {
        assignRef(externalWrapperRef, null)
      }
    }
  }

  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''
  const hasPrefix = prefix !== undefined && prefix !== null && prefix !== false
  const hasSuffix = suffix !== undefined && suffix !== null && suffix !== false
  const hasError =
    invalid &&
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasHint = hint !== undefined && hint !== null && hint !== false && hint !== ''
  const hasCount = countText !== undefined && countText !== ''
  const showFooter = hasError || hasHint || hasCount

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) {
      return
    }

    if (!hasPrefix || !hasLabel) {
      wrapper.style.removeProperty('--var-field-prefix-offset')
      return
    }

    const node = prefixRef.current
    if (!node) {
      wrapper.style.removeProperty('--var-field-prefix-offset')
      return
    }

    const updateOffset = (): void => {
      const width = node.offsetWidth
      if (width > 0) {
        wrapper.style.setProperty('--var-field-prefix-offset', `${width + PREFIX_GAP_PX}px`)
      } else {
        wrapper.style.removeProperty('--var-field-prefix-offset')
      }
    }

    updateOffset()

    if (typeof ResizeObserver === 'undefined') {
      return
    }

    const observer = new ResizeObserver(updateOffset)
    observer.observe(node)
    return () => {
      observer.disconnect()
    }
  }, [hasPrefix, hasLabel])

  const styles = getFieldDecoratorStyles({ variant, size, multiline, hasLabel })

  const floatingAttr = floating ? '' : undefined
  const focusedAttr = focused ? '' : undefined
  const disabledAttr = disabled ? '' : undefined
  const readOnlyAttr = readOnly ? '' : undefined
  const invalidAttr = invalid ? '' : undefined

  const labelContent = (
    <>
      {label}
      {required && (
        <span className={styles.requiredMark} aria-hidden="true">
          *
        </span>
      )}
    </>
  )

  const labelProps: FieldDecoratorLabelRenderProps = {
    className: cn(styles.label, classNames?.label),
    'data-floating': floatingAttr,
    'data-focused': focusedAttr,
    'data-disabled': disabledAttr,
    'data-invalid': invalidAttr,
    children: labelContent,
  }

  return (
    <div
      className={cn(styles.root, classNames?.root, className)}
      data-floating={floatingAttr}
      data-focused={focusedAttr}
      data-disabled={disabledAttr}
      data-readonly={readOnlyAttr}
      data-invalid={invalidAttr}
    >
      <div
        ref={setWrapperRef}
        className={cn(styles.wrapper, classNames?.wrapper)}
        onClick={onControlClick}
        data-floating={floatingAttr}
        data-focused={focusedAttr}
        data-disabled={disabledAttr}
        data-readonly={readOnlyAttr}
        data-invalid={invalidAttr}
      >
        {hasPrefix && (
          <span ref={prefixRef} className={styles.affix}>
            {prefix}
          </span>
        )}

        <div className={styles.middle}>{children}</div>

        {hasLabel &&
          (renderLabel ? renderLabel(labelProps) : <label htmlFor={htmlFor} {...labelProps} />)}

        {hasSuffix && <span className={styles.affix}>{suffix}</span>}

        {variant === 'outlined' ? (
          <fieldset
            aria-hidden="true"
            className={styles.fieldset}
            data-floating={floatingAttr}
            data-focused={focusedAttr}
            data-disabled={disabledAttr}
            data-invalid={invalidAttr}
          >
            {hasLabel && (
              <legend className={styles.legend} data-floating={floatingAttr}>
                <span className={styles.legendText}>
                  {label}
                  {required && ' *'}
                </span>
              </legend>
            )}
          </fieldset>
        ) : (
          <>
            <span
              aria-hidden="true"
              className={styles.line}
              data-disabled={disabledAttr}
              data-invalid={invalidAttr}
            />
            <span
              aria-hidden="true"
              className={styles.focusLine}
              data-focused={focusedAttr}
              data-invalid={invalidAttr}
            />
          </>
        )}
      </div>

      {showFooter && (
        <div className={styles.footer}>
          {(hasError || hasHint) && (
            <span
              className={cn(styles.message, classNames?.message)}
              data-invalid={invalidAttr}
              role={hasError ? 'alert' : undefined}
            >
              {hasError ? errorMessage : hint}
            </span>
          )}
          {hasCount && <span className={styles.count}>{countText}</span>}
        </div>
      )}
    </div>
  )
}
