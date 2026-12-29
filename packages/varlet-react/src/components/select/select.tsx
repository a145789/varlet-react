import { Select as BaseSelect } from '@base-ui/react/select'
import type {
  SelectItemProps as BaseSelectItemProps,
  SelectPopupProps as BaseSelectPopupProps,
  SelectPositionerProps as BaseSelectPositionerProps,
  SelectTriggerProps as BaseSelectTriggerProps,
} from '@base-ui/react/select'
import { Fragment, useRef, useState } from 'react'
import type { MouseEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useLocale } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { FieldDecorator } from '../field-decorator'
import type { FieldDecoratorLabelRenderProps } from '../field-decorator'
import { useFormContext } from '../form/form-context'
import { getSelectStyles } from './select.styles'
import type { SelectSize, SelectVariant } from './select.styles'

export type { SelectSize, SelectVariant }

export interface SelectOption {
  /**
   * Display label rendered in the popup option and trigger value.
   */
  label: ReactNode
  /**
   * Unique string value identifying this option.
   */
  value: string
  /**
   * Prevents the user from selecting this option.
   * @default false
   */
  disabled?: boolean
}

export interface SelectClassNames {
  /**
   * Custom class name for the outer root container.
   */
  root?: string
  /**
   * Custom class name for the trigger button.
   */
  trigger?: string
  /**
   * Custom class name for the floating label element.
   */
  label?: string
  /**
   * Custom class name for the popup container.
   */
  popup?: string
  /**
   * Custom class name for each option item.
   */
  option?: string
  /**
   * Custom class name for the hint or error message element.
   */
  message?: string
}

export interface SelectProps {
  /**
   * Flat list of options rendered inside the select popup.
   */
  options?: readonly SelectOption[]
  /**
   * Controlled selected value (string for single select, `string[]` when `multiple` is `true`).
   */
  value?: string | string[]
  /**
   * Initial selected value when uncontrolled.
   */
  defaultValue?: string | string[]
  /**
   * Callback fired when the selected value changes.
   */
  onValueChange?: (value: string | string[]) => void
  /**
   * Enables selecting multiple options simultaneously.
   * @default false
   */
  multiple?: boolean
  /**
   * Material Design 3 trigger visual style.
   * @default 'standard'
   */
  variant?: SelectVariant
  /**
   * Height and font-size preset for the trigger.
   * @default 'normal'
   */
  size?: SelectSize
  /**
   * Floating MD3 label rendered inside the control and animated upward when open, focused, or filled.
   */
  label?: ReactNode
  /**
   * Placeholder displayed when no option is selected (waits for `label` to float when both are set).
   */
  placeholder?: string
  /**
   * Content rendered before the select value inside the control wrapper.
   */
  prefix?: ReactNode
  /**
   * Helper text rendered below the select when there is no `errorMessage`.
   */
  hint?: ReactNode
  /**
   * Validation error message rendered below the select with danger styling.
   */
  errorMessage?: ReactNode
  /**
   * Shows an inline clear button when a value is selected and the select is interactive.
   * @default false
   */
  clearable?: boolean
  /**
   * Disables user interaction. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Makes the select read-only. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Content shown in the popup when `options` is empty.
   * Defaults to the active locale's `selectEmptyText`.
   */
  emptyText?: ReactNode
  /**
   * Identifies the control when submitting a form.
   */
  name?: string
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: SelectClassNames
  /**
   * Custom option nodes rendered inside the popup list instead of `options`.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered trigger `<button>` element.
   */
  ref?: Ref<HTMLButtonElement>
}

export interface SelectTriggerProps extends BaseSelectTriggerProps {
  /**
   * Material Design 3 trigger visual style.
   * @default 'standard'
   */
  variant?: SelectVariant
  /**
   * Height and font-size preset for the trigger.
   * @default 'normal'
   */
  size?: SelectSize
}

export interface SelectPositionerProps extends BaseSelectPositionerProps {
  /**
   * Distance in pixels between the trigger and popup.
   * @default 4
   */
  sideOffset?: number
}

