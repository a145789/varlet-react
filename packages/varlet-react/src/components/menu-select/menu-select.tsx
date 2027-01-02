import { Menu as BaseMenu } from '@base-ui/react/menu'
import { createContext, isValidElement, useContext } from 'react'
import type { Context, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getMenuSelectStyles } from './menu-select.styles'
import type { MenuSelectPlacement, MenuSelectRadius, MenuSelectSize } from './menu-select.styles'

export type { MenuSelectPlacement, MenuSelectRadius, MenuSelectSize }

export type MenuSelectValue = string | number

export interface MenuSelectOptionItem {
  /**
   * Display label shown in the option row.
   */
  label: ReactNode
  /**
   * Selection value for this option. Defaults to `label` when string or number.
   */
  value?: MenuSelectValue
  /**
   * Disables selection for this option.
   * @default false
   */
  disabled?: boolean
  /**
   * Optional leading icon element.
   */
  icon?: ReactNode
  /**
   * Nested submenu option items rendered as a cascading submenu.
   */
  children?: readonly MenuSelectOptionItem[]
}

export interface MenuSelectClassNames {
  /**
   * Custom class name for the popup menu container.
   */
  popup?: string
  /**
   * Custom class name for each menu option item.
   */
  option?: string
}

interface MenuSelectContextValue {
  selectedValues: MenuSelectValue[]
  multiple: boolean
  closeOnSelect: boolean
  size: MenuSelectSize
  optionClassName?: string
  selectOption: (value: MenuSelectValue) => void
}

const MenuSelectContext: Context<MenuSelectContextValue | null> =
  createContext<MenuSelectContextValue | null>(null)

export interface MenuSelectProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onSelect' | 'className' | 'children'
> {
  /**
   * Trigger element that toggles the selection menu.
   */
  trigger: ReactNode
  /**
   * Controlled selected value (`MenuSelectValue` in single mode, `MenuSelectValue[]` in multiple mode).
   */
  value?: MenuSelectValue | MenuSelectValue[]
  /**
   * Initial selected value when uncontrolled.
   */
  defaultValue?: MenuSelectValue | MenuSelectValue[]
  /**
   * Callback fired when the selected value changes.
   */
  onValueChange?: (value: MenuSelectValue | MenuSelectValue[]) => void
  /**
   * Callback fired whenever an option is selected.
   */
  onSelect?: (value: MenuSelectValue) => void
  /**
   * Allows selecting multiple options simultaneously.
   * @default false
   */
  multiple?: boolean
  /**
   * Whether selecting an option closes the menu popup.
   * Defaults to `true` in single mode and `false` in multiple mode.
   */
  closeOnSelect?: boolean
  /**
   * Popup placement relative to the trigger element.
   * @default 'bottom-start'
   */
  placement?: MenuSelectPlacement
  /**
   * Offset distance in pixels between the trigger and popup.
   * @default 6
   */
  sideOffset?: number
  /**
   * Constrains popup height and enables vertical scrolling for long lists.
   * @default false
   */
  scrollable?: boolean
  /**
   * Option row size preset.
   * @default 'normal'
   */
  size?: MenuSelectSize
  /**
   * Popup corner radius preset.
   * @default 'normal'
   */
  radius?: MenuSelectRadius
  /**
   * Popup elevation shadow level (`true` maps to level `3`).
   * @default true
   */
  elevation?: boolean | number | string
  /**
   * Disables opening the menu.
   * @default false
   */
  disabled?: boolean
  /**
   * Controlled open state of the menu popup.
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the menu open state changes.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Shorthand options list rendered when `children` is omitted.
   */
  options?: readonly MenuSelectOptionItem[]
  /**
   * Custom class name merged onto the popup container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: MenuSelectClassNames
  /**
   * `<MenuOption>` items rendered inside the menu popup.
   */
  children?: ReactNode
}

export interface MenuOptionProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'children'
> {
  /**
   * Display label rendered inside the option.
   */
  label: ReactNode
  /**
   * Option value used for selection. Defaults to `label` when `label` is a string or number.
   */
  value?: MenuSelectValue
  /**
   * Disables this option.
   * @default false
   */
  disabled?: boolean
  /**
   * Optional leading icon rendered before the label.
   */
  icon?: ReactNode
  /**
   * Custom class name merged onto the option element.
   */
  className?: string
  /**
   * Optional custom content overriding `label`.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the option element.
   */
  ref?: Ref<HTMLDivElement>
}

