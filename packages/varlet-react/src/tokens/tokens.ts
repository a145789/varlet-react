// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run `node scripts/generate-tokens.mjs`.

export type VarletGlobalTokenName =
  | '--color-body'
  | '--color-danger'
  | '--color-danger-container'
  | '--color-disabled'
  | '--color-info'
  | '--color-info-container'
  | '--color-inverse-on-surface'
  | '--color-inverse-surface'
  | '--color-media-backdrop'
  | '--color-media-control-bg'
  | '--color-media-control-hover-bg'
  | '--color-media-control-muted'
  | '--color-media-control-subtle-bg'
  | '--color-media-control-text'
  | '--color-media-indicator-text'
  | '--color-on-danger'
  | '--color-on-danger-container'
  | '--color-on-info'
  | '--color-on-info-container'
  | '--color-on-primary'
  | '--color-on-primary-container'
  | '--color-on-success'
  | '--color-on-success-container'
  | '--color-on-surface'
  | '--color-on-surface-ink'
  | '--color-on-surface-variant'
  | '--color-on-warning'
  | '--color-on-warning-container'
  | '--color-outline'
  | '--color-outline-variant'
  | '--color-primary'
  | '--color-primary-container'
  | '--color-scrim'
  | '--color-state-hover'
  | '--color-state-pressed'
  | '--color-success'
  | '--color-success-container'
  | '--color-surface'
  | '--color-surface-container'
  | '--color-surface-container-high'
  | '--color-surface-container-highest'
  | '--color-surface-container-low'
  | '--color-surface-container-lowest'
  | '--color-text'
  | '--color-text-disabled'
  | '--color-warning'
  | '--color-warning-container'
  | '--ease-ripple'
  | '--ease-standard'
  | '--opacity-disabled'
  | '--opacity-focus'
  | '--opacity-hover'
  | '--opacity-pressed'
  | '--radius-shape-full'
  | '--radius-shape-lg'
  | '--radius-shape-md'
  | '--radius-shape-none'
  | '--radius-shape-picker'
  | '--radius-shape-sm'
  | '--radius-shape-xl'
  | '--radius-shape-xs'
  | '--shadow-elevation-0'
  | '--shadow-elevation-1'
  | '--shadow-elevation-10'
  | '--shadow-elevation-11'
  | '--shadow-elevation-12'
  | '--shadow-elevation-13'
  | '--shadow-elevation-14'
  | '--shadow-elevation-15'
  | '--shadow-elevation-16'
  | '--shadow-elevation-17'
  | '--shadow-elevation-18'
  | '--shadow-elevation-19'
  | '--shadow-elevation-2'
  | '--shadow-elevation-20'
  | '--shadow-elevation-21'
  | '--shadow-elevation-22'
  | '--shadow-elevation-23'
  | '--shadow-elevation-24'
  | '--shadow-elevation-3'
  | '--shadow-elevation-4'
  | '--shadow-elevation-5'
  | '--shadow-elevation-6'
  | '--shadow-elevation-7'
  | '--shadow-elevation-8'
  | '--shadow-elevation-9'
  | '--shadow-key-ambient-opacity'
  | '--shadow-key-penumbra-opacity'
  | '--shadow-key-umbra-opacity'
  | '--text-2xs'
  | '--z-base'
  | '--z-nav'
  | '--z-overlay'
  | '--z-popover'
  | '--z-sticky'
  | '--z-toast'

