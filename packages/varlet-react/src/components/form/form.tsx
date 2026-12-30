import { Field as BaseField } from '@base-ui/react/field'
import { Form as BaseForm } from '@base-ui/react/form'
import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { FormEvent, FormEventHandler, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { validateRules } from '../../utils/validation'
import type { ValidationRule } from '../../utils/validation'
import { FormContext, useFormContext } from './form-context'
import type { FieldRegistration, FormContextValue } from './form-context'
import { getFieldStyles, getFormStyles } from './form.styles'

export interface FormHandle {
  /**
   * Validates all registered `<Field>` items and resolves to `true` if every field passes.
   */
  validate: () => Promise<boolean>
  /**
   * Resets all registered `<Field>` items and clears their validation messages.
   */
  reset: () => void
  /**
   * Clears validation messages on all registered `<Field>` items without resetting values.
   */
  resetValidation: () => void
}

export interface FormProps extends Omit<
  HTMLAttributes<HTMLFormElement>,
  'onSubmit' | 'onReset' | 'children'
> {
  /**
   * Disables all descendant form controls that read `useFormContext()`.
   * @default false
   */
  disabled?: boolean
  /**
   * Marks all descendant form controls that read `useFormContext()` as read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * Scrolls the first (`'start'`) or last (`'end'`) invalid field into view when validation or submit fails.
   */
  scrollToError?: 'start' | 'end'
  /**
   * Vertical scroll offset subtracted when scrolling to an invalid field (number in `px` or CSS unit string).
   * @default 0
   */
  scrollToErrorOffsetY?: number | string
  /**
   * Native form submit handler.
   */
  onSubmit?: FormEventHandler<HTMLFormElement>
  /**
   * Callback fired when the form is reset.
   */
  onReset?: () => void
  /**
   * Called after validating all registered `<Field>` items on form submit.
   * When provided, native form submission is prevented automatically.
   */
  onValidationSubmit?: (valid: boolean) => void
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Form contents.
   */
  children?: ReactNode
  /**
   * Native React 19 ref exposing imperative `FormHandle` methods.
   */
  ref?: Ref<FormHandle>
}

export interface FieldClassNames {
  /**
   * Custom class name for the root field container.
   */
  root?: string
  /**
   * Custom class name for the field label element.
   */
  label?: string
  /**
   * Custom class name for the control wrapper element.
   */
  control?: string
  /**
   * Custom class name for the helper description element.
   */
  description?: string
  /**
   * Custom class name for the validation error message element.
   */
  error?: string
  /**
   * Custom class name for the secondary extra message element.
   */
  extraMessage?: string
}

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onReset' | 'children'> {
  /**
   * Field identifier passed to Base UI `Field.Root`.
   */
  name?: string
  /**
   * Accessible label displayed above the control.
   */
  label?: ReactNode
  /**
   * Optional helper text displayed below the control.
   */
  description?: ReactNode
  /**
   * Current field value validated against `rules` when `form.validate()` runs.
   */
  value?: unknown
  /**
   * Sync/async validator function(s) or Standard Schema v1 object(s) (Zod, Valibot, ArkType).
   */
  rules?: ValidationRule | readonly ValidationRule[]
  /**
   * Externally controlled error message that takes precedence over internal validation errors.
   */
  errorMessage?: ReactNode
  /**
   * Secondary helper or extra message rendered alongside or below the error message.
   */
  extraMessage?: ReactNode
  /**
   * Disables the field and overrides the parent form's `disabled` state when `true`.
   * @default false
   */
  disabled?: boolean
  /**
   * Marks the field as read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * Displays a semantic required indicator next to the label.
   * @default false
   */
  required?: boolean
  /**
   * Callback fired when the parent `<Form>` invokes `reset()`.
   */
  onReset?: () => void
  /**
   * Control element rendered inside the field.
   */
  children: ReactNode
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: FieldClassNames
  /**
   * Native React 19 ref to the rendered field root `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

function parseScrollOffsetY(offset: number | string | undefined): number {
  if (offset === undefined) {
    return 0
  }
  if (typeof offset === 'number') {
    return Number.isFinite(offset) ? offset : 0
  }
  const trimmed = offset.trim()
  if (trimmed === '') {
    return 0
  }
  const parsed = Number.parseFloat(trimmed)
  if (!Number.isFinite(parsed)) {
    return 0
  }
  if (trimmed.endsWith('rem')) {
    return parsed * 16
  }
  return parsed
}

function getParentScroller(element: HTMLElement): HTMLElement | Window {
  let parent = element.parentElement
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const style = window.getComputedStyle(parent)
    const overflowY = style.overflowY
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      parent.scrollHeight > parent.clientHeight
    ) {
      return parent
    }
    parent = parent.parentElement
  }
  return window
}

function scrollFieldIntoView(
  element: HTMLElement,
  direction: 'start' | 'end',
  offsetY: number | string | undefined,
): void {
  const parsedOffset = parseScrollOffsetY(offsetY)
  const scroller = getParentScroller(element)
  const rect = element.getBoundingClientRect()

  if (scroller === window) {
    if (typeof window.scrollTo === 'function' && parsedOffset !== 0) {
      const targetTop =
        direction === 'end'
          ? rect.bottom + window.scrollY - window.innerHeight - parsedOffset
          : rect.top + window.scrollY - parsedOffset
      window.scrollTo({ top: targetTop, behavior: 'smooth' })
      return
    }
    if (typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ block: direction, behavior: 'smooth' })
      return
    }
    if (typeof window.scrollTo === 'function') {
      const targetTop =
        direction === 'end'
          ? rect.bottom + window.scrollY - window.innerHeight - parsedOffset
          : rect.top + window.scrollY - parsedOffset
      window.scrollTo({ top: targetTop, behavior: 'smooth' })
    }
    return
  }

  const scrollerEl = scroller as HTMLElement
  const scrollerRect = scrollerEl.getBoundingClientRect()
  const targetTop =
    direction === 'end'
      ? rect.bottom - scrollerRect.bottom + scrollerEl.scrollTop - parsedOffset
      : rect.top - scrollerRect.top + scrollerEl.scrollTop - parsedOffset

  if (typeof scrollerEl.scrollTo === 'function') {
    scrollerEl.scrollTo({ top: targetTop, behavior: 'smooth' })
  } else if (typeof element.scrollIntoView === 'function') {
    element.scrollIntoView({ block: direction, behavior: 'smooth' })
  }
}

export function Form({
  disabled = false,
  readOnly = false,
  scrollToError,
  scrollToErrorOffsetY = 0,
  onSubmit,
  onReset,
  onValidationSubmit,
  className,
  children,
  ref,
  ...rest
}: FormProps): ReactNode {
  const fieldsRef = useRef<Set<FieldRegistration>>(new Set())

  async function validate(): Promise<boolean> {
    const fields = Array.from(fieldsRef.current)
    const results = await Promise.all(fields.map((field) => field.validate()))

    if (scrollToError) {
      let targetIndex = -1
      if (scrollToError === 'start') {
        targetIndex = results.findIndex((valid) => !valid)
      } else {
        for (let i = results.length - 1; i >= 0; i -= 1) {
          if (!results[i]) {
            targetIndex = i
            break
          }
        }
      }

      if (targetIndex > -1) {
        const targetEl = fields[targetIndex].getElement()
        if (targetEl) {
          scrollFieldIntoView(targetEl, scrollToError, scrollToErrorOffsetY)
        }
      }
    }

    return results.every(Boolean)
  }

  function reset(): void {
    fieldsRef.current.forEach((field) => {
      field.reset()
    })
  }

  function resetValidation(): void {
    fieldsRef.current.forEach((field) => {
      field.resetValidation()
    })
  }

  function register(field: FieldRegistration): () => void {
    fieldsRef.current.add(field)
    return () => {
      fieldsRef.current.delete(field)
    }
  }

  useImperativeHandle(ref, () => ({
    validate,
    reset,
    resetValidation,
  }))

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    if (onValidationSubmit) {
      event.preventDefault()
      onSubmit?.(event)
      void validate().then((valid) => {
        onValidationSubmit(valid)
      })
      return
    }

    onSubmit?.(event)
  }

  function handleReset(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    reset()
    onReset?.()
  }

  const contextValue: FormContextValue = {
    disabled,
    readOnly,
    register,
  }

  return (
    <FormContext value={contextValue}>
      <BaseForm
        {...rest}
        className={cn(getFormStyles(), className)}
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        {children}
      </BaseForm>
    </FormContext>
  )
}

export function Field({
  name,
  label,
  description,
  value,
  rules,
  errorMessage,
  extraMessage,
  disabled = false,
  readOnly = false,
  required = false,
  onReset,
  children,
  className,
  classNames,
  ref,
  ...rest
}: FieldProps): ReactNode {
  const formContext = useFormContext()
  const [validationError, setValidationError] = useState('')
  const rootElRef = useRef<HTMLDivElement | null>(null)
  const latestRef = useRef<{
    value: unknown
    rules: ValidationRule | readonly ValidationRule[] | undefined
    onReset: (() => void) | undefined
  }>({
    value,
    rules,
    onReset,
  })

  useEffect(() => {
    latestRef.current = {
      value,
      rules,
      onReset,
    }
  }, [value, rules, onReset])

  const register = formContext?.register

  useEffect(() => {
    if (!register) {
      return undefined
    }

    const registration: FieldRegistration = {
      validate: async () => {
        const outcome = await validateRules(latestRef.current.rules, latestRef.current.value)
        setValidationError(outcome.valid ? '' : outcome.message)
        return outcome.valid
      },
      getElement: () => rootElRef.current,
      reset: () => {
        setValidationError('')
        latestRef.current.onReset?.()
      },
      resetValidation: () => {
        setValidationError('')
      },
    }

    return register(registration)
  }, [register])

  function handleRef(node: HTMLDivElement | null): void {
    rootElRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ref.current = node
    }
  }

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const displayedError =
    errorMessage !== undefined && errorMessage !== null && errorMessage !== false
      ? errorMessage
      : validationError || undefined
  const isInvalid = displayedError !== undefined && displayedError !== ''
  const hasExtraMessage =
    extraMessage !== undefined &&
    extraMessage !== null &&
    extraMessage !== false &&
    extraMessage !== ''
  const styles = getFieldStyles()

  return (
    <BaseField.Root
      {...rest}
      ref={handleRef}
      name={name}
      disabled={isDisabled}
      invalid={isInvalid}
      data-readonly={isReadOnly ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      {label !== undefined && label !== null && label !== false && (
        <BaseField.Label className={cn(styles.label, classNames?.label)}>
          {label}
          {required && (
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          )}
        </BaseField.Label>
      )}
      <div className={cn(styles.control, classNames?.control)}>{children}</div>
      {description !== undefined && description !== null && description !== false && (
        <BaseField.Description className={cn(styles.description, classNames?.description)}>
          {description}
        </BaseField.Description>
      )}
      {(isInvalid || hasExtraMessage) && (
        <div className={styles.details}>
          {isInvalid && (
            <BaseField.Error match={isInvalid} className={cn(styles.error, classNames?.error)}>
              {displayedError}
            </BaseField.Error>
          )}
          {hasExtraMessage && (
            <span className={cn(styles.extraMessage, classNames?.extraMessage)}>
              {extraMessage}
            </span>
          )}
        </div>
      )}
    </BaseField.Root>
  )
}
