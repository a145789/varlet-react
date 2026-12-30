import { tv } from 'tailwind-variants'

export type StepsDirection = 'horizontal' | 'vertical'
export type StepStatus = 'wait' | 'process' | 'finish' | 'error'

const stepsTv = tv({
  slots: {
    root: 'flex w-full',
    step: 'relative flex flex-1',
    indicatorRow: 'relative flex items-center',
    tag: [
      'relative z-10 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
      'text-xs font-medium leading-none',
      'transition-[background-color,border-color,color,scale,transform] duration-300 ease-[var(--cubic-bezier)]',
    ],
    line: 'bg-[var(--step-line-background)] transition-[background-color] duration-300 ease-[var(--cubic-bezier)]',
    content: 'flex flex-col',
    title:
      'text-sm font-normal leading-snug transition-[color] duration-300 ease-[var(--cubic-bezier)]',
    description: 'mt-0.5 text-xs leading-relaxed text-[var(--step-content-color)]',
  },
  variants: {
    direction: {
      horizontal: {
        root: 'flex-row items-start',
        step: 'flex-col items-center text-center',
        indicatorRow: 'w-full justify-center my-1',
        line: 'h-px flex-1 mx-1 scale-y-50',
        content: 'mt-1 px-1',
      },
      vertical: {
        root: 'flex-col',
        step: 'flex-row items-start gap-3 min-h-[50px] pb-6 last:pb-0 text-left',
        indicatorRow: 'flex-col items-center self-stretch mx-1',
        line: 'w-px flex-1 my-1 scale-x-50',
        content: 'pt-0.5 flex-1 min-w-0',
      },
    },
    status: {
      wait: {
        tag: 'bg-surface-container-highest text-on-surface-variant border border-outline',
        title: 'text-[var(--step-content-color)]',
      },
      process: {
        tag: 'bg-primary text-on-primary',
        title: 'text-[var(--step-content-active-color)] font-medium',
      },
      finish: {
        tag: 'bg-primary text-on-primary',
        title: 'text-[var(--step-content-active-color)]',
      },
      error: {
        tag: 'bg-danger text-on-danger',
        title: 'text-danger',
      },
    },
    clickable: {
      true: {
        step: 'cursor-pointer select-none',
      },
      false: {},
    },
  },
  defaultVariants: {
    direction: 'horizontal',
    status: 'wait',
    clickable: false,
  },
})

export interface StepsSlots {
  root: string
  step: string
  indicatorRow: string
  tag: string
  line: string
  content: string
  title: string
  description: string
}

export function getStepsRootClass(direction: StepsDirection): string {
  return stepsTv({ direction }).root()
}

export function getStepStyles(
  direction: StepsDirection,
  status: StepStatus,
  clickable: boolean,
): StepsSlots {
  const slots = stepsTv({ direction, status, clickable })
  return {
    root: slots.root(),
    step: slots.step(),
    indicatorRow: slots.indicatorRow(),
    tag: slots.tag(),
    line: slots.line(),
    content: slots.content(),
    title: slots.title(),
    description: slots.description(),
  }
}
