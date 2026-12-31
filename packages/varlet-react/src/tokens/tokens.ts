export type VarletGlobalTokenName =
  | '--font-size-xs'
  | '--font-size-sm'
  | '--font-size-md'
  | '--font-size-lg'
  | '--icon-size-xs'
  | '--icon-size-sm'
  | '--icon-size-md'
  | '--icon-size-lg'
  | '--shape-none'
  | '--shape-xs'
  | '--shape-sm'
  | '--shape-md'
  | '--shape-lg'
  | '--shape-picker'
  | '--shape-xl'
  | '--shape-full'
  | '--cubic-bezier'
  | '--ripple-cubic-bezier'
  | '--duration-fast'
  | '--duration-normal'
  | '--duration-standard'
  | '--duration-slow'
  | '--z-base'
  | '--z-sticky'
  | '--z-nav'
  | '--z-overlay'
  | '--z-popover'
  | '--z-toast'
  | '--opacity-disabled'
  | '--opacity-hover'
  | '--opacity-focus'
  | '--opacity-pressed'
  | '--shadow-key-umbra-opacity'
  | '--shadow-key-penumbra-opacity'
  | '--shadow-key-ambient-opacity'
  | '--color-scrim'
  | '--color-media-backdrop'
  | '--color-media-control-bg'
  | '--color-media-control-hover-bg'
  | '--color-media-control-subtle-bg'
  | '--color-media-control-text'
  | '--color-media-control-muted'
  | '--color-media-indicator-text'
  | '--color-scheme'
  | '--hsl-body'
  | '--color-body'
  | '--color-surface'
  | '--hsl-text'
  | '--color-text'
  | '--color-on-surface'
  | '--hsl-on-surface-ink'
  | '--color-on-surface-ink'
  | '--hsl-on-surface-variant'
  | '--color-on-surface-variant'
  | '--hsl-surface-container-lowest'
  | '--color-surface-container-lowest'
  | '--hsl-surface-container-low'
  | '--color-surface-container-low'
  | '--hsl-surface-container'
  | '--color-surface-container'
  | '--hsl-surface-container-high'
  | '--color-surface-container-high'
  | '--hsl-surface-container-highest'
  | '--color-surface-container-highest'
  | '--hsl-inverse-surface'
  | '--color-inverse-surface'
  | '--hsl-inverse-on-surface'
  | '--color-inverse-on-surface'
  | '--hsl-outline'
  | '--color-outline'
  | '--hsl-outline-variant'
  | '--color-outline-variant'
  | '--hsl-disabled'
  | '--color-disabled'
  | '--hsl-text-disabled'
  | '--color-text-disabled'
  | '--color-state-hover'
  | '--color-state-pressed'
  | '--hsl-primary'
  | '--color-primary'
  | '--hsl-info'
  | '--color-info'
  | '--hsl-success'
  | '--color-success'
  | '--hsl-warning'
  | '--color-warning'
  | '--hsl-danger'
  | '--color-danger'
  | '--hsl-on-primary'
  | '--color-on-primary'
  | '--hsl-on-info'
  | '--color-on-info'
  | '--hsl-on-success'
  | '--color-on-success'
  | '--hsl-on-warning'
  | '--color-on-warning'
  | '--hsl-on-danger'
  | '--color-on-danger'
  | '--hsl-primary-container'
  | '--color-primary-container'
  | '--hsl-info-container'
  | '--color-info-container'
  | '--hsl-success-container'
  | '--color-success-container'
  | '--hsl-warning-container'
  | '--color-warning-container'
  | '--hsl-danger-container'
  | '--color-danger-container'
  | '--hsl-on-primary-container'
  | '--color-on-primary-container'
  | '--hsl-on-info-container'
  | '--color-on-info-container'
  | '--hsl-on-success-container'
  | '--color-on-success-container'
  | '--hsl-on-warning-container'
  | '--color-on-warning-container'
  | '--hsl-on-danger-container'
  | '--color-on-danger-container'