export interface SelectPopupProps extends BaseSelectPopupProps {}

export interface SelectOptionProps extends BaseSelectItemProps {}

function ChevronDownIcon(): ReactNode {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckIcon(): ReactNode {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ClearIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function SelectTrigger({
  variant = 'standard',
  size = 'normal',
  className,
  children,
  ...rest
}: SelectTriggerProps): ReactNode {
  const styles = getSelectStyles({ variant, size })
  return (
    <BaseSelect.Trigger
      {...rest}
      className={(state) =>
        cn(styles.trigger, typeof className === 'function' ? className(state) : className)
      }
    >
      {children}
      <BaseSelect.Icon className={styles.icon}>
        <ChevronDownIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

function SelectPositioner({
  sideOffset = 4,
  alignItemWithTrigger = false,
  className,
  ...rest
}: SelectPositionerProps): ReactNode {
  const styles = getSelectStyles()
  return (
    <BaseSelect.Positioner
      {...rest}
      sideOffset={sideOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      className={(state) =>
        cn(styles.positioner, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function SelectPopup({ className, ...rest }: SelectPopupProps): ReactNode {
  const styles = getSelectStyles()
  return (
    <BaseSelect.Popup
      {...rest}
      className={(state) =>
        cn(styles.popup, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function SelectOptionItem({ className, children, ...rest }: SelectOptionProps): ReactNode {
  const styles = getSelectStyles()
  return (
    <BaseSelect.Item
      {...rest}
      className={(state) =>
        cn(styles.option, typeof className === 'function' ? className(state) : className)
      }
    >
      <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className={styles.optionIndicator}>
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}

function formatOptionLabel(val: string, options: readonly SelectOption[] | undefined): ReactNode {
  const matched = options?.find((option) => option.value === val)
  return matched ? matched.label : val
}

function SelectFlat({
  options,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  variant = 'standard',
  size = 'normal',
  label,
  placeholder,
  prefix,
  hint,
  errorMessage,
  clearable = false,
  disabled = false,
  readOnly = false,
  emptyText,
  name,
  className,
  classNames,
  children,
  ref,
}: SelectProps): ReactNode {
  const locale = useLocale()
  const formContext = useFormContext()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const fallbackDefault: string | string[] = multiple ? [] : ''
  const [rawValue, setRawValue] = useControllableState<string | string[]>({
    value,
    defaultValue: defaultValue ?? fallbackDefault,
    onChange: onValueChange,
  })
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''
  const resolvedEmptyText = emptyText ?? locale.selectEmptyText
  const styles = getSelectStyles({ variant, size })

  const selectedMultiple: string[] = Array.isArray(rawValue) ? rawValue : rawValue ? [rawValue] : []
  const selectedSingle = typeof rawValue === 'string' ? rawValue : (rawValue[0] ?? '')
  const hasValue = multiple ? selectedMultiple.length > 0 : selectedSingle.length > 0
  const isFloating = hasLabel && (isOpen || isFocused || hasValue)
  const hidePlaceholder = hasLabel && !hasValue && !isFloating
  const showClearButton = clearable && hasValue && !isDisabled && !isReadOnly

  function setTriggerRef(node: HTMLButtonElement | null): void {
    triggerRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as { current: HTMLButtonElement | null }).current = node
    }
  }

  function handleControlClick(event: MouseEvent<HTMLDivElement>): void {
    if (isDisabled || isReadOnly) {
      return
    }
    const target = event.target
    if (target instanceof Element && target.closest('button')) {
      return
    }
    triggerRef.current?.click()
  }

  function handleClear(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation()
    setRawValue(multiple ? [] : '')
  }

  function renderValueContent(currentVal: unknown): ReactNode {
    if (multiple) {
      const list = Array.isArray(currentVal) ? (currentVal as string[]) : []
      if (list.length === 0) {
        return placeholder
      }
      return list.map((itemVal, index) => (
        <Fragment key={itemVal}>
          {index > 0 && ', '}
          {formatOptionLabel(itemVal, options)}
        </Fragment>
      ))
    }

    if (currentVal === null || currentVal === undefined || currentVal === '') {
      return placeholder
    }

    return formatOptionLabel(String(currentVal), options)
  }

  function renderSelectLabel(labelProps: FieldDecoratorLabelRenderProps): ReactNode {
    return <BaseSelect.Label {...labelProps} />
  }

  const popupContent = (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        sideOffset={4}
        alignItemWithTrigger={false}
        className={styles.positioner}
      >
        <BaseSelect.Popup className={cn(styles.popup, classNames?.popup)}>
          <BaseSelect.List className={styles.list}>
            {children !== undefined ? (
              children
            ) : options && options.length > 0 ? (
              options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={cn(styles.option, classNames?.option)}
                >
                  <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className={styles.optionIndicator}>
                    <CheckIcon />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))
            ) : (
              <div className={styles.empty}>{resolvedEmptyText}</div>
            )}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )

  const clearButtonNode = showClearButton ? (
    <button type="button" aria-label="Clear" onClick={handleClear} className={styles.clearButton}>
      <ClearIcon />
    </button>
  ) : undefined

  const fieldDecoratorContent = (
    <FieldDecorator
      variant={variant}
      size={size}
      label={label}
      renderLabel={hasLabel ? renderSelectLabel : undefined}
      focused={isOpen || isFocused}
      floating={isFloating}
      disabled={isDisabled}
      readOnly={isReadOnly}
      invalid={hasError}
      prefix={prefix}
      suffix={clearButtonNode}
      hint={hint}
      errorMessage={errorMessage}
      onControlClick={handleControlClick}
      className={className}
      classNames={{
        root: classNames?.root,
        label: classNames?.label,
        message: classNames?.message,
      }}
    >
      <BaseSelect.Trigger
        ref={setTriggerRef}
        data-invalid={hasError ? '' : undefined}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={cn(styles.flatTrigger, classNames?.trigger)}
      >
        <span className={cn(styles.value, hidePlaceholder && 'opacity-0')}>
          <BaseSelect.Value placeholder={placeholder}>{renderValueContent}</BaseSelect.Value>
        </span>
        <BaseSelect.Icon className={styles.icon}>
          <ChevronDownIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
    </FieldDecorator>
  )

  const rootItems = options
    ? options.map((option) => ({ label: option.label, value: option.value }))
    : undefined

  return multiple ? (
    <BaseSelect.Root<string, true>
      multiple
      items={rootItems}
      value={selectedMultiple}
      onValueChange={(nextValue) => setRawValue(nextValue)}
      onOpenChange={(nextOpen) => setIsOpen(nextOpen)}
      disabled={isDisabled}
      readOnly={isReadOnly}
      name={name}
    >
      {fieldDecoratorContent}
      {popupContent}
    </BaseSelect.Root>
  ) : (
    <BaseSelect.Root<string, false>
      items={rootItems}
      value={selectedSingle || null}
      onValueChange={(nextValue) => setRawValue(nextValue ?? '')}
      onOpenChange={(nextOpen) => setIsOpen(nextOpen)}
      disabled={isDisabled}
      readOnly={isReadOnly}
      name={name}
    >
      {fieldDecoratorContent}
      {popupContent}
    </BaseSelect.Root>
  )
}

export interface SelectComponent {
  (props: SelectProps): ReactNode
  Root: typeof BaseSelect.Root
  Trigger: (props: SelectTriggerProps) => ReactNode
  Value: typeof BaseSelect.Value
  Portal: typeof BaseSelect.Portal
  Positioner: (props: SelectPositionerProps) => ReactNode
  Popup: (props: SelectPopupProps) => ReactNode
  Option: (props: SelectOptionProps) => ReactNode
}

export const Select: SelectComponent = Object.assign(SelectFlat, {
  Root: BaseSelect.Root,
  Trigger: SelectTrigger,
  Value: BaseSelect.Value,
  Portal: BaseSelect.Portal,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  Option: SelectOptionItem,
})
