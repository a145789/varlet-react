import { tv } from '../../utils/tv'

const actionSheetTv = tv({
  slots: {
    popup: 'overflow-hidden bg-surface-container-high rounded-none [border-top:none]', // vue: --action-sheet-background@background-color --action-sheet-border-radius --action-sheet-border-top@border-top
    inner: 'py-2.5',
    title: [
      'px-4 py-2.5 text-sm leading-[inherit] text-on-surface-variant', // vue: --action-sheet-title-padding --action-sheet-title-font-size --action-sheet-title-color@color
      'border-b border-outline-variant/60 text-left',
    ],
    list: 'flex flex-col',
    action: [
      'relative flex w-full items-center px-[18px] h-12 text-left text-sm leading-[inherit]', // vue: --action-sheet-action-item-padding --action-sheet-action-item-height
      'text-option-text bg-transparent border-0 outline-none cursor-pointer', // vue: --action-sheet-action-item-color@color
      'var-state-layer',
      'disabled:text-text-disabled disabled:cursor-not-allowed', // vue: --action-sheet-action-item-disabled-color@color
    ],
    actionIcon: 'inline-flex shrink-0 items-center justify-center w-6 h-6 mr-5 text-[24px]', // vue: --action-sheet-icon-margin --action-sheet-icon-size --action-sheet-icon-size@font-size
    actionName: 'flex-1 truncate',
    cancelDivider: 'h-2 bg-surface-container-low',
    cancelButton: [
      'relative flex w-full items-center justify-center h-12 px-[18px] text-sm leading-[inherit] font-medium',
      'text-option-text bg-transparent border-0 outline-none cursor-pointer',
      'var-state-layer',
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