export type VarletComponentTokenName =
  | '--action-sheet-action-item-color'
  | '--app-bar-color'
  | '--app-bar-text-color'
  | '--avatar-text-color'
  | '--badge-default-color'
  | '--badge-default-text-color'
  | '--bottom-navigation-item-active-background-color'
  | '--button-default-color'
  | '--button-default-filled-color'
  | '--card-surface-low-background'
  | '--card-title-color'
  | '--chip-default-text-color'
  | '--collapse-text-color'
  | '--counter-font-color'
  | '--counter-button-text-color'
  | '--data-table-surface-low-background'
  | '--data-table-header-cell-text-color'
  | '--data-table-body-cell-text-color'
  | '--data-table-plain-row-hover-background'
  | '--data-table-sort-trigger-color'
  | '--data-table-sort-trigger-hover-background'
  | '--data-table-fixed-shadow-color'
  | '--date-picker-title-color'
  | '--date-picker-main-color'
  | '--day-picker-head-item-color'
  | '--dialog-title-color'
  | '--divider-text-color'
  | '--field-decorator-text-color'
  | '--field-decorator-blur-color'
  | '--floating-panel-toolbar-background'
  | '--link-default-color'
  | '--menu-option-text-color'
  | '--option-text-color'
  | '--overlay-background-color'
  | '--pagination-text-color'
  | '--paper-surface-low-background'
  | '--picker-title-text-color'
  | '--picker-option-text-color'
  | '--progress-label-color'
  | '--rail-navigation-item-indicator-hover-background'
  | '--rail-navigation-item-indicator-pressed-background'
  | '--result-title-color'
  | '--result-info-color'
  | '--result-success-color'
  | '--result-warning-color'
  | '--result-error-color'
  | '--result-info-border-color'
  | '--result-success-border-color'
  | '--result-error-border-color'
  | '--result-warning-border-color'
  | '--result-question-color'
  | '--result-question-border-color'
  | '--result-empty-color'
  | '--result-empty-border-color'
  | '--segmented-buttons-border-color'
  | '--select-chip-background-color'
  | '--shimmer-text-highlight-color'
  | '--signature-stroke-color'
  | '--skeleton-card-background-color'
  | '--skeleton-avatar-background-color'
  | '--skeleton-title-background-color'
  | '--snackbar-color'
  | '--step-content-color'
  | '--step-content-active-color'
  | '--step-line-background'
  | '--switch-classic-track-border'
  | '--switch-classic-handle-border'
  | '--switch-track-background'
  | '--switch-handle-background'
  | '--switch-variant-track-border-color'
  | '--switch-variant-handle-background'
  | '--table-surface-low-background'
  | '--table-plain-row-hover-background'
  | '--table-surface-low-row-hover-background'
  | '--table-thead-th-text-color'
  | '--table-tbody-td-text-color'
  | '--time-picker-title-color'
  | '--time-picker-clock-item-text-color'
  | '--time-picker-clock-item-disable-color'
  | '--time-picker-clock-item-disable-background'
  | '--tooltip-default-text-color'
  | '--tree-menu-divider-color'
  | '--tree-menu-item-hover-background'
  | '--tree-menu-item-pressed-background'
  | '--uploader-standard-background'
  | '--watermark-content-color'

export type VarletTokenName = VarletGlobalTokenName | VarletComponentTokenName