export type VarletComponentTokenName =
  | '--action-sheet-action-item-color'
  | '--app-bar-color'
  | '--app-bar-text-color'
  | '--avatar-text-color'
  | '--badge-default-color'
  | '--badge-default-text-color'
  | '--bottom-navigation-item-active-background-color'
  | '--button-border-radius'
  | '--button-danger-color'
  | '--button-danger-icon-color'
  | '--button-danger-icon-container-color'
  | '--button-danger-text-color'
  | '--button-default-color'
  | '--button-default-filled-color'
  | '--button-default-icon-color'
  | '--button-default-icon-container-color'
  | '--button-default-text-color'
  | '--button-disabled-color'
  | '--button-disabled-text-color'
  | '--button-fab-border-radius'
  | '--button-fab-size'
  | '--button-info-color'
  | '--button-info-icon-color'
  | '--button-info-icon-container-color'
  | '--button-info-text-color'
  | '--button-large-font-size'
  | '--button-large-height'
  | '--button-large-padding'
  | '--button-mini-font-size'
  | '--button-mini-height'
  | '--button-mini-padding'
  | '--button-normal-font-size'
  | '--button-normal-height'
  | '--button-normal-padding'
  | '--button-primary-color'
  | '--button-primary-icon-color'
  | '--button-primary-icon-container-color'
  | '--button-primary-text-color'
  | '--button-round-padding'
  | '--button-small-font-size'
  | '--button-small-height'
  | '--button-small-padding'
  | '--button-success-color'
  | '--button-success-icon-color'
  | '--button-success-icon-container-color'
  | '--button-success-text-color'
  | '--button-warning-color'
  | '--button-warning-icon-color'
  | '--button-warning-icon-container-color'
  | '--button-warning-text-color'
  | '--card-surface-low-background'
  | '--card-title-color'
  | '--chip-default-text-color'
  | '--collapse-text-color'
  | '--counter-button-text-color'
  | '--counter-font-color'
  | '--data-table-body-cell-text-color'
  | '--data-table-fixed-shadow-color'
  | '--data-table-header-cell-text-color'
  | '--data-table-plain-row-hover-background'
  | '--data-table-sort-trigger-color'
  | '--data-table-sort-trigger-hover-background'
  | '--data-table-surface-low-background'
  | '--date-picker-main-color'
  | '--date-picker-title-color'
  | '--day-picker-head-item-color'
  | '--dialog-title-color'
  | '--divider-text-color'
  | '--field-decorator-blur-color'
  | '--field-decorator-text-color'
  | '--floating-panel-toolbar-background'
  | '--link-default-color'
  | '--menu-option-text-color'
  | '--option-text-color'
  | '--overlay-background-color'
  | '--pagination-text-color'
  | '--paper-surface-low-background'
  | '--picker-option-text-color'
  | '--picker-title-text-color'
  | '--progress-label-color'
  | '--rail-navigation-item-indicator-hover-background'
  | '--rail-navigation-item-indicator-pressed-background'
  | '--result-empty-border-color'
  | '--result-empty-color'
  | '--result-error-border-color'
  | '--result-error-color'
  | '--result-info-border-color'
  | '--result-info-color'
  | '--result-question-border-color'
  | '--result-question-color'
  | '--result-success-border-color'
  | '--result-success-color'
  | '--result-title-color'
  | '--result-warning-border-color'
  | '--result-warning-color'
  | '--segmented-buttons-border-color'
  | '--select-chip-background-color'
  | '--shimmer-text-highlight-color'
  | '--signature-stroke-color'
  | '--skeleton-avatar-background-color'
  | '--skeleton-card-background-color'
  | '--skeleton-title-background-color'
  | '--snackbar-color'
  | '--step-content-active-color'
  | '--step-content-color'
  | '--step-line-background'
  | '--switch-classic-handle-border'
  | '--switch-classic-track-border'
  | '--switch-handle-background'
  | '--switch-track-background'
  | '--switch-variant-handle-background'
  | '--switch-variant-track-border-color'
  | '--table-plain-row-hover-background'
  | '--table-surface-low-background'
  | '--table-surface-low-row-hover-background'
  | '--table-tbody-td-text-color'
  | '--table-thead-th-text-color'
  | '--time-picker-clock-item-disable-background'
  | '--time-picker-clock-item-disable-color'
  | '--time-picker-clock-item-text-color'
  | '--time-picker-title-color'
  | '--tooltip-default-text-color'
  | '--tree-menu-divider-color'
  | '--tree-menu-item-hover-background'
  | '--tree-menu-item-pressed-background'
  | '--uploader-standard-background'
  | '--watermark-content-color'

export type VarletTokenName = VarletGlobalTokenName | VarletComponentTokenName

/**
 * Complete Material Design 3 Light token map generated from `src/styles/theme.css`.
 */
