import { Select as BaseSelect } from '@base-ui/react/select'
import type {
  SelectItemProps as BaseSelectItemProps,
  SelectPopupProps as BaseSelectPopupProps,
  SelectPortalProps as BaseSelectPortalProps,
  SelectPositionerProps as BaseSelectPositionerProps,
  SelectRootOpenChangeEventDetails,
  SelectTriggerProps as BaseSelectTriggerProps,
} from '@base-ui/react/select'
import { Fragment, useRef, useState } from 'react'
import type {
  ButtonHTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
  Ref,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { useLocale, usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { FieldDecorator } from '../field-decorator'
import type { FieldDecoratorLabelRenderProps } from '../field-decorator'
import { useFormContext } from '../form/form-context'
import { getSelectStyles } from './select.styles'
import type { SelectMenuRadius, SelectSize, SelectTextAlign, SelectVariant } from './select.styles'

export type { SelectMenuRadius, SelectSize, SelectTextAlign, SelectVariant }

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
   * Custom class name for selected chip pills when `chip` and `multiple` are enabled.
   */
  chip?: string
  /**
   * Custom class name for the hint or error message element.
   */
  message?: string
}

export interface SelectProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue' | 'prefix' | 'disabled' | 'name' | 'className' | 'children' | 'type'
> {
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
   * Renders selected values as closable MD3 chip pills inside the trigger when `multiple` is `true`.
   * @default false
   */
  chip?: boolean
  /**
   * Separator string inserted between selected labels in multiple non-chip mode.
   * @default ','
   */
  separator?: string
  /**
   * Enables filtering options via a search input rendered inside the select popup.
   * @default false
   */
  filterable?: boolean
  /**
   * Custom predicate used to filter options when `filterable` is `true`.
   */
  filter?: (pattern: string, option: SelectOption) => boolean
  /**
   * Callback fired when the clear button is clicked.
   */
  onClear?: () => void
  /**
   * Callback fired when a selected chip is removed in multiple chip mode, receiving the updated value.
   */
  onClose?: (value: string | string[]) => void
  /**
   * Corner radius preset for the dropdown popup menu (`'normal'`: `4px`, `'large'`: `16px`).
   * Takes precedence over `largeRadius` when provided.
   * @default 'normal'
   */
  menuRadius?: SelectMenuRadius
  /**
   * Uses a larger MD3 corner radius (`16px`) for the dropdown popup menu instead of `4px`.
   * Preserved for backward compatibility; prefer `menuRadius`.
   * @default false
   */
  largeRadius?: boolean
  /**
   * Horizontal text alignment of the selected value and option labels.
   * @default 'left'
   */
  textAlign?: SelectTextAlign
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
   * Content rendered after the select value (alongside the clear button when visible).
   */
  suffix?: ReactNode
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
  /**
   * Horizontal text alignment inside the trigger button.
   * @default 'left'
   */
  textAlign?: SelectTextAlign
}

export interface SelectPositionerProps extends BaseSelectPositionerProps {
  /**
   * Distance in pixels between the trigger and popup.
   * @default 2
   */
  sideOffset?: number
}

export interface SelectPopupProps extends BaseSelectPopupProps {
  /**
   * Corner radius preset for the dropdown popup menu (`'normal'`: `4px`, `'large'`: `16px`).
   * Takes precedence over `largeRadius` when provided.
   * @default 'normal'
   */
  menuRadius?: SelectMenuRadius
  /**
   * Uses a larger MD3 corner radius (`16px`) for the dropdown popup menu instead of `4px`.
   * @default false
   */
  largeRadius?: boolean
}

export interface SelectPortalProps extends BaseSelectPortalProps {}

export interface SelectOptionProps extends BaseSelectItemProps {
  /**
   * Shows a left-side MD3 checkbox visual indicator inside the option row (for multiple mode).
   * @default false
   */
  checkbox?: boolean
  /**
   * Horizontal text alignment of the option label.
   * @default 'left'
   */
  textAlign?: SelectTextAlign
}

function ChevronDownIcon(): ReactNode {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 10l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckboxCheckIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.2 8.2 6.4 11.4 12.8 4.6"
        stroke="currentColor"
        strokeWidth="2.2"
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

function SearchIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.5 10.5L13.5 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function defaultFilterOption(pattern: string, option: SelectOption): boolean {
  const normalized = pattern.trim().toLowerCase()
  if (!normalized) {
    return true
  }
  if (option.value.toLowerCase().includes(normalized)) {
    return true
  }
  return typeof option.label === 'string' && option.label.toLowerCase().includes(normalized)
}

function mergeRefs<T extends HTMLElement>(
  externalRef: Ref<T> | undefined,
  rippleRef: (el: HTMLElement | null) => () => void,
): (el: T | null) => () => void {
  return (el: T | null): (() => void) => {
    const cleanupRipple = rippleRef(el)
    if (typeof externalRef === 'function') {
      externalRef(el)
    } else if (externalRef) {
      ;(externalRef as { current: T | null }).current = el
    }
    return () => {
      cleanupRipple()
      if (typeof externalRef === 'function') {
        externalRef(null)
      } else if (externalRef) {
        ;(externalRef as { current: T | null }).current = null
      }
    }
  }
}

function SelectTrigger({
  variant = 'standard',
  size = 'normal',
  textAlign = 'left',
  className,
  children,
  ...rest
}: SelectTriggerProps): ReactNode {
  const styles = getSelectStyles({ variant, size, textAlign })
  return (
    <BaseSelect.Trigger
      {...rest}
      data-align={textAlign}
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
  sideOffset = 2,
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

function SelectPopup({
  menuRadius,
  largeRadius = false,
  className,
  ...rest
}: SelectPopupProps): ReactNode {
  const styles = getSelectStyles({ menuRadius, largeRadius })
  return (
    <BaseSelect.Popup
      {...rest}
      data-menu-radius={menuRadius ?? (largeRadius ? 'large' : 'normal')}
      className={(state) =>
        cn(styles.popup, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function SelectOptionItem({
  checkbox = false,
  textAlign = 'left',
  disabled,
  className,
  children,
  ref,
  ...rest
}: SelectOptionProps): ReactNode {
  const styles = getSelectStyles({ textAlign })
  const rippleRef = useRipple({ disabled: Boolean(disabled) })
  return (
    <BaseSelect.Item
      {...rest}
      ref={mergeRefs(ref as Ref<HTMLElement> | undefined, rippleRef)}
      disabled={disabled}
      className={(state) =>
        cn(styles.option, typeof className === 'function' ? className(state) : className)
      }
    >
      {checkbox && (
        <span aria-hidden="true" className={styles.optionCheckbox}>
          <CheckboxCheckIcon className={styles.optionCheckIcon} />
        </span>
      )}
      <BaseSelect.ItemText className={styles.optionText}>{children}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}

function formatOptionLabel(val: string, options: readonly SelectOption[] | undefined): ReactNode {
  const matched = options?.find((option) => option.value === val)
  return matched ? matched.label : val
}

function SelectPortal({ container, ...rest }: SelectPortalProps): ReactNode {
  const portalContainer = usePortalContainer()
  return (
    <BaseSelect.Portal
      {...rest}
      container={container !== undefined ? container : (portalContainer ?? undefined)}
    />
  )
}

function SelectFlat({
  options,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  chip = false,
  separator = ',',
  filterable = false,
  filter,
  onClear,
  onClose,
  menuRadius,
  largeRadius = false,
  textAlign = 'left',
  variant = 'standard',
  size = 'normal',
  label,
  placeholder,
  prefix,
  suffix,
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
  onFocus,
  onBlur,
  ref,
  ...rest
}: SelectProps): ReactNode {
  const locale = useLocale()
  const portalContainer = usePortalContainer()
  const formContext = useFormContext()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const controlWrapperRef = useRef<HTMLDivElement | null>(null)
  const suppressControlClickRef = useRef(false)
  const lastCloseReasonRef = useRef<string | undefined>(undefined)
  const fallbackDefault: string | string[] = multiple ? [] : ''
  const [rawValue, setRawValue] = useControllableState<string | string[]>({
    value,
    defaultValue: defaultValue ?? fallbackDefault,
    onChange: onValueChange,
  })
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [filterQuery, setFilterQuery] = useState('')

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''
  const resolvedEmptyText = emptyText ?? locale.selectEmptyText
  const styles = getSelectStyles({ variant, size, menuRadius, largeRadius, textAlign })
  const filteredOptions =
    filterable && options
      ? options.filter((option) =>
          filter ? filter(filterQuery, option) : defaultFilterOption(filterQuery, option),
        )
      : options

  const selectedMultiple: string[] = Array.isArray(rawValue) ? rawValue : rawValue ? [rawValue] : []
  const selectedSingle = typeof rawValue === 'string' ? rawValue : (rawValue[0] ?? '')
  const hasValue = multiple ? selectedMultiple.length > 0 : selectedSingle.length > 0
  const isFloating = hasLabel && (isOpen || isFocused || hasValue)
  const hidePlaceholder = hasLabel && !hasValue && !isFloating
  const showClearButton = clearable && hasValue && !isDisabled && !isReadOnly
  const useChips = multiple && chip && selectedMultiple.length > 0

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
    if (suppressControlClickRef.current) {
      suppressControlClickRef.current = false
      return
    }
    const target = event.target
    if (target instanceof Element && target.closest('button, [data-select-chip-close]')) {
      return
    }
    triggerRef.current?.click()
  }

  function handleClear(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation()
    setRawValue(multiple ? [] : '')
    onClear?.()
  }

  function handleRemoveChipItem(targetValue: string): void {
    if (isDisabled || isReadOnly) {
      return
    }
    const nextValue = selectedMultiple.filter((item) => item !== targetValue)
    setRawValue(nextValue)
    onClose?.(nextValue)
  }

  function handleChipClosePointerDown(event: PointerEvent<HTMLSpanElement>): void {
    event.stopPropagation()
  }

  function handleChipCloseMouseDown(event: MouseEvent<HTMLSpanElement>): void {
    event.stopPropagation()
    event.preventDefault()
  }

  function handleChipCloseClick(event: MouseEvent<HTMLSpanElement>, itemVal: string): void {
    event.stopPropagation()
    event.preventDefault()
    handleRemoveChipItem(itemVal)
  }

  function handleChipCloseKeyDown(event: KeyboardEvent<HTMLSpanElement>, itemVal: string): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.stopPropagation()
      event.preventDefault()
      handleRemoveChipItem(itemVal)
    }
  }

  function renderValueContent(currentVal: unknown): ReactNode {
    if (multiple) {
      const list = Array.isArray(currentVal) ? (currentVal as string[]) : []
      if (list.length === 0) {
        return placeholder
      }
      if (chip) {
        return list.map((itemVal) => {
          const itemLabel = formatOptionLabel(itemVal, options)
          const ariaLabelText = typeof itemLabel === 'string' ? itemLabel : itemVal
          return (
            <span key={itemVal} className={cn(styles.chip, classNames?.chip)}>
              <span className={styles.chipLabel}>{itemLabel}</span>
              {!isDisabled && !isReadOnly && (
                <span
                  role="button"
                  tabIndex={0}
                  data-select-chip-close=""
                  aria-label={`Remove ${ariaLabelText}`}
                  onPointerDown={handleChipClosePointerDown}
                  onMouseDown={handleChipCloseMouseDown}
                  onClick={(event) => handleChipCloseClick(event, itemVal)}
                  onKeyDown={(event) => handleChipCloseKeyDown(event, itemVal)}
                  className={styles.chipClose}
                >
                  <ClearIcon />
                </span>
              )}
            </span>
          )
        })
      }
      return list.map((itemVal, index) => (
        <Fragment key={itemVal}>
          {index > 0 && separator}
          {formatOptionLabel(itemVal, options)}
        </Fragment>
      ))
    }

    if (currentVal === null || currentVal === undefined || currentVal === '') {
      return placeholder
    }

    return formatOptionLabel(String(currentVal), options)
  }

  function handleOpenChange(
    nextOpen: boolean,
    eventDetails: SelectRootOpenChangeEventDetails,
  ): void {
    if (nextOpen) {
      suppressControlClickRef.current = false
      lastCloseReasonRef.current = undefined
    } else {
      lastCloseReasonRef.current = eventDetails.reason
      if (
        eventDetails.reason === 'outside-press' &&
        eventDetails.event?.target instanceof Node &&
        controlWrapperRef.current?.contains(eventDetails.event.target)
      ) {
        suppressControlClickRef.current = true
      }
      if (eventDetails.reason === 'outside-press' || eventDetails.reason === 'focus-out') {
        setIsFocused(false)
        if (document.activeElement === triggerRef.current) {
          triggerRef.current?.blur()
        }
      }
    }
    setIsOpen(nextOpen)
    if (!nextOpen && filterable) {
      setFilterQuery('')
    }
  }

  function renderSelectLabel(labelProps: FieldDecoratorLabelRenderProps): ReactNode {
    return <BaseSelect.Label {...labelProps} className={cn(labelProps.className, styles.label)} />
  }

  const popupContent = (
    <BaseSelect.Portal container={portalContainer ?? undefined}>
      <BaseSelect.Positioner
        anchor={controlWrapperRef}
        align="start"
        sideOffset={2}
        alignItemWithTrigger={false}
        className={styles.positioner}
      >
        <BaseSelect.Popup
          data-menu-radius={menuRadius ?? (largeRadius ? 'large' : 'normal')}
          finalFocus={() => {
            const reason = lastCloseReasonRef.current
            if (reason === 'outside-press' || reason === 'focus-out') {
              return false
            }
            return true
          }}
          className={cn(styles.popup, classNames?.popup)}
        >
          {filterable && (
            <div className={styles.searchWrapper}>
              <SearchIcon className={styles.searchIcon} />
              <BaseSelect.Input
                aria-label="Search options"
                placeholder={placeholder}
                className={styles.searchInput}
              />
            </div>
          )}
          <BaseSelect.List className={styles.list}>
            {children !== undefined ? (
              children
            ) : filteredOptions && filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <SelectOptionItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  checkbox={multiple}
                  textAlign={textAlign}
                  className={classNames?.option}
                >
                  {option.label}
                </SelectOptionItem>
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

  const arrowIconNode = (
    <BaseSelect.Icon
      className={cn(
        styles.icon,
        isDisabled ? 'cursor-not-allowed' : !isReadOnly && 'cursor-pointer',
      )}
    >
      <ChevronDownIcon />
    </BaseSelect.Icon>
  )

  const hasSuffix = suffix !== undefined && suffix !== null && suffix !== false
  const suffixNode =
    clearButtonNode || hasSuffix ? (
      <span className={styles.suffixGroup}>
        {clearButtonNode}
        {arrowIconNode}
        {hasSuffix ? suffix : null}
      </span>
    ) : (
      arrowIconNode
    )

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
      suffix={suffixNode}
      hint={hint}
      errorMessage={errorMessage}
      onControlClick={handleControlClick}
      wrapperRef={controlWrapperRef}
      className={className}
      classNames={{
        root: classNames?.root,
        label: classNames?.label,
        message: classNames?.message,
      }}
    >
      <BaseSelect.Trigger
        {...rest}
        ref={setTriggerRef}
        data-align={textAlign}
        data-invalid={hasError ? '' : undefined}
        onFocus={(event) => {
          setIsFocused(true)
          onFocus?.(event)
        }}
        onBlur={(event) => {
          setIsFocused(false)
          onBlur?.(event)
        }}
        className={cn(styles.flatTrigger, classNames?.trigger)}
      >
        <span
          className={cn(
            useChips ? styles.chipsValue : styles.value,
            hidePlaceholder && 'opacity-0',
          )}
        >
          <BaseSelect.Value placeholder={placeholder}>{renderValueContent}</BaseSelect.Value>
        </span>
      </BaseSelect.Trigger>
    </FieldDecorator>
  )

  const rootItems = options
    ? options.map((option) => ({ label: option.label, value: option.value }))
    : undefined

  const rootNode = multiple ? (
    <BaseSelect.Root<string, true>
      multiple
      items={rootItems}
      value={selectedMultiple}
      onValueChange={(nextValue) => setRawValue(nextValue)}
      onOpenChange={handleOpenChange}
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
      onOpenChange={handleOpenChange}
      disabled={isDisabled}
      readOnly={isReadOnly}
      name={name}
    >
      {fieldDecoratorContent}
      {popupContent}
    </BaseSelect.Root>
  )

  return filterable ? (
    <BaseSelect.FilterProvider value={filterQuery} onValueChange={setFilterQuery} filter={null}>
      {rootNode}
    </BaseSelect.FilterProvider>
  ) : (
    rootNode
  )
}

export interface SelectComponent {
  (props: SelectProps): ReactNode
  Root: typeof BaseSelect.Root
  Trigger: (props: SelectTriggerProps) => ReactNode
  Value: typeof BaseSelect.Value
  Portal: (props: SelectPortalProps) => ReactNode
  Positioner: (props: SelectPositionerProps) => ReactNode
  Popup: (props: SelectPopupProps) => ReactNode
  Option: (props: SelectOptionProps) => ReactNode
}

export const Select: SelectComponent = Object.assign(SelectFlat, {
  Root: BaseSelect.Root,
  Trigger: SelectTrigger,
  Value: BaseSelect.Value,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  Option: SelectOptionItem,
})
