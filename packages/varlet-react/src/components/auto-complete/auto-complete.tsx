import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import type { AutocompleteRootOpenChangeEventDetails } from '@base-ui/react/autocomplete'
import { useId, useRef, useState } from 'react'
import type { InputHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { FieldDecorator } from '../field-decorator'
import { useFormContext } from '../form/form-context'
import { getAutoCompleteStyles } from './auto-complete.styles'
import type {
  AutoCompleteMenuRadius,
  AutoCompleteSize,
  AutoCompleteVariant,
} from './auto-complete.styles'

export type { AutoCompleteMenuRadius, AutoCompleteSize, AutoCompleteVariant }

export interface AutoCompleteOption {
  /**
   * String value written into the input when this suggestion is selected.
   */
  value: string
  /**
   * Optional custom label rendered inside the suggestion list.
   * Defaults to `value`.
   */
  label?: ReactNode
  /**
   * Disables selection of this option.
   * @default false
   */
  disabled?: boolean
}

export interface AutoCompleteClassNames {
  /**
   * Custom class name for the outer root container.
   */
  root?: string
  /**
   * Custom class name for the bordered/underlined control wrapper.
   */
  wrapper?: string
  /**
   * Custom class name for the floating label element.
   */
  label?: string
  /**
   * Custom class name for the native `<input>` element.
   */
  input?: string
  /**
   * Custom class name for the clear button element.
   */
  clearButton?: string
  /**
   * Custom class name for the suggestions popup container.
   */
  popup?: string
  /**
   * Custom class name for each suggestion item.
   */
  option?: string
  /**
   * Custom class name for the hint or error message element.
   */
  message?: string
}

export interface AutoCompleteProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  | 'value'
  | 'defaultValue'
  | 'size'
  | 'prefix'
  | 'placeholder'
  | 'maxLength'
  | 'disabled'
  | 'readOnly'
  | 'required'
  | 'name'
  | 'id'
  | 'onSelect'
  | 'className'
  | 'children'
> {
  /**
   * Suggestion options shown in the popup list.
   * @default []
   */
  options?: readonly AutoCompleteOption[]
  /**
   * Controlled input value.
   */
  value?: string
  /**
   * Initial input value when uncontrolled.
   * @default ''
   */
  defaultValue?: string
  /**
   * Callback fired whenever the input value changes.
   */
  onValueChange?: (value: string) => void
  /**
   * Callback fired when a user selects a suggestion option.
   */
  onSelect?: (option: AutoCompleteOption) => void
  /**
   * Controls whether the suggestion popup should be visible for the current value.
   */
  getShow?: (value: string) => boolean
  /**
   * Controls option filtering: `true` performs case-insensitive substring matching,
   * `false` shows all options, or pass a custom predicate.
   * @default true
   */
  filter?: boolean | ((option: AutoCompleteOption, query: string) => boolean)
  /**
   * Opens the popup immediately when clicking the input.
   * @default true
   */
  openOnInputClick?: boolean
  /**
   * Corner radius preset for the suggestions popup menu (`'normal'`: `4px`, `'large'`: `12px`).
   * @default 'normal'
   */
  menuRadius?: AutoCompleteMenuRadius
  /**
   * Material Design 3 input visual style.
   * @default 'standard'
   */
  variant?: AutoCompleteVariant
  /**
   * Height and font-size preset.
   * @default 'normal'
   */
  size?: AutoCompleteSize
  /**
   * Floating MD3 label rendered inside the control.
   */
  label?: ReactNode
  /**
   * Placeholder text shown when the input is empty.
   */
  placeholder?: string
  /**
   * Maximum character length enforced on the underlying `<input>` element.
   */
  maxLength?: number
  /**
   * Helper text rendered below the input when there is no `errorMessage`.
   */
  hint?: ReactNode
  /**
   * Validation error message rendered below the input with danger styling.
   */
  errorMessage?: ReactNode
  /**
   * Content shown when no options match and `emptyText` is provided.
   */
  emptyText?: ReactNode
  /**
   * Shows an inline clear button when the input has a value and is interactive.
   * @default false
   */
  clearable?: boolean
  /**
   * Content rendered before the input element inside the wrapper.
   */
  prefix?: ReactNode
  /**
   * Content rendered after the input element (and clear button) inside the wrapper.
   */
  suffix?: ReactNode
  /**
   * Disables user interaction. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Makes the input read-only. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Marks the field as required.
   * @default false
   */
  required?: boolean
  /**
   * Identifies the control when submitting a form.
   */
  name?: string
  /**
   * HTML id applied to the native input element.
   */
  id?: string
  /**
   * Callback fired when the user clicks the clear button.
   */
  onClear?: () => void
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: AutoCompleteClassNames
  /**
   * Native React 19 ref to the underlying `<input>` element.
   */
  ref?: Ref<HTMLInputElement>
}

function ClearIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function defaultMatchOption(option: AutoCompleteOption, query: string): boolean {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) {
    return true
  }
  if (option.value.toLowerCase().includes(normalizedQuery)) {
    return true
  }
  return typeof option.label === 'string' && option.label.toLowerCase().includes(normalizedQuery)
}