export const md3LightTokens: Readonly<Record<VarletTokenName, string>> = {
  '--action-sheet-action-item-color': '#1D1B20',
  '--app-bar-color': 'var(--color-primary)',
  '--app-bar-text-color': '#fff',
  '--avatar-text-color': '#fff',
  '--badge-default-color': '#e0e0e0',
  '--badge-default-text-color': '#1d1b20',
  '--bottom-navigation-item-active-background-color': 'var(--color-info-container)',
  '--button-border-radius': '100px',
  '--button-danger-color': 'var(--color-danger)',
  '--button-danger-icon-color': 'var(--color-on-danger-container)',
  '--button-danger-icon-container-color': 'var(--color-danger-container)',
  '--button-danger-text-color': 'var(--color-on-danger)',
  '--button-default-color': 'var(--color-surface-container-low)',
  '--button-default-filled-color': 'var(--color-surface-container-high)',
  '--button-default-icon-color': 'var(--color-on-info-container)',
  '--button-default-icon-container-color': 'var(--color-surface-container-high)',
  '--button-default-text-color': 'var(--color-primary)',
  '--button-disabled-color': 'var(--color-disabled)',
  '--button-disabled-text-color': 'var(--color-text-disabled)',
  '--button-fab-border-radius': '16px',
  '--button-fab-size': '56px',
  '--button-info-color': 'var(--color-info)',
  '--button-info-icon-color': 'var(--color-on-info-container)',
  '--button-info-icon-container-color': 'var(--color-info-container)',
  '--button-info-text-color': 'var(--color-on-info)',
  '--button-large-font-size': '16px',
  '--button-large-height': '44px',
  '--button-large-padding': '0 22px',
  '--button-mini-font-size': '10px',
  '--button-mini-height': '20px',
  '--button-mini-padding': '0 8px',
  '--button-normal-font-size': '14px',
  '--button-normal-height': '36px',
  '--button-normal-padding': '0 16px',
  '--button-primary-color': 'var(--color-primary)',
  '--button-primary-icon-color': 'var(--color-on-primary-container)',
  '--button-primary-icon-container-color': 'var(--color-primary-container)',
  '--button-primary-text-color': 'var(--color-on-primary)',
  '--button-round-padding': '6px',
  '--button-small-font-size': '12px',
  '--button-small-height': '28px',
  '--button-small-padding': '0 12px',
  '--button-success-color': 'var(--color-success)',
  '--button-success-icon-color': 'var(--color-on-success-container)',
  '--button-success-icon-container-color': 'var(--color-success-container)',
  '--button-success-text-color': 'var(--color-on-success)',
  '--button-warning-color': 'var(--color-warning)',
  '--button-warning-icon-color': 'var(--color-on-warning-container)',
  '--button-warning-icon-container-color': 'var(--color-warning-container)',
  '--button-warning-text-color': 'var(--color-on-warning)',
  '--card-surface-low-background': 'var(--color-surface-container-low)',
  '--card-title-color': '#1D1B20',
  '--chip-default-text-color': '#1D192B',
  '--collapse-text-color': '#1D1B20',
  '--color-body': '#fef5ff',
  '--color-danger': '#b3261e',
  '--color-danger-container': '#f9dedc',
  '--color-disabled': '#e0e0e0',
  '--color-info': '#625b71',
  '--color-info-container': '#e8ddf8',
  '--color-inverse-on-surface': '#f4eef6',
  '--color-inverse-surface': '#333036',
  '--color-media-backdrop': '#000000',
  '--color-media-control-bg': 'rgba(0, 0, 0, 0.5)',
  '--color-media-control-hover-bg': 'rgba(0, 0, 0, 0.75)',
  '--color-media-control-muted': 'rgba(255, 255, 255, 0.5)',
  '--color-media-control-subtle-bg': 'rgba(0, 0, 0, 0.3)',
  '--color-media-control-text': '#ffffff',
  '--color-media-indicator-text': '#dddddd',
  '--color-on-danger': '#ffffff',
  '--color-on-danger-container': '#410e0b',
  '--color-on-info': '#ffffff',
  '--color-on-info-container': '#1c192a',
  '--color-on-primary': '#ffffff',
  '--color-on-primary-container': '#20005c',
  '--color-on-success': '#ffffff',
  '--color-on-success-container': '#151f00',
  '--color-on-surface': '#000000',
  '--color-on-surface-ink': '#1c1a1e',
  '--color-on-surface-variant': '#49454f',
  '--color-on-warning': '#ffffff',
  '--color-on-warning-container': '#31111d',
  '--color-outline': '#c9c4cf',
  '--color-outline-variant': '#c9c4cf',
  '--color-primary': '#6751a4',
  '--color-primary-container': '#e9dbff',
  '--color-scrim': 'rgba(0, 0, 0, 0.6)',
  '--color-state-hover': 'rgba(0, 0, 0, 0.06)',
  '--color-state-pressed': 'rgba(0, 0, 0, 0.1)',
  '--color-success': '#536525',
  '--color-success-container': '#d6ec9c',
  '--color-surface': '#fef5ff',
  '--color-surface-container': '#f3edf7',
  '--color-surface-container-high': '#ece6f0',
  '--color-surface-container-highest': '#e7e1ea',
  '--color-surface-container-low': '#f6f0f9',
  '--color-surface-container-lowest': '#ffffff',
  '--color-text': '#000000',
  '--color-text-disabled': '#ababab',
  '--color-warning': '#7f5361',
  '--color-warning-container': '#ffd6e2',
  '--counter-button-text-color': '#fff',
  '--counter-font-color': '#fff',
  '--data-table-body-cell-text-color': '#555',
  '--data-table-fixed-shadow-color': 'rgba(0, 0, 0, 0.04)',
  '--data-table-header-cell-text-color': 'rgba(0, 0, 0, 0.6)',
  '--data-table-plain-row-hover-background': 'rgba(0, 0, 0, 0.04)',
  '--data-table-sort-trigger-color': 'rgba(0, 0, 0, 0.42)',
  '--data-table-sort-trigger-hover-background': 'rgba(103, 81, 164, 0.08)',
  '--data-table-surface-low-background': 'var(--color-surface-container-low)',
  '--date-picker-main-color': '#1D1B20',
  '--date-picker-title-color': '#1D1B20',
  '--day-picker-head-item-color': '#1D1B20',
  '--dialog-title-color': '#1D1B20',
  '--divider-text-color': '#888',
  '--ease-ripple': 'cubic-bezier(0.68, 0.01, 0.62, 0.6)',
  '--ease-standard': 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  '--field-decorator-blur-color': '#79747E',
  '--field-decorator-text-color': '#1D1B20',
  '--floating-panel-toolbar-background': '#79747E',
  '--link-default-color': '#000',
  '--menu-option-text-color': '#1D1B20',
  '--opacity-disabled': '0.6',
  '--opacity-focus': '0.2',
  '--opacity-hover': '0.12',
  '--opacity-pressed': '0.1',
  '--option-text-color': '#1D1B20',
  '--overlay-background-color': 'rgba(0, 0, 0, 0.6)',
  '--pagination-text-color': '#555',
  '--paper-surface-low-background': 'var(--color-surface-container-low)',
  '--picker-option-text-color': '#555',
  '--picker-title-text-color': '#555',
  '--progress-label-color': '#555',
  '--radius-shape-full': '9999px',
  '--radius-shape-lg': '16px',
  '--radius-shape-md': '12px',
  '--radius-shape-none': '0px',
  '--radius-shape-picker': '20px',
  '--radius-shape-sm': '8px',
  '--radius-shape-xl': '28px',
  '--radius-shape-xs': '4px',
  '--rail-navigation-item-indicator-hover-background': 'rgba(0, 0, 0, 0.06)',
  '--rail-navigation-item-indicator-pressed-background': 'rgba(0, 0, 0, 0.1)',
  '--result-empty-border-color': 'rgba(158, 158, 158, 0.3)',
  '--result-empty-color': '#9e9e9e',
  '--result-error-border-color': 'rgba(179, 38, 30, 0.3)',
  '--result-error-color': 'var(--color-danger)',
  '--result-info-border-color': 'rgba(98, 91, 113, 0.3)',
  '--result-info-color': 'var(--color-info)',
  '--result-question-border-color': 'rgba(96, 125, 139, 0.3)',
  '--result-question-color': '#607d8b',
  '--result-success-border-color': 'rgba(83, 101, 37, 0.3)',
  '--result-success-color': 'var(--color-success)',
  '--result-title-color': '#1D1B20',
  '--result-warning-border-color': 'rgba(125, 82, 96, 0.3)',
  '--result-warning-color': 'var(--color-warning)',
  '--segmented-buttons-border-color': '#79747E',
  '--select-chip-background-color': 'rgb(218, 212, 219)',
  '--shadow-elevation-0':
    '0 0 0 0 var(--shadow-key-umbra-opacity), 0 0 0 0 var(--shadow-key-penumbra-opacity), 0 0 0 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-1':
    '0 2px 1px -1px var(--shadow-key-umbra-opacity), 0 1px 1px 0 var(--shadow-key-penumbra-opacity), 0 1px 3px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-10':
    '0 6px 6px -3px var(--shadow-key-umbra-opacity), 0 10px 14px 1px var(--shadow-key-penumbra-opacity), 0 4px 18px 3px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-11':
    '0 6px 7px -4px var(--shadow-key-umbra-opacity), 0 11px 15px 1px var(--shadow-key-penumbra-opacity), 0 4px 20px 3px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-12':
    '0 7px 8px -4px var(--shadow-key-umbra-opacity), 0 12px 17px 2px var(--shadow-key-penumbra-opacity), 0 5px 22px 4px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-13':
    '0 7px 8px -4px var(--shadow-key-umbra-opacity), 0 13px 19px 2px var(--shadow-key-penumbra-opacity), 0 5px 24px 4px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-14':
    '0 7px 9px -4px var(--shadow-key-umbra-opacity), 0 14px 21px 2px var(--shadow-key-penumbra-opacity), 0 5px 26px 4px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-15':
    '0 8px 9px -5px var(--shadow-key-umbra-opacity), 0 15px 22px 2px var(--shadow-key-penumbra-opacity), 0 6px 28px 5px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-16':
    '0 8px 10px -5px var(--shadow-key-umbra-opacity), 0 16px 24px 2px var(--shadow-key-penumbra-opacity), 0 6px 30px 5px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-17':
    '0 8px 11px -5px var(--shadow-key-umbra-opacity), 0 17px 26px 2px var(--shadow-key-penumbra-opacity), 0 6px 32px 5px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-18':
    '0 9px 11px -5px var(--shadow-key-umbra-opacity), 0 18px 28px 2px var(--shadow-key-penumbra-opacity), 0 7px 34px 6px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-19':
    '0 9px 12px -6px var(--shadow-key-umbra-opacity), 0 19px 29px 2px var(--shadow-key-penumbra-opacity), 0 7px 36px 6px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-2':
    '0 3px 1px -2px var(--shadow-key-umbra-opacity), 0 2px 2px 0 var(--shadow-key-penumbra-opacity), 0 1px 5px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-20':
    '0 10px 13px -6px var(--shadow-key-umbra-opacity), 0 20px 31px 3px var(--shadow-key-penumbra-opacity), 0 8px 38px 7px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-21':
    '0 10px 13px -6px var(--shadow-key-umbra-opacity), 0 21px 33px 3px var(--shadow-key-penumbra-opacity), 0 8px 40px 7px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-22':
    '0 10px 14px -6px var(--shadow-key-umbra-opacity), 0 22px 35px 3px var(--shadow-key-penumbra-opacity), 0 8px 42px 7px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-23':
    '0 11px 14px -7px var(--shadow-key-umbra-opacity), 0 23px 36px 3px var(--shadow-key-penumbra-opacity), 0 9px 44px 8px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-24':
    '0 11px 15px -7px var(--shadow-key-umbra-opacity), 0 24px 38px 3px var(--shadow-key-penumbra-opacity), 0 9px 46px 8px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-3':
    '0 3px 3px -2px var(--shadow-key-umbra-opacity), 0 3px 4px 0 var(--shadow-key-penumbra-opacity), 0 1px 8px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-4':
    '0 2px 4px -1px var(--shadow-key-umbra-opacity), 0 4px 5px 0 var(--shadow-key-penumbra-opacity), 0 1px 10px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-5':
    '0 3px 5px -1px var(--shadow-key-umbra-opacity), 0 5px 8px 0 var(--shadow-key-penumbra-opacity), 0 1px 14px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-6':
    '0 3px 5px -1px var(--shadow-key-umbra-opacity), 0 6px 10px 0 var(--shadow-key-penumbra-opacity), 0 1px 18px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-7':
    '0 4px 5px -2px var(--shadow-key-umbra-opacity), 0 7px 10px 1px var(--shadow-key-penumbra-opacity), 0 2px 16px 1px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-8':
    '0 5px 5px -3px var(--shadow-key-umbra-opacity), 0 8px 10px 1px var(--shadow-key-penumbra-opacity), 0 3px 14px 2px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-9':
    '0 5px 6px -3px var(--shadow-key-umbra-opacity), 0 9px 12px 1px var(--shadow-key-penumbra-opacity), 0 3px 16px 2px var(--shadow-key-ambient-opacity)',
  '--shadow-key-ambient-opacity': 'rgb(0 0 0 / 0.12)',
  '--shadow-key-penumbra-opacity': 'rgb(0 0 0 / 0.14)',
  '--shadow-key-umbra-opacity': 'rgb(0 0 0 / 0.2)',
  '--shimmer-text-highlight-color': '#fff',
  '--signature-stroke-color': '#1D1B20',
  '--skeleton-avatar-background-color': 'rgba(0, 0, 0, 0.12)',
  '--skeleton-card-background-color': 'rgba(0, 0, 0, 0.12)',
  '--skeleton-title-background-color': 'rgba(0, 0, 0, 0.12)',
  '--snackbar-color': '#F5EFF7',
  '--step-content-active-color': '#000',
  '--step-content-color': 'rgba(0, 0, 0, 0.38)',
  '--step-line-background': '#000',
  '--switch-classic-handle-border':
    'color-mix(in oklab, var(--color-outline-variant) 40%, transparent)',
  '--switch-classic-track-border':
    'color-mix(in oklab, var(--color-outline-variant) 60%, transparent)',
  '--switch-handle-background': 'var(--color-surface-container-low)',
  '--switch-track-background': 'var(--color-surface-container-low)',
  '--switch-variant-handle-background': '#79747E',
  '--switch-variant-track-border-color': '#79747E',
  '--table-plain-row-hover-background': 'rgba(0, 0, 0, 0.04)',
  '--table-surface-low-background': 'var(--color-surface-container-low)',
  '--table-surface-low-row-hover-background': 'var(--color-surface-container-highest)',
  '--table-tbody-td-text-color': '#555',
  '--table-thead-th-text-color': 'rgba(0, 0, 0, 0.6)',
  '--text-2xs': '10px',
  '--time-picker-clock-item-disable-background': '#bdbdbd',
  '--time-picker-clock-item-disable-color': 'rgba(0, 0, 0, 0.26)',
  '--time-picker-clock-item-text-color': '#1D1B20',
  '--time-picker-title-color': '#1D1B20',
  '--tooltip-default-text-color': '#fff',
  '--tree-menu-divider-color': 'rgba(0, 0, 0, 0.12)',
  '--tree-menu-item-hover-background': 'rgba(0, 0, 0, 0.06)',
  '--tree-menu-item-pressed-background': 'rgba(0, 0, 0, 0.1)',
  '--uploader-standard-background': 'var(--color-surface-container-low)',
  '--watermark-content-color': '#808080',
  '--z-base': '1',
  '--z-nav': '40',
  '--z-overlay': '50',
  '--z-popover': '60',
  '--z-sticky': '10',
  '--z-toast': '70',
}

