import { tv } from 'tailwind-variants'

const actionSheetTv = tv({
  slots: {
    popup: 'overflow-hidden',
    inner: 'py-[10px]',
    title: [
      'px-4 py-[10px] text-md text-on-surface-variant',
      'border-b border-outline-variant/60 text-left',
    ],
    list: 'flex flex-col',
    action: [
      'relative flex w-full items-center gap-5 px-[18px] h-12 text-left text-md',
      'text-[var(--action-sheet-action-item-color)] bg-transparent border-0 outline-none cursor-pointer',
      'transition-colors hover:bg-on-surface/8',
      'focus-visible:bg-on-surface/12',
      'disabled:text-text-disabled disabled:cursor-not-allowed disabled:hover:bg-transparent',
    ],
    actionIcon: 'inline-flex shrink-0 items-center justify-center w-6 h-6 text-[24px]',
    actionName: 'flex-1 truncate',
    cancelDivider: 'h-2 bg-surface-container-low',
    cancelButton: [
      'relative flex w-full items-center justify-center h-12 px-[18px] text-md font-medium',
      'text-[var(--action-sheet-action-item-color)] bg-transparent border-0 outline-none cursor-pointer',
      'transition-colors hover:bg-on-surface/8',
      'focus-visible:bg-on-surface/12',
    ],
  },
})

export interface ActionSheetSlots {
  popup: string
  inner: string
  title: string
  list: string
  action: string
  actionIcon: string
  actionName: string
  cancelDivider: string
  cancelButton: string
}

export function getActionSheetStyles(): ActionSheetSlots {
  const slots = actionSheetTv()
  return {
    popup: slots.popup(),
    inner: slots.inner(),
    title: slots.title(),
    list: slots.list(),
    action: slots.action(),
    actionIcon: slots.actionIcon(),
    actionName: slots.actionName(),
    cancelDivider: slots.cancelDivider(),
    cancelButton: slots.cancelButton(),
  }
}