const INVARIANT_TOKENS = {
  '--font-size-xs': '10px',
  '--font-size-sm': '12px',
  '--font-size-md': '14px',
  '--font-size-lg': '16px',
  '--icon-size-xs': '16px',
  '--icon-size-sm': '18px',
  '--icon-size-md': '20px',
  '--icon-size-lg': '22px',
  '--shape-none': '0px',
  '--shape-xs': '4px',
  '--shape-sm': '8px',
  '--shape-md': '12px',
  '--shape-lg': '16px',
  '--shape-picker': '20px',
  '--shape-xl': '28px',
  '--shape-full': '9999px',
  '--cubic-bezier': 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  '--ripple-cubic-bezier': 'cubic-bezier(0.68, 0.01, 0.62, 0.6)',
  '--duration-fast': '150ms',
  '--duration-normal': '200ms',
  '--duration-standard': '250ms',
  '--duration-slow': '300ms',
  '--z-base': '1',
  '--z-sticky': '10',
  '--z-nav': '40',
  '--z-overlay': '50',
  '--z-popover': '60',
  '--z-toast': '70',
  '--opacity-disabled': '0.6',
  '--opacity-hover': '0.12',
  '--opacity-focus': '0.2',
  '--opacity-pressed': '0.1',
  '--shadow-key-umbra-opacity': 'rgba(0, 0, 0, 0.2)',
  '--shadow-key-penumbra-opacity': 'rgba(0, 0, 0, 0.14)',
  '--shadow-key-ambient-opacity': 'rgba(0, 0, 0, 0.12)',
  '--color-scrim': 'rgba(0, 0, 0, 0.6)',
  '--color-media-backdrop': '#000000',
  '--color-media-control-bg': 'rgba(0, 0, 0, 0.5)',
  '--color-media-control-hover-bg': 'rgba(0, 0, 0, 0.75)',
  '--color-media-control-subtle-bg': 'rgba(0, 0, 0, 0.3)',
  '--color-media-control-text': '#ffffff',
  '--color-media-control-muted': 'rgba(255, 255, 255, 0.5)',
  '--color-media-indicator-text': '#dddddd',
} as const

/**
 * Complete Material Design 3 Light token map matching `src/styles/theme.css`.
 */