export function AutoComplete({
  options = [],
  value,
  defaultValue = '',
  onValueChange,
  onSelect,
  getShow,
  filter = true,
  openOnInputClick = true,
  menuRadius = 'normal',
  variant = 'standard',
  size = 'normal',
  label,
  placeholder,
  hint,
  errorMessage,
  emptyText,
  clearable = false,
  prefix,
  suffix,
  disabled = false,
  readOnly = false,
  required = false,
  name,
  id,
  maxLength,
  onClear,
  onFocus,
  onBlur,
  className,
  classNames,
  ref,
  ...rest
}: AutoCompleteProps): ReactNode {
  const generatedId = useId()
  const portalContainer = usePortalContainer()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const lastCloseReasonRef = useRef<string | undefined>(undefined)
  const formContext = useFormContext()
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const [isFocused, setIsFocused] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const inputId = id ?? generatedId
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''
  const hasValue = currentValue.length > 0
  const isFloating = hasLabel && (isFocused || hasValue || isOpen)
  const hidePlaceholder = hasLabel && !isFloating
  const showClearButton = clearable && hasValue && !isDisabled && !isReadOnly
  const hasSuffixContent = suffix !== undefined && suffix !== null && suffix !== false

  const filteredOptions = options.filter((option) => {
    if (filter === false) {
      return true
    }
    if (typeof filter === 'function') {
      return filter(option, currentValue)
    }
    return defaultMatchOption(option, currentValue)
  })

  const canShowByPredicate = getShow ? getShow(currentValue) : true
  const hasEmptyText =
    emptyText !== undefined && emptyText !== null && emptyText !== false && emptyText !== ''
  const hasPopupContent = filteredOptions.length > 0 || hasEmptyText
  const effectiveOpen =
    !isDisabled && !isReadOnly && canShowByPredicate && hasPopupContent && isOpen

  const styles = getAutoCompleteStyles({ size, menuRadius, hidePlaceholder })

  function setInputRef(node: HTMLInputElement | null): void {
    inputRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as { current: HTMLInputElement | null }).current = node
    }
  }

  function handleControlClick(event: MouseEvent<HTMLDivElement>): void {
    if (isDisabled) {
      return
    }
    const target = event.target
    if (target instanceof Element && (target.closest('button') || target === inputRef.current)) {
      return
    }
    inputRef.current?.focus()
  }

  function handleClear(): void {
    setValue('')
    onClear?.()
    inputRef.current?.focus()
  }

  function handleOpenChange(
    nextOpen: boolean,
    eventDetails: AutocompleteRootOpenChangeEventDetails,
  ): void {
    if (nextOpen && (isDisabled || isReadOnly)) {
      return
    }
    if (nextOpen) {
      lastCloseReasonRef.current = undefined
    } else {
      lastCloseReasonRef.current = eventDetails.reason
      if (eventDetails.reason === 'outside-press' || eventDetails.reason === 'focus-out') {
        setIsFocused(false)
        if (document.activeElement === inputRef.current) {
          inputRef.current?.blur()
        }
      }
    }
    setIsOpen(nextOpen)
  }

  const clearButtonNode = showClearButton ? (
    <button
      type="button"
      aria-label="Clear"
      onClick={handleClear}
      className={cn(styles.clearButton, classNames?.clearButton)}
    >
      <ClearIcon />
    </button>
  ) : null

  const suffixNode =
    clearButtonNode && hasSuffixContent ? (
      <span className={styles.suffixGroup}>
        {clearButtonNode}
        {suffix}
      </span>
    ) : (
      (clearButtonNode ?? (hasSuffixContent ? suffix : undefined))
    )

  return (
    <BaseAutocomplete.Root<AutoCompleteOption>
      items={options}
      filteredItems={filteredOptions}
      filter={null}
      mode="none"
      itemToStringValue={(item) => item.value}
      value={currentValue}
      onValueChange={(nextValue) => {
        setValue(nextValue)
        if (!getShow || getShow(nextValue)) {
          setIsOpen(true)
        }
      }}
      open={effectiveOpen}
      onOpenChange={handleOpenChange}
      openOnInputClick={openOnInputClick}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={required}
      name={name}
    >
      <FieldDecorator
        variant={variant}
        size={size}
        label={label}
        htmlFor={inputId}
        required={required}
        focused={isFocused || effectiveOpen}
        floating={isFloating}
        disabled={isDisabled}
        readOnly={isReadOnly}
        invalid={hasError}
        prefix={prefix}
        suffix={suffixNode}
        hint={hint}
        errorMessage={errorMessage}
        onControlClick={handleControlClick}
        className={className}
        classNames={{
          root: classNames?.root,
          wrapper: classNames?.wrapper,
          label: classNames?.label,
          message: classNames?.message,
        }}
      >
        <BaseAutocomplete.Input
          {...rest}
          ref={setInputRef}
          id={inputId}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={isDisabled}
          readOnly={isReadOnly}
          aria-invalid={rest['aria-invalid'] ?? (hasError || undefined)}
          onFocus={(event) => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          className={cn(styles.input, classNames?.input)}
        />
      </FieldDecorator>

      <BaseAutocomplete.Portal container={portalContainer ?? undefined}>
        <BaseAutocomplete.Positioner sideOffset={4} className={styles.positioner}>
          <BaseAutocomplete.Popup
            data-menu-radius={menuRadius}
            finalFocus={() => {
              const reason = lastCloseReasonRef.current
              if (reason === 'outside-press' || reason === 'focus-out') {
                return false
              }
              return true
            }}
            className={cn(styles.popup, classNames?.popup)}
          >
            {hasEmptyText && (
              <BaseAutocomplete.Empty className={styles.empty}>{emptyText}</BaseAutocomplete.Empty>
            )}
            <BaseAutocomplete.List className={styles.list}>
              {(option: AutoCompleteOption) => (
                <BaseAutocomplete.Item
                  key={option.value}
                  value={option}
                  disabled={option.disabled}
                  onClick={() => onSelect?.(option)}
                  className={cn(styles.option, classNames?.option)}
                >
                  {option.label ?? option.value}
                </BaseAutocomplete.Item>
              )}
            </BaseAutocomplete.List>
          </BaseAutocomplete.Popup>
        </BaseAutocomplete.Positioner>
      </BaseAutocomplete.Portal>
    </BaseAutocomplete.Root>
  )
}
