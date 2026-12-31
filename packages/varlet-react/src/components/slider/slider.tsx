import { Slider as BaseSlider } from '@base-ui/react/slider'
import { useState } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { getSliderStyles } from './slider.styles'
import type { SliderColor, SliderDirection, SliderLabelVisible } from './slider.styles'

export type { SliderColor, SliderDirection, SliderLabelVisible }

export interface SliderClassNames {
  /**
   * Custom class name for the slider root element.
   */
  root?: string
  /**
   * Custom class name for the interactive slider control wrapper.
   */
  control?: string
  /**
   * Custom class name for the slider background track.
   */
  track?: string
  /**
   * Custom class name for the active value indicator bar.
   */
  indicator?: string
  /**
   * Custom class name for each draggable thumb.
   */
  thumb?: string
  /**
   * Custom class name for the floating value label bubble.
   */
  label?: string
}

export interface SliderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'value' | 'defaultValue' | 'onChange' | 'color' | 'dir'
> {
  /**
   * Controlled value of the slider. Pass a number array for a range slider.
   */
  value?: number | readonly number[]
  /**
   * Initial value when uncontrolled. Pass a number array for a range slider.
   */
  defaultValue?: number | readonly number[]
  /**
   * Event handler called when the slider value changes.
   */
  onValueChange?: (value: number | readonly number[]) => void
  /**
   * Event handler called when a slider value change is committed.
   */
  onValueCommitted?: (value: number | readonly number[]) => void
  /**
   * Event handler called when a pointer/drag gesture starts on the slider.
   */
  onStart?: () => void
  /**
   * Minimum allowed value.
   * @default 0
   */
  min?: number
  /**
   * Maximum allowed value.
   * @default 100
   */
  max?: number
  /**
   * Step increment between selectable values.
   * @default 1
   */
  step?: number
  /**
   * Semantic accent color of the active track, thumb, and value label.
   * @default 'primary'
   */
  color?: SliderColor
  /**
   * Layout direction of the slider track.
   * @default 'horizontal'
   */
  direction?: SliderDirection
  /**
   * Whether the slider ignores user interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether the slider is read-only and cannot be modified by user interaction.
   * @default false
   */
  readOnly?: boolean
  /**
   * Controls visibility of the floating value label above each thumb.
   * - `'never'`: never display the value label
   * - `'normal'`: display while hovered, focused, or dragging
   * - `'always'`: always display the value label
   * @default 'normal'
   */
  labelVisible?: SliderLabelVisible
  /**
   * Custom formatter for the floating value label content.
   */
  formatLabel?: (value: number) => ReactNode
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string
  /**
   * Accessible label applied to single-thumb slider inputs or as a fallback.
   */
  'aria-label'?: string
  /**
   * Custom class name merged onto the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: SliderClassNames
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

export function Slider({
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  onStart,
  min = 0,
  max = 100,
  step = 1,
  color = 'primary',
  direction = 'horizontal',
  disabled = false,
  readOnly = false,
  labelVisible = 'normal',
  formatLabel,
  name,
  'aria-label': ariaLabel,
  className,
  classNames,
  ref,
  ...rest
}: SliderProps): ReactNode {
  const formContext = useFormContext()
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const styles = getSliderStyles({ color, direction })
  const sourceValue = value ?? defaultValue
  const thumbCount = Array.isArray(sourceValue) ? sourceValue.length : 1

  return (
    <BaseSlider.Root
      {...rest}
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      orientation={direction}
      onValueChange={(nextValue, eventDetails) => {
        if (isDisabled || isReadOnly) {
          eventDetails.cancel()
          return
        }
        onValueChange?.(nextValue)
      }}
      onValueCommitted={(nextValue) => {
        if (isDisabled || isReadOnly) {
          return
        }
        onValueCommitted?.(nextValue)
      }}
      min={min}
      max={max}
      step={step}
      disabled={isDisabled}
      name={name}
      aria-readonly={isReadOnly || undefined}
      data-direction={direction}
      data-readonly={isReadOnly ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <BaseSlider.Control
        className={cn(styles.control, classNames?.control)}
        data-readonly={isReadOnly ? '' : undefined}
        onPointerDown={(event) => {
          if (!isDisabled && !isReadOnly && event.button <= 0) {
            onStart?.()
          }
        }}
      >
        <BaseSlider.Track className={cn(styles.track, classNames?.track)}>
          <BaseSlider.Indicator className={cn(styles.indicator, classNames?.indicator)} />
          {Array.from({ length: thumbCount }, (_, thumbIndex) => (
            <BaseSlider.Thumb
              key={thumbIndex}
              index={thumbCount > 1 ? thumbIndex : undefined}
              getAriaLabel={ariaLabel ? () => ariaLabel : undefined}
              onMouseEnter={() => setHoveredIndex(thumbIndex)}
              onMouseLeave={() => setHoveredIndex((prev) => (prev === thumbIndex ? null : prev))}
              onFocus={() => setFocusedIndex(thumbIndex)}
              onBlur={() => setFocusedIndex((prev) => (prev === thumbIndex ? null : prev))}
              className={cn(styles.thumb, classNames?.thumb)}
              render={(thumbProps, state) => {
                const thumbValue = state.values[thumbIndex] ?? min
                const showLabel =
                  labelVisible === 'always' ||
                  (labelVisible === 'normal' &&
                    (hoveredIndex === thumbIndex ||
                      focusedIndex === thumbIndex ||
                      (state.dragging && state.activeThumbIndex === thumbIndex)))

                return (
                  <div {...thumbProps}>
                    {thumbProps.children}
                    {labelVisible !== 'never' && showLabel && (
                      <span
                        aria-hidden="true"
                        data-visible=""
                        className={cn(styles.label, classNames?.label)}
                      >
                        {formatLabel ? formatLabel(thumbValue) : thumbValue}
                      </span>
                    )}
                  </div>
                )
              }}
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}