/**
 * Complete Material Design 3 Dark token map generated from `src/styles/theme.css`.
 */
export const md3DarkTokens: Readonly<Record<VarletTokenName, string>> = {
  '--action-sheet-action-item-color': 'var(--color-inverse-surface)',
  '--app-bar-color': '#211F26',
  '--app-bar-text-color': 'var(--color-inverse-surface)',
  '--avatar-text-color': '#000',
  '--badge-default-color': '#3B383E',
  '--badge-default-text-color': '#fff',
  '--bottom-navigation-item-active-background-color': '#4A4458',
  '--button-border-radius': '100px',
  '--button-danger-color': 'var(--color-danger)',
  '--button-danger-icon-color': 'var(--color-on-danger-container)',
  '--button-danger-icon-container-color': 'var(--color-danger-container)',
  '--button-danger-text-color': 'var(--color-on-danger)',
  '--button-default-color': '#3B383E',
  '--button-default-filled-color': '#3B383E',
  '--button-default-icon-color': 'var(--color-on-surface-variant)',
  '--button-default-icon-container-color': 'var(--color-surface-container-highest)',
  '--button-default-text-color': 'var(--color-primary)',
  '--button-disabled-color': 'var(--color-disabled)',
  '--button-disabled-text-color': 'var(--color-text-disabled)',
  '--button-fab-border-radius': '16px',
  '--button-fab-size': '56px',
  '--button-info-color': 'var(--color-info)',
  '--button-info-icon-color': 'var(--color-on-info-container)',
  '--button-info-icon-container-color': 'var(--color-info-container)',
  '--button-info-text-color': 'var(--color-on-info)',
  '--button-large-font-size': '16px',
  '--button-large-height': '44px',
  '--button-large-padding': '0 22px',
  '--button-mini-font-size': '10px',
  '--button-mini-height': '20px',
  '--button-mini-padding': '0 8px',
  '--button-normal-font-size': '14px',
  '--button-normal-height': '36px',
  '--button-normal-padding': '0 16px',
  '--button-primary-color': 'var(--color-primary)',
  '--button-primary-icon-color': 'var(--color-on-primary-container)',
  '--button-primary-icon-container-color': 'var(--color-primary-container)',
  '--button-primary-text-color': 'var(--color-on-primary)',
  '--button-round-padding': '6px',
  '--button-small-font-size': '12px',
  '--button-small-height': '28px',
  '--button-small-padding': '0 12px',
  '--button-success-color': 'var(--color-success)',
  '--button-success-icon-color': 'var(--color-on-success-container)',
  '--button-success-icon-container-color': 'var(--color-success-container)',
  '--button-success-text-color': 'var(--color-on-success)',
  '--button-warning-color': 'var(--color-warning)',
  '--button-warning-icon-color': 'var(--color-on-warning-container)',
  '--button-warning-icon-container-color': 'var(--color-warning-container)',
  '--button-warning-text-color': 'var(--color-on-warning)',
  '--card-surface-low-background': '#1c1b1d',
  '--card-title-color': 'var(--color-inverse-surface)',
  '--chip-default-text-color': 'var(--color-on-surface-variant)',
  '--collapse-text-color': 'var(--color-inverse-surface)',
  '--color-body': '#131217',
  '--color-danger': '#f2b8b5',
  '--color-danger-container': '#9f3b38',
  '--color-disabled': '#404040',
  '--color-info': '#cbc1dc',
  '--color-info-container': '#564f64',
  '--color-inverse-on-surface': '#333036',
  '--color-inverse-surface': '#e7e1ea',
  '--color-media-backdrop': '#000000',
  '--color-media-control-bg': 'rgba(0, 0, 0, 0.5)',
  '--color-media-control-hover-bg': 'rgba(0, 0, 0, 0.75)',
  '--color-media-control-muted': 'rgba(255, 255, 255, 0.5)',
  '--color-media-control-subtle-bg': 'rgba(0, 0, 0, 0.3)',
  '--color-media-control-text': '#ffffff',
  '--color-media-indicator-text': '#dddddd',
  '--color-on-danger': '#601410',
  '--color-on-danger-container': '#f9dedc',
  '--color-on-info': '#342e42',
  '--color-on-info-container': '#e8ddf8',
  '--color-on-primary': '#381e71',
  '--color-on-primary-container': '#e9dbff',
  '--color-on-success': '#253300',
  '--color-on-success-container': '#d6ec9c',
  '--color-on-surface': '#ffffff',
  '--color-on-surface-ink': '#e7e1ea',
  '--color-on-surface-variant': '#c9c4cf',
  '--color-on-warning': '#4b2633',
  '--color-on-warning-container': '#ffd6e2',
  '--color-outline': '#49454f',
  '--color-outline-variant': '#49454f',
  '--color-primary': '#d1bdff',
  '--color-primary-container': '#5a4393',
  '--color-scrim': 'rgba(0, 0, 0, 0.6)',
  '--color-state-hover': 'rgba(255, 255, 255, 0.08)',
  '--color-state-pressed': 'rgba(255, 255, 255, 0.12)',
  '--color-success': '#b9ce82',
  '--color-success-container': '#495c19',
  '--color-surface': '#131217',
  '--color-surface-container': '#222027',
  '--color-surface-container-high': '#2a282f',
  '--color-surface-container-highest': '#37353b',
  '--color-surface-container-low': '#1e1c21',
  '--color-surface-container-lowest': '#0e0d12',
  '--color-text': '#ffffff',
  '--color-text-disabled': '#757575',
  '--color-warning': '#efb8c8',
  '--color-warning-container': '#6f4954',
  '--counter-button-text-color': '#3B383E',
  '--counter-font-color': '#3B383E',
  '--data-table-body-cell-text-color': '#fff',
  '--data-table-fixed-shadow-color': 'rgba(0, 0, 0, 0.14)',
  '--data-table-header-cell-text-color': 'rgba(255, 255, 255, 0.6)',
  '--data-table-plain-row-hover-background': 'rgba(255, 255, 255, 0.08)',
  '--data-table-sort-trigger-color': 'rgba(255, 255, 255, 0.5)',
  '--data-table-sort-trigger-hover-background': 'rgba(209, 189, 255, 0.12)',
  '--data-table-surface-low-background': '#1c1b1d',
  '--date-picker-main-color': 'var(--color-inverse-surface)',
  '--date-picker-title-color': 'var(--color-inverse-surface)',
  '--day-picker-head-item-color': 'var(--color-inverse-surface)',
  '--dialog-title-color': 'var(--color-inverse-surface)',
  '--divider-text-color': '#aaa',
  '--ease-ripple': 'cubic-bezier(0.68, 0.01, 0.62, 0.6)',
  '--ease-standard': 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  '--field-decorator-blur-color': 'var(--color-on-surface-variant)',
  '--field-decorator-text-color': 'var(--color-inverse-surface)',
  '--floating-panel-toolbar-background': '#938F99',
  '--link-default-color': '#fff',
  '--menu-option-text-color': 'var(--color-inverse-surface)',
  '--opacity-disabled': '0.6',
  '--opacity-focus': '0.2',
  '--opacity-hover': '0.12',
  '--opacity-pressed': '0.1',
  '--option-text-color': 'var(--color-inverse-surface)',
  '--overlay-background-color': 'rgba(0, 0, 0, 0.6)',
  '--pagination-text-color': '#fff',
  '--paper-surface-low-background': '#1c1b1d',
  '--picker-option-text-color': '#fff',
  '--picker-title-text-color': '#fff',
  '--progress-label-color': '#fff',
  '--radius-shape-full': '9999px',
  '--radius-shape-lg': '16px',
  '--radius-shape-md': '12px',
  '--radius-shape-none': '0px',
  '--radius-shape-picker': '20px',
  '--radius-shape-sm': '8px',
  '--radius-shape-xl': '28px',
  '--radius-shape-xs': '4px',
  '--rail-navigation-item-indicator-hover-background': 'rgba(255, 255, 255, 0.08)',
  '--rail-navigation-item-indicator-pressed-background': 'rgba(255, 255, 255, 0.12)',
  '--result-empty-border-color': 'rgba(232,229,229,0.3)',
  '--result-empty-color': '#adadad',
  '--result-error-border-color': 'rgba(242, 184, 181, 0.3)',
  '--result-error-color': 'var(--color-danger)',
  '--result-info-border-color': 'rgba(204, 194, 220, 0.3)',
  '--result-info-color': 'var(--color-info)',
  '--result-question-border-color': 'rgba(151,194,216,0.3)',
  '--result-question-color': '#7f8e96',
  '--result-success-border-color': 'rgba(186, 207, 131, 0.3)',
  '--result-success-color': 'var(--color-success)',
  '--result-title-color': 'var(--color-inverse-surface)',
  '--result-warning-border-color': 'rgba(239, 184, 200, 0.3)',
  '--result-warning-color': 'var(--color-warning)',
  '--segmented-buttons-border-color': '#938F99',
  '--select-chip-background-color': 'var(--color-surface-container-highest)',
  '--shadow-elevation-0':
    '0 0 0 0 var(--shadow-key-umbra-opacity), 0 0 0 0 var(--shadow-key-penumbra-opacity), 0 0 0 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-1':
    '0 2px 1px -1px var(--shadow-key-umbra-opacity), 0 1px 1px 0 var(--shadow-key-penumbra-opacity), 0 1px 3px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-10':
    '0 6px 6px -3px var(--shadow-key-umbra-opacity), 0 10px 14px 1px var(--shadow-key-penumbra-opacity), 0 4px 18px 3px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-11':
    '0 6px 7px -4px var(--shadow-key-umbra-opacity), 0 11px 15px 1px var(--shadow-key-penumbra-opacity), 0 4px 20px 3px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-12':
    '0 7px 8px -4px var(--shadow-key-umbra-opacity), 0 12px 17px 2px var(--shadow-key-penumbra-opacity), 0 5px 22px 4px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-13':
    '0 7px 8px -4px var(--shadow-key-umbra-opacity), 0 13px 19px 2px var(--shadow-key-penumbra-opacity), 0 5px 24px 4px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-14':
    '0 7px 9px -4px var(--shadow-key-umbra-opacity), 0 14px 21px 2px var(--shadow-key-penumbra-opacity), 0 5px 26px 4px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-15':
    '0 8px 9px -5px var(--shadow-key-umbra-opacity), 0 15px 22px 2px var(--shadow-key-penumbra-opacity), 0 6px 28px 5px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-16':
    '0 8px 10px -5px var(--shadow-key-umbra-opacity), 0 16px 24px 2px var(--shadow-key-penumbra-opacity), 0 6px 30px 5px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-17':
    '0 8px 11px -5px var(--shadow-key-umbra-opacity), 0 17px 26px 2px var(--shadow-key-penumbra-opacity), 0 6px 32px 5px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-18':
    '0 9px 11px -5px var(--shadow-key-umbra-opacity), 0 18px 28px 2px var(--shadow-key-penumbra-opacity), 0 7px 34px 6px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-19':
    '0 9px 12px -6px var(--shadow-key-umbra-opacity), 0 19px 29px 2px var(--shadow-key-penumbra-opacity), 0 7px 36px 6px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-2':
    '0 3px 1px -2px var(--shadow-key-umbra-opacity), 0 2px 2px 0 var(--shadow-key-penumbra-opacity), 0 1px 5px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-20':
    '0 10px 13px -6px var(--shadow-key-umbra-opacity), 0 20px 31px 3px var(--shadow-key-penumbra-opacity), 0 8px 38px 7px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-21':
    '0 10px 13px -6px var(--shadow-key-umbra-opacity), 0 21px 33px 3px var(--shadow-key-penumbra-opacity), 0 8px 40px 7px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-22':
    '0 10px 14px -6px var(--shadow-key-umbra-opacity), 0 22px 35px 3px var(--shadow-key-penumbra-opacity), 0 8px 42px 7px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-23':
    '0 11px 14px -7px var(--shadow-key-umbra-opacity), 0 23px 36px 3px var(--shadow-key-penumbra-opacity), 0 9px 44px 8px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-24':
    '0 11px 15px -7px var(--shadow-key-umbra-opacity), 0 24px 38px 3px var(--shadow-key-penumbra-opacity), 0 9px 46px 8px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-3':
    '0 3px 3px -2px var(--shadow-key-umbra-opacity), 0 3px 4px 0 var(--shadow-key-penumbra-opacity), 0 1px 8px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-4':
    '0 2px 4px -1px var(--shadow-key-umbra-opacity), 0 4px 5px 0 var(--shadow-key-penumbra-opacity), 0 1px 10px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-5':
    '0 3px 5px -1px var(--shadow-key-umbra-opacity), 0 5px 8px 0 var(--shadow-key-penumbra-opacity), 0 1px 14px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-6':
    '0 3px 5px -1px var(--shadow-key-umbra-opacity), 0 6px 10px 0 var(--shadow-key-penumbra-opacity), 0 1px 18px 0 var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-7':
    '0 4px 5px -2px var(--shadow-key-umbra-opacity), 0 7px 10px 1px var(--shadow-key-penumbra-opacity), 0 2px 16px 1px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-8':
    '0 5px 5px -3px var(--shadow-key-umbra-opacity), 0 8px 10px 1px var(--shadow-key-penumbra-opacity), 0 3px 14px 2px var(--shadow-key-ambient-opacity)',
  '--shadow-elevation-9':
    '0 5px 6px -3px var(--shadow-key-umbra-opacity), 0 9px 12px 1px var(--shadow-key-penumbra-opacity), 0 3px 16px 2px var(--shadow-key-ambient-opacity)',
  '--shadow-key-ambient-opacity': 'rgb(0 0 0 / 0.12)',
  '--shadow-key-penumbra-opacity': 'rgb(0 0 0 / 0.14)',
  '--shadow-key-umbra-opacity': 'rgb(0 0 0 / 0.2)',
  '--shimmer-text-highlight-color': '#000',
  '--signature-stroke-color': 'var(--color-inverse-surface)',
  '--skeleton-avatar-background-color': 'hsla(0,0%,100%,.12)',
  '--skeleton-card-background-color': 'hsla(0,0%,100%,.12)',
  '--skeleton-title-background-color': 'hsla(0,0%,100%,.12)',
  '--snackbar-color': '#322F35',
  '--step-content-active-color': '#fff',
  '--step-content-color': 'rgba(255, 255, 255, .38)',
  '--step-line-background': '#fff',
  '--switch-classic-handle-border': 'transparent',
  '--switch-classic-track-border': 'transparent',
  '--switch-handle-background': '#727272',
  '--switch-track-background': '#727272',
  '--switch-variant-handle-background': '#938F99',
  '--switch-variant-track-border-color': '#938F99',
  '--table-plain-row-hover-background': 'rgba(255, 255, 255, 0.08)',
  '--table-surface-low-background': '#1c1b1d',
  '--table-surface-low-row-hover-background': '#1c1b1d',
  '--table-tbody-td-text-color': '#fff',
  '--table-thead-th-text-color': 'rgba(255, 255, 255, 0.6)',
  '--text-2xs': '10px',
  '--time-picker-clock-item-disable-background': '#ccc',
  '--time-picker-clock-item-disable-color': '#888',
  '--time-picker-clock-item-text-color': 'var(--color-inverse-surface)',
  '--time-picker-title-color': 'var(--color-inverse-surface)',
  '--tooltip-default-text-color': '#322F35',
  '--tree-menu-divider-color': 'rgba(255, 255, 255, 0.12)',
  '--tree-menu-item-hover-background': 'rgba(255, 255, 255, 0.08)',
  '--tree-menu-item-pressed-background': 'rgba(255, 255, 255, 0.12)',
  '--uploader-standard-background': 'var(--color-surface-container-highest)',
  '--watermark-content-color': '#ffffff',
  '--z-base': '1',
  '--z-nav': '40',
  '--z-overlay': '50',
  '--z-popover': '60',
  '--z-sticky': '10',
  '--z-toast': '70',
}