interface PlacementConfig {
  side: 'top' | 'bottom' | 'left' | 'right'
  align: 'start' | 'center' | 'end'
}

function resolvePlacement(placement: MenuSelectPlacement): PlacementConfig {
  switch (placement) {
    case 'bottom':
      return { side: 'bottom', align: 'center' }
    case 'bottom-end':
      return { side: 'bottom', align: 'end' }
    case 'top':
      return { side: 'top', align: 'center' }
    case 'top-start':
      return { side: 'top', align: 'start' }
    case 'top-end':
      return { side: 'top', align: 'end' }
    case 'left':
      return { side: 'left', align: 'center' }
    case 'right':
      return { side: 'right', align: 'center' }
    default:
      return { side: 'bottom', align: 'start' }
  }
}

function CheckIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

function ChevronRightIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5 10.5 8 6 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function getOptionValue(option: MenuSelectOptionItem): MenuSelectValue {
  if (option.value !== undefined) {
    return option.value
  }
  if (typeof option.label === 'string' || typeof option.label === 'number') {
    return option.label
  }
  return ''
}

function hasSelectedDescendant(
  option: MenuSelectOptionItem,
  selectedValues: MenuSelectValue[],
): boolean {
  if (!option.children || option.children.length === 0) {
    return false
  }
  for (const child of option.children) {
    if (selectedValues.includes(getOptionValue(child))) {
      return true
    }
    if (hasSelectedDescendant(child, selectedValues)) {
      return true
    }
  }
  return false
}

function normalizeSelectedValues(
  value: MenuSelectValue | MenuSelectValue[] | undefined,
  multiple: boolean,
): MenuSelectValue[] {
  if (value === undefined) {
    return []
  }
  if (Array.isArray(value)) {
    return value
  }
  return multiple ? [value] : [value]
}

export function MenuOption({
  label,
  value,
  disabled = false,
  icon,
  className,
  children,
  onClick,
  ref,
  ...rest
}: MenuOptionProps): ReactNode {
  const ctx = useContext(MenuSelectContext)
  const rippleRef = useRipple({ disabled })
  const resolvedValue: MenuSelectValue =
    value !== undefined
      ? value
      : typeof label === 'string' || typeof label === 'number'
        ? label
        : ''
  const isSelected = ctx ? ctx.selectedValues.includes(resolvedValue) : false
  const styles = getMenuSelectStyles(false, ctx?.size ?? 'normal')
  const closeOnClick = ctx ? ctx.closeOnSelect : true

  function mergedRef(el: HTMLDivElement | null): () => void {
    const cleanupRipple = rippleRef(el)
    if (typeof ref === 'function') {
      const cleanupRef = ref(el)
      return () => {
        cleanupRipple()
        if (typeof cleanupRef === 'function') {
          cleanupRef()
        }
      }
    }
    if (ref && typeof ref === 'object') {
      ref.current = el
      return () => {
        cleanupRipple()
        ref.current = null
      }
    }
    return cleanupRipple
  }

  function handleClick(): void {
    if (disabled || !ctx) {
      return
    }
    ctx.selectOption(resolvedValue)
  }

  return (
    <BaseMenu.Item
      {...rest}
      ref={mergedRef}
      disabled={disabled}
      closeOnClick={closeOnClick}
      aria-selected={isSelected}
      data-selected={isSelected ? '' : undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          handleClick()
        }
      }}
      className={cn(styles.option, ctx?.optionClassName, className)}
    >
      <span aria-hidden="true" data-option-cover="" className={styles.cover} />
      <span className={styles.optionContent}>
        {icon !== undefined && icon !== null && (
          <span className={styles.optionIcon} aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="min-w-0 flex-1 truncate">{children ?? label}</span>
      </span>
      {isSelected && <CheckIcon className={styles.checkIcon} />}
    </BaseMenu.Item>
  )
}

