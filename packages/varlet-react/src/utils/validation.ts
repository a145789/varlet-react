/**
 * Standard Schema v1 validation issue entry.
 */
export interface StandardSchemaIssue {
  readonly message: string
  readonly path?: ReadonlyArray<PropertyKey | { readonly key: PropertyKey }>
}

/**
 * Standard Schema v1 validation result.
 */
export type StandardSchemaResult<TOutput = unknown> =
  | {
      readonly value: TOutput
      readonly issues?: undefined
    }
  | {
      readonly issues: ReadonlyArray<StandardSchemaIssue>
    }

/**
 * Minimal Standard Schema v1 interface for interoperability with Zod, Valibot, ArkType, etc.
 */
export interface StandardSchemaV1<TInput = unknown, TOutput = TInput> {
  readonly '~standard': {
    readonly version: 1
    readonly vendor: string
    readonly validate: (
      value: unknown,
    ) => StandardSchemaResult<TOutput> | Promise<StandardSchemaResult<TOutput>>
  }
  readonly _input?: TInput
}

export type ValidationRuleReturn = true | string

export type ValidationRuleFn<TValue = unknown, TApis = unknown> = (
  value: TValue,
  apis?: TApis,
) => ValidationRuleReturn | Promise<ValidationRuleReturn>

export type ValidationRule<TValue = unknown, TApis = unknown> =
  | ValidationRuleFn<TValue, TApis>
  | StandardSchemaV1<TValue>

export interface ValidationOutcome {
  valid: boolean
  message: string
}

function isStandardSchema(value: unknown): value is StandardSchemaV1 {
  return (
    typeof value === 'object' &&
    value !== null &&
    '~standard' in value &&
    typeof (value as { '~standard'?: { validate?: unknown } })['~standard']?.validate === 'function'
  )
}

/**
 * Runs a single validation rule (function or Standard Schema v1) against `value`.
 */
export async function validateRule<TValue = unknown, TApis = unknown>(
  rule: ValidationRule<TValue, TApis>,
  value: TValue,
  apis?: TApis,
): Promise<ValidationOutcome> {
  if (isStandardSchema(rule)) {
    const result = await rule['~standard'].validate(value)
    if (result.issues && result.issues.length > 0) {
      return {
        valid: false,
        message: result.issues[0]?.message ?? 'Invalid value',
      }
    }

    return { valid: true, message: '' }
  }

  const result = await rule(value, apis)
  if (result === true) {
    return { valid: true, message: '' }
  }

  return {
    valid: false,
    message: String(result),
  }
}

/**
 * Runs one or more validation rules in parallel and returns the first failure message if any.
 */
export async function validateRules<TValue = unknown, TApis = unknown>(
  rules: ValidationRule<TValue, TApis> | ReadonlyArray<ValidationRule<TValue, TApis>> | undefined,
  value: TValue,
  apis?: TApis,
): Promise<ValidationOutcome> {
  if (!rules) {
    return { valid: true, message: '' }
  }

  const list = Array.isArray(rules) ? rules : [rules]
  if (list.length === 0) {
    return { valid: true, message: '' }
  }

  const outcomes = await Promise.all(list.map((rule) => validateRule(rule, value, apis)))
  const firstFailure = outcomes.find((outcome) => !outcome.valid)

  return firstFailure ?? { valid: true, message: '' }
}
