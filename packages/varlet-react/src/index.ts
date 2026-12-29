// Provider
export { VarletProvider, useLocale, useTheme, useVarletContext } from './provider'
export type {
  ButtonColor,
  ButtonSize,
  ButtonVariant,
  ResolvedVarletTheme,
  VarletComponentDefaults,
  VarletContextValue,
  VarletProviderProps,
  VarletTheme,
} from './provider'

// Locales
export { enUS, zhCN } from './locale'
export type { VarletLocale } from './locale'

// Hooks
export { useControllableState } from './hooks/use-controllable-state'
export type { UseControllableStateOptions } from './hooks/use-controllable-state'
export { useRipple } from './hooks/use-ripple'
export type { UseRippleOptions } from './hooks/use-ripple'

// Utils
export { cn } from './utils/cn'
export { formatElevation, toSizeUnit } from './utils/style'
export { validateRule, validateRules } from './utils/validation'
export type {
  StandardSchemaIssue,
  StandardSchemaResult,
  StandardSchemaV1,
  ValidationOutcome,
  ValidationRule,
  ValidationRuleFn,
  ValidationRuleReturn,
} from './utils/validation'

// Components
export { Icon } from './components/icon'
export type { IconProps } from './components/icon'

export { Button } from './components/button'
export type { ButtonProps, ButtonShape } from './components/button'

export { Dialog, DialogHost, dialog } from './components/dialog'
export type {
  DialogAction,
  DialogBeforeClose,
  DialogClassNames,
  DialogComponent,
  DialogHostProps,
  DialogImperativeApi,
  DialogOptions,
  DialogProps,
} from './components/dialog'