export function MenuSelect({
  trigger,
  value,
  defaultValue,
  onValueChange,
  onSelect,
  multiple = false,
  closeOnSelect,
  placement = 'bottom-start',
  sideOffset = 6,
  scrollable = false,
  size = 'normal',
  radius = 'normal',
  elevation = true,
  disabled = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  options,
  className,
  classNames,
  children,
  ...rest
}: MenuSelectProps): ReactNode {
  const portalContainer = usePortalContainer()
  const [rawValue, setRawValue] = useControllableState<MenuSelectValue | MenuSelectValue[]>({
    value,
    defaultValue: defaultValue ?? (multiple ? [] : ''),
    onChange: onValueChange,
  })
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const selectedValues = normalizeSelectedValues(rawValue, multiple).filter(
    (item) => item !== '' || value === '' || defaultValue === '',
  )
  const resolvedCloseOnSelect = closeOnSelect ?? !multiple
  const { side, align } = resolvePlacement(placement)
  const styles = getMenuSelectStyles(scrollable, size, radius)
  const elevationClass = formatElevation(elevation, 3)

  function selectOption(optionValue: MenuSelectValue): void {
    onSelect?.(optionValue)
    if (multiple) {
      const current = Array.isArray(rawValue) ? rawValue : []
      const exists = current.includes(optionValue)
      const next = exists
        ? current.filter((item) => item !== optionValue)
        : [...current, optionValue]
      setRawValue(next)
      return
    }
    setRawValue(optionValue)
  }

  const contextValue: MenuSelectContextValue = {
    selectedValues,
    multiple,
    closeOnSelect: resolvedCloseOnSelect,
    size,
    optionClassName: classNames?.option,
    selectOption,
  }

  const triggerNode = isValidElement(trigger) ? (
    <BaseMenu.Trigger disabled={disabled} render={trigger as ReactElement} />
  ) : (
    <BaseMenu.Trigger disabled={disabled}>{trigger}</BaseMenu.Trigger>
  )

  function renderOptionItem(option: MenuSelectOptionItem, index: number): ReactNode {
    const key = option.value !== undefined ? String(option.value) : String(index)
    if (option.children && option.children.length > 0) {
      const childSelected = hasSelectedDescendant(option, selectedValues)
      return (
        <BaseMenu.SubmenuRoot key={key}>
          <BaseMenu.SubmenuTrigger
            disabled={option.disabled}
            data-has-children=""
            data-child-selected={childSelected ? '' : undefined}
            className={cn(styles.option, 'pr-0', classNames?.option)}
          >
            <span className={styles.optionContent}>
              {option.icon !== undefined && option.icon !== null && (
                <span className={styles.optionIcon} aria-hidden="true">
                  {option.icon}
                </span>
              )}
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
            </span>
            <span className={styles.arrow}>
              <ChevronRightIcon className={styles.submenuArrow} />
            </span>
          </BaseMenu.SubmenuTrigger>
          <BaseMenu.Portal container={portalContainer ?? undefined}>
            <BaseMenu.Positioner
              side="right"
              align="start"
              sideOffset={4}
              className={styles.positioner}
            >
              <BaseMenu.Popup className={cn(styles.popup, elevationClass, classNames?.popup)}>
                {option.children.map((child, childIndex) => renderOptionItem(child, childIndex))}
              </BaseMenu.Popup>
            </BaseMenu.Positioner>
          </BaseMenu.Portal>
        </BaseMenu.SubmenuRoot>
      )
    }

    return (
      <MenuOption
        key={key}
        label={option.label}
        value={option.value}
        disabled={option.disabled}
        icon={option.icon}
      />
    )
  }

  return (
    <BaseMenu.Root open={open} onOpenChange={(nextOpen) => setOpen(nextOpen)}>
      {triggerNode}
      <BaseMenu.Portal container={portalContainer ?? undefined}>
        <BaseMenu.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className={styles.positioner}
        >
          <BaseMenu.Popup
            {...rest}
            className={cn(styles.popup, elevationClass, classNames?.popup, className)}
          >
            <MenuSelectContext value={contextValue}>
              {children !== undefined
                ? children
                : options?.map((option, index) => renderOptionItem(option, index))}
            </MenuSelectContext>
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  )
}