export const md3LightTokens: Readonly<Record<VarletTokenName, string>> = {
  ...INVARIANT_TOKENS,
  '--color-scheme': 'light',
  '--hsl-body': '293, 100%, 98%',
  '--color-body': 'hsla(var(--hsl-body), 1)',
  '--color-surface': 'var(--color-body)',
  '--hsl-text': '0, 0%, 0%',
  '--color-text': 'hsla(var(--hsl-text), 1)',
  '--color-on-surface': 'var(--color-text)',
  '--hsl-on-surface-ink': '264, 8%, 11%',
  '--color-on-surface-ink': 'hsla(var(--hsl-on-surface-ink), 1)',
  '--hsl-on-surface-variant': '264, 7%, 29%',
  '--color-on-surface-variant': 'hsla(var(--hsl-on-surface-variant), 1)',
  '--hsl-surface-container-lowest': '0, 0%, 100%',
  '--color-surface-container-lowest': 'hsla(var(--hsl-surface-container-lowest), 1)',
  '--hsl-surface-container-low': '278, 44%, 96%',
  '--color-surface-container-low': 'hsla(var(--hsl-surface-container-low), 1)',
  '--hsl-surface-container': '276, 38%, 95%',
  '--color-surface-container': 'hsla(var(--hsl-surface-container), 1)',
  '--hsl-surface-container-high': '276, 25%, 92%',
  '--color-surface-container-high': 'hsla(var(--hsl-surface-container-high), 1)',
  '--hsl-surface-container-highest': '280, 17%, 90%',
  '--color-surface-container-highest': 'hsla(var(--hsl-surface-container-highest), 1)',
  '--hsl-inverse-surface': '270, 6%, 20%',
  '--color-inverse-surface': 'hsla(var(--hsl-inverse-surface), 1)',
  '--hsl-inverse-on-surface': '285, 33%, 95%',
  '--color-inverse-on-surface': 'hsla(var(--hsl-inverse-on-surface), 1)',
  '--hsl-outline': '270, 4%, 47%',
  '--color-outline': 'hsla(var(--hsl-outline), 1)',
  '--hsl-outline-variant': '270, 11%, 79%',
  '--color-outline-variant': 'hsla(var(--hsl-outline-variant), 1)',
  '--hsl-disabled': '0, 0%, 88%',
  '--color-disabled': 'hsla(var(--hsl-disabled), 1)',
  '--hsl-text-disabled': '0, 0%, 67%',
  '--color-text-disabled': 'hsla(var(--hsl-text-disabled), 1)',
  '--color-state-hover': 'hsla(var(--hsl-text), 0.06)',
  '--color-state-pressed': 'hsla(var(--hsl-text), 0.1)',
  '--hsl-primary': '256, 34%, 48%',
  '--color-primary': 'hsla(var(--hsl-primary), 1)',
  '--hsl-info': '259, 11%, 40%',
  '--color-info': 'hsla(var(--hsl-info), 1)',
  '--hsl-success': '77, 46%, 27%',
  '--color-success': 'hsla(var(--hsl-success), 1)',
  '--hsl-warning': '340, 21%, 41%',
  '--color-warning': 'hsla(var(--hsl-warning), 1)',
  '--hsl-danger': '3, 71%, 41%',
  '--color-danger': 'hsla(var(--hsl-danger), 1)',
  '--hsl-on-primary': '0, 0%, 100%',
  '--color-on-primary': 'hsla(var(--hsl-on-primary), 1)',
  '--hsl-on-info': '0, 0%, 100%',
  '--color-on-info': 'hsla(var(--hsl-on-info), 1)',
  '--hsl-on-success': '0, 0%, 100%',
  '--color-on-success': 'hsla(var(--hsl-on-success), 1)',
  '--hsl-on-warning': '0, 0%, 100%',
  '--color-on-warning': 'hsla(var(--hsl-on-warning), 1)',
  '--hsl-on-danger': '0, 0%, 100%',
  '--color-on-danger': 'hsla(var(--hsl-on-danger), 1)',
  '--hsl-primary-container': '263, 100%, 93%',
  '--color-primary-container': 'hsla(var(--hsl-primary-container), 1)',
  '--hsl-info-container': '263, 65%, 92%',
  '--color-info-container': 'hsla(var(--hsl-info-container), 1)',
  '--hsl-success-container': '77, 68%, 77%',
  '--color-success-container': 'hsla(var(--hsl-success-container), 1)',
  '--hsl-warning-container': '342, 100%, 92%',
  '--color-warning-container': 'hsla(var(--hsl-warning-container), 1)',
  '--hsl-danger-container': '4, 71%, 92%',
  '--color-danger-container': 'hsla(var(--hsl-danger-container), 1)',
  '--hsl-on-primary-container': '261, 100%, 18%',
  '--color-on-primary-container': 'hsla(var(--hsl-on-primary-container), 1)',
  '--hsl-on-info-container': '253, 26%, 13%',
  '--color-on-info-container': 'hsla(var(--hsl-on-info-container), 1)',
  '--hsl-on-success-container': '79, 100%, 6%',
  '--color-on-success-container': 'hsla(var(--hsl-on-success-container), 1)',
  '--hsl-on-warning-container': '338, 48%, 13%',
  '--color-on-warning-container': 'hsla(var(--hsl-on-warning-container), 1)',
  '--hsl-on-danger-container': '3, 71%, 15%',
  '--color-on-danger-container': 'hsla(var(--hsl-on-danger-container), 1)',
  '--action-sheet-action-item-color': 'var(--color-on-surface-ink)',
  '--app-bar-color': 'var(--color-primary)',
  '--app-bar-text-color': '#fff',
  '--avatar-text-color': '#fff',
  '--badge-default-color': '#e0e0e0',
  '--badge-default-text-color': 'var(--color-on-surface-ink)',
  '--bottom-navigation-item-active-background-color': 'var(--color-info-container)',
  '--button-default-color': 'var(--color-surface-container-low)',
  '--button-default-filled-color': 'var(--color-surface-container-high)',
  '--card-surface-low-background': 'var(--color-surface-container-low)',
  '--card-title-color': 'var(--color-on-surface-ink)',
  '--chip-default-text-color': '#1d192b',
  '--collapse-text-color': 'var(--color-on-surface-ink)',
  '--counter-font-color': '#fff',
  '--counter-button-text-color': '#fff',
  '--data-table-surface-low-background': 'var(--color-surface-container-low)',
  '--data-table-header-cell-text-color': 'hsla(var(--hsl-text), 0.6)',
  '--data-table-body-cell-text-color': '#555',
  '--data-table-plain-row-hover-background': 'hsla(var(--hsl-text), 0.04)',
  '--data-table-sort-trigger-color': 'hsla(var(--hsl-text), 0.42)',
  '--data-table-sort-trigger-hover-background': 'hsla(var(--hsl-primary), 0.08)',
  '--data-table-fixed-shadow-color': 'rgba(0, 0, 0, 0.04)',
  '--date-picker-title-color': 'var(--color-on-surface-ink)',
  '--date-picker-main-color': 'var(--color-on-surface-ink)',
  '--day-picker-head-item-color': 'var(--color-on-surface-ink)',
  '--dialog-title-color': 'var(--color-on-surface-ink)',
  '--divider-text-color': '#888',
  '--field-decorator-text-color': 'var(--color-on-surface-ink)',
  '--field-decorator-blur-color': 'var(--color-outline)',
  '--floating-panel-toolbar-background': 'var(--color-outline)',
  '--link-default-color': 'var(--color-text)',
  '--menu-option-text-color': 'var(--color-on-surface-ink)',
  '--option-text-color': 'var(--color-on-surface-ink)',
  '--overlay-background-color': 'var(--color-scrim)',
  '--pagination-text-color': '#555',
  '--paper-surface-low-background': 'var(--color-surface-container-low)',
  '--picker-title-text-color': '#555',
  '--picker-option-text-color': '#555',
  '--progress-label-color': '#555',
  '--rail-navigation-item-indicator-hover-background': 'var(--color-state-hover)',
  '--rail-navigation-item-indicator-pressed-background': 'var(--color-state-pressed)',
  '--result-title-color': 'var(--color-on-surface-ink)',
  '--result-info-color': 'var(--color-info)',
  '--result-success-color': 'var(--color-success)',
  '--result-warning-color': 'var(--color-warning)',
  '--result-error-color': 'var(--color-danger)',
  '--result-info-border-color': 'hsla(var(--hsl-info), 0.3)',
  '--result-success-border-color': 'hsla(var(--hsl-success), 0.3)',
  '--result-error-border-color': 'hsla(var(--hsl-danger), 0.3)',
  '--result-warning-border-color': 'hsla(var(--hsl-warning), 0.3)',
  '--result-question-color': '#607d8b',
  '--result-question-border-color': 'rgba(96, 125, 139, 0.3)',
  '--result-empty-color': '#9e9e9e',
  '--result-empty-border-color': 'rgba(158, 158, 158, 0.3)',
  '--segmented-buttons-border-color': 'var(--color-outline)',
  '--select-chip-background-color': 'rgb(218, 212, 219)',
  '--shimmer-text-highlight-color': '#fff',
  '--signature-stroke-color': 'var(--color-on-surface-ink)',
  '--skeleton-card-background-color': 'hsla(var(--hsl-text), 0.12)',
  '--skeleton-avatar-background-color': 'hsla(var(--hsl-text), 0.12)',
  '--skeleton-title-background-color': 'hsla(var(--hsl-text), 0.12)',
  '--snackbar-color': 'var(--color-inverse-on-surface)',
  '--step-content-color': 'hsla(var(--hsl-text), 0.38)',
  '--step-content-active-color': 'var(--color-text)',
  '--step-line-background': 'var(--color-text)',
  '--switch-classic-track-border':
    'color-mix(in oklab, var(--color-outline-variant) 60%, transparent)',
  '--switch-classic-handle-border':
    'color-mix(in oklab, var(--color-outline-variant) 40%, transparent)',
  '--switch-track-background': 'var(--color-surface-container-low)',
  '--switch-handle-background': 'var(--color-surface-container-low)',
  '--switch-variant-track-border-color': 'var(--color-outline)',
  '--switch-variant-handle-background': 'var(--color-outline)',
  '--table-surface-low-background': 'var(--color-surface-container-low)',
  '--table-plain-row-hover-background': 'hsla(var(--hsl-text), 0.04)',
  '--table-surface-low-row-hover-background': 'var(--color-surface-container-highest)',
  '--table-thead-th-text-color': 'hsla(var(--hsl-text), 0.6)',
  '--table-tbody-td-text-color': '#555',
  '--time-picker-title-color': 'var(--color-on-surface-ink)',
  '--time-picker-clock-item-text-color': 'var(--color-on-surface-ink)',
  '--time-picker-clock-item-disable-color': 'rgba(0, 0, 0, 0.26)',
  '--time-picker-clock-item-disable-background': '#bdbdbd',
  '--tooltip-default-text-color': '#fff',
  '--tree-menu-divider-color': 'hsla(var(--hsl-text), 0.12)',
  '--tree-menu-item-hover-background': 'var(--color-state-hover)',
  '--tree-menu-item-pressed-background': 'var(--color-state-pressed)',
  '--uploader-standard-background': 'var(--color-surface-container-low)',
  '--watermark-content-color': 'hsla(var(--hsl-text), 0.22)',
}

