import { Field as BaseField } from '@base-ui/react/field'
import { Form as BaseForm } from '@base-ui/react/form'
import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { FormEvent, FormEventHandler, ReactNode, Ref } from 'react'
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

export interface FormProps {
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
   * Native form submit handler.
   */
  onSubmit?: FormEventHandler<HTMLFormElement>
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
}

export interface FieldProps {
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

export function Form({
  disabled = false,
  readOnly = false,
  onSubmit,
  onValidationSubmit,
  className,
  children,
  ref,
}: FormProps): ReactNode {
  const fieldsRef = useRef<Set<FieldRegistration>>(new Set())

  async function validate(): Promise<boolean> {
    const fields = Array.from(fieldsRef.current)
    const results = await Promise.all(fields.map((field) => field.validate()))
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

  const contextValue: FormContextValue = {
    disabled,
    readOnly,
    register,
  }

  return (
    <FormContext value={contextValue}>
      <BaseForm className={cn(getFormStyles(), className)} onSubmit={handleSubmit}>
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
  disabled = false,
  readOnly = false,
  required = false,
  onReset,
  children,
  className,
  classNames,
  ref,
}: FieldProps): ReactNode {
  const formContext = useFormContext()
  const [validationError, setValidationError] = useState('')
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

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const displayedError =
    errorMessage !== undefined && errorMessage !== null && errorMessage !== false
      ? errorMessage
      : validationError || undefined
  const isInvalid = displayedError !== undefined && displayedError !== ''
  const styles = getFieldStyles()

  return (
    <BaseField.Root
      ref={ref}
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
      {isInvalid && (
        <BaseField.Error match={isInvalid} className={cn(styles.error, classNames?.error)}>
          {displayedError}
        </BaseField.Error>
      )}
    </BaseField.Root>
  )
}