/**
 * Complete Material Design 3 Dark token map matching `src/styles/theme.css`.
 */
export const md3DarkTokens: Readonly<Record<VarletTokenName, string>> = {
  ...INVARIANT_TOKENS,
  '--color-scheme': 'dark',
  '--hsl-body': '260, 14%, 8%',
  '--color-body': 'hsla(var(--hsl-body), 1)',
  '--color-surface': 'var(--color-body)',
  '--hsl-text': '0, 0%, 100%',
  '--color-text': 'hsla(var(--hsl-text), 1)',
  '--color-on-surface': 'var(--color-text)',
  '--hsl-on-surface-ink': '280, 17%, 90%',
  '--color-on-surface-ink': 'hsla(var(--hsl-on-surface-ink), 1)',
  '--hsl-on-surface-variant': '270, 11%, 79%',
  '--color-on-surface-variant': 'hsla(var(--hsl-on-surface-variant), 1)',
  '--hsl-surface-container-lowest': '260, 16%, 6%',
  '--color-surface-container-lowest': 'hsla(var(--hsl-surface-container-lowest), 1)',
  '--hsl-surface-container-low': '264, 8%, 12%',
  '--color-surface-container-low': 'hsla(var(--hsl-surface-container-low), 1)',
  '--hsl-surface-container': '257, 10%, 14%',
  '--color-surface-container': 'hsla(var(--hsl-surface-container), 1)',
  '--hsl-surface-container-high': '257, 8%, 17%',
  '--color-surface-container-high': 'hsla(var(--hsl-surface-container-high), 1)',
  '--hsl-surface-container-highest': '257, 6%, 22%',
  '--color-surface-container-highest': 'hsla(var(--hsl-surface-container-highest), 1)',
  '--hsl-inverse-surface': '280, 17%, 90%',
  '--color-inverse-surface': 'hsla(var(--hsl-inverse-surface), 1)',
  '--hsl-inverse-on-surface': '270, 6%, 20%',
  '--color-inverse-on-surface': 'hsla(var(--hsl-inverse-on-surface), 1)',
  '--hsl-outline': '264, 5%, 58%',
  '--color-outline': 'hsla(var(--hsl-outline), 1)',
  '--hsl-outline-variant': '264, 7%, 29%',
  '--color-outline-variant': 'hsla(var(--hsl-outline-variant), 1)',
  '--hsl-disabled': '0, 0%, 25%',
  '--color-disabled': 'hsla(var(--hsl-disabled), 1)',
  '--hsl-text-disabled': '0, 0%, 46%',
  '--color-text-disabled': 'hsla(var(--hsl-text-disabled), 1)',
  '--color-state-hover': 'hsla(var(--hsl-text), 0.08)',
  '--color-state-pressed': 'hsla(var(--hsl-text), 0.12)',
  '--hsl-primary': '258, 100%, 87%',
  '--color-primary': 'hsla(var(--hsl-primary), 1)',
  '--hsl-info': '263, 27%, 81%',
  '--color-info': 'hsla(var(--hsl-info), 1)',
  '--hsl-success': '77, 44%, 66%',
  '--color-success': 'hsla(var(--hsl-success), 1)',
  '--hsl-warning': '343, 63%, 83%',
  '--color-warning': 'hsla(var(--hsl-warning), 1)',
  '--hsl-danger': '3, 70%, 83%',
  '--color-danger': 'hsla(var(--hsl-danger), 1)',
  '--hsl-on-primary': '259, 58%, 28%',
  '--color-on-primary': 'hsla(var(--hsl-on-primary), 1)',
  '--hsl-on-info': '258, 18%, 22%',
  '--color-on-info': 'hsla(var(--hsl-on-info), 1)',
  '--hsl-on-success': '76, 100%, 10%',
  '--color-on-success': 'hsla(var(--hsl-on-success), 1)',
  '--hsl-on-warning': '338, 33%, 22%',
  '--color-on-warning': 'hsla(var(--hsl-on-warning), 1)',
  '--hsl-on-danger': '3, 71%, 22%',
  '--color-on-danger': 'hsla(var(--hsl-on-danger), 1)',
  '--hsl-primary-container': '257, 37%, 42%',
  '--color-primary-container': 'hsla(var(--hsl-primary-container), 1)',
  '--hsl-info-container': '260, 12%, 35%',
  '--color-info-container': 'hsla(var(--hsl-info-container), 1)',
  '--hsl-success-container': '77, 57%, 23%',
  '--color-success-container': 'hsla(var(--hsl-success-container), 1)',
  '--hsl-warning-container': '342, 21%, 36%',
  '--color-warning-container': 'hsla(var(--hsl-warning-container), 1)',
  '--hsl-danger-container': '2, 48%, 42%',
  '--color-danger-container': 'hsla(var(--hsl-danger-container), 1)',
  '--hsl-on-primary-container': '263, 100%, 93%',
  '--color-on-primary-container': 'hsla(var(--hsl-on-primary-container), 1)',
  '--hsl-on-info-container': '263, 65%, 92%',
  '--color-on-info-container': 'hsla(var(--hsl-on-info-container), 1)',
  '--hsl-on-success-container': '77, 68%, 77%',
  '--color-on-success-container': 'hsla(var(--hsl-on-success-container), 1)',
  '--hsl-on-warning-container': '342, 100%, 92%',
  '--color-on-warning-container': 'hsla(var(--hsl-on-warning-container), 1)',
  '--hsl-on-danger-container': '4, 71%, 92%',
  '--color-on-danger-container': 'hsla(var(--hsl-on-danger-container), 1)',
  '--action-sheet-action-item-color': 'var(--color-on-surface-ink)',
  '--app-bar-color': '#211f26',
  '--app-bar-text-color': 'var(--color-inverse-surface)',
  '--avatar-text-color': '#000',
  '--badge-default-color': '#3b383e',
  '--badge-default-text-color': '#fff',
  '--bottom-navigation-item-active-background-color': '#4a4458',
  '--button-default-color': '#3b383e',
  '--button-default-filled-color': '#3b383e',
  '--card-surface-low-background': '#1c1b1d',
  '--card-title-color': 'var(--color-on-surface-ink)',
  '--chip-default-text-color': 'var(--color-on-surface-variant)',
  '--collapse-text-color': 'var(--color-on-surface-ink)',
  '--counter-font-color': '#3b383e',
  '--counter-button-text-color': '#3b383e',
  '--data-table-surface-low-background': '#1c1b1d',
  '--data-table-header-cell-text-color': 'hsla(var(--hsl-text), 0.6)',
  '--data-table-body-cell-text-color': '#fff',
  '--data-table-plain-row-hover-background': 'hsla(var(--hsl-text), 0.08)',
  '--data-table-sort-trigger-color': 'hsla(var(--hsl-text), 0.5)',
  '--data-table-sort-trigger-hover-background': 'hsla(var(--hsl-primary), 0.12)',
  '--data-table-fixed-shadow-color': 'rgba(0, 0, 0, 0.14)',
  '--date-picker-title-color': 'var(--color-on-surface-ink)',
  '--date-picker-main-color': 'var(--color-on-surface-ink)',
  '--day-picker-head-item-color': 'var(--color-on-surface-ink)',
  '--dialog-title-color': 'var(--color-on-surface-ink)',
  '--divider-text-color': '#aaa',
  '--field-decorator-text-color': 'var(--color-on-surface-ink)',
  '--field-decorator-blur-color': 'var(--color-on-surface-variant)',
  '--floating-panel-toolbar-background': 'var(--color-outline)',
  '--link-default-color': 'var(--color-text)',
  '--menu-option-text-color': 'var(--color-on-surface-ink)',
  '--option-text-color': 'var(--color-on-surface-ink)',
  '--overlay-background-color': 'var(--color-scrim)',
  '--pagination-text-color': '#fff',
  '--paper-surface-low-background': '#1c1b1d',
  '--picker-title-text-color': '#fff',
  '--picker-option-text-color': '#fff',
  '--progress-label-color': '#fff',
  '--rail-navigation-item-indicator-hover-background': 'var(--color-state-hover)',
  '--rail-navigation-item-indicator-pressed-background': 'var(--color-state-pressed)',
  '--result-title-color': 'var(--color-on-surface-ink)',
  '--result-info-color': 'var(--color-info)',
  '--result-success-color': 'var(--color-success)',
  '--result-warning-color': 'var(--color-warning)',
  '--result-error-color': 'var(--color-danger)',
  '--result-info-border-color': 'hsla(var(--hsl-info), 0.3)',
  '--result-success-border-color': 'hsla(var(--hsl-success), 0.3)',
  '--result-error-border-color': 'hsla(var(--hsl-danger), 0.3)',
  '--result-warning-border-color': 'hsla(var(--hsl-warning), 0.3)',
  '--result-question-color': '#7f8e96',
  '--result-question-border-color': 'rgba(151, 194, 216, 0.3)',
  '--result-empty-color': '#adadad',
  '--result-empty-border-color': 'rgba(232, 229, 229, 0.3)',
  '--segmented-buttons-border-color': 'var(--color-outline)',
  '--select-chip-background-color': 'var(--color-surface-container-highest)',
  '--shimmer-text-highlight-color': '#000',
  '--signature-stroke-color': 'var(--color-on-surface-ink)',
  '--skeleton-card-background-color': 'hsla(var(--hsl-text), 0.12)',
  '--skeleton-avatar-background-color': 'hsla(var(--hsl-text), 0.12)',
  '--skeleton-title-background-color': 'hsla(var(--hsl-text), 0.12)',
  '--snackbar-color': 'var(--color-inverse-on-surface)',
  '--step-content-color': 'hsla(var(--hsl-text), 0.38)',
  '--step-content-active-color': 'var(--color-text)',
  '--step-line-background': 'var(--color-text)',
  '--switch-classic-track-border': 'transparent',
  '--switch-classic-handle-border': 'transparent',
  '--switch-track-background': '#727272',
  '--switch-handle-background': '#727272',
  '--switch-variant-track-border-color': 'var(--color-outline)',
  '--switch-variant-handle-background': 'var(--color-outline)',
  '--table-surface-low-background': '#1c1b1d',
  '--table-plain-row-hover-background': 'hsla(var(--hsl-text), 0.08)',
  '--table-surface-low-row-hover-background': 'var(--color-surface-container-high)',
  '--table-thead-th-text-color': 'hsla(var(--hsl-text), 0.6)',
  '--table-tbody-td-text-color': '#fff',
  '--time-picker-title-color': 'var(--color-on-surface-ink)',
  '--time-picker-clock-item-text-color': 'var(--color-on-surface-ink)',
  '--time-picker-clock-item-disable-color': '#888',
  '--time-picker-clock-item-disable-background': '#ccc',
  '--tooltip-default-text-color': 'var(--color-inverse-on-surface)',
  '--tree-menu-divider-color': 'hsla(var(--hsl-text), 0.12)',
  '--tree-menu-item-hover-background': 'var(--color-state-hover)',
  '--tree-menu-item-pressed-background': 'var(--color-state-pressed)',
  '--uploader-standard-background': 'var(--color-surface-container-highest)',
  '--watermark-content-color': 'hsla(var(--hsl-text), 0.25)',
}
