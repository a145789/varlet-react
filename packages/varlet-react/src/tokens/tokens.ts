// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run `node scripts/generate-tokens.mjs`.

export type VarletGlobalTokenName =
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
  | '--color-text-disabled'
  | '--color-warning'
  | '--color-warning-container'
  | '--ease-material-standard'
  | '--ease-ripple'
  | '--ease-snappy'
  | '--ease-standard'
  | '--gradient-picker-mask'
  | '--gradient-skeleton-shimmer'
  | '--opacity-disabled'
  | '--opacity-focus'
  | '--opacity-hover'
  | '--opacity-pressed'
  | '--radius-shape-2xl'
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

export type VarletComponentTokenName = never

export type VarletTokenName = VarletGlobalTokenName | VarletComponentTokenName

/**
 * Complete Material Design 3 Light token map generated from `src/styles/theme.css`.
 */
export const md3LightTokens: Readonly<Record<VarletTokenName, string>> = {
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
  '--color-outline': '#79747e',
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
  '--color-text-disabled': '#ababab',
  '--color-warning': '#7f5361',
  '--color-warning-container': '#ffd6e2',
  '--ease-material-standard': 'cubic-bezier(0.4, 0, 0.2, 1)',
  '--ease-ripple': 'cubic-bezier(0.68, 0.01, 0.62, 0.6)',
  '--ease-snappy': 'cubic-bezier(0.18, 0.89, 0.32, 1.28)',
  '--ease-standard': 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  '--gradient-picker-mask':
    'linear-gradient(180deg, color-mix(in srgb, var(--color-surface) 90%, transparent), color-mix(in srgb, var(--color-surface) 40%, transparent)), linear-gradient(0deg, color-mix(in srgb, var(--color-surface) 90%, transparent), color-mix(in srgb, var(--color-surface) 40%, transparent))',
  '--gradient-skeleton-shimmer':
    'linear-gradient(90deg, hsla(0, 0%, 100%, 0), hsla(0, 0%, 100%, 0.3), hsla(0, 0%, 100%, 0))',
  '--opacity-disabled': '0.6',
  '--opacity-focus': '0.2',
  '--opacity-hover': '0.12',
  '--opacity-pressed': '0.1',
  '--radius-shape-2xl': '24px',
  '--radius-shape-full': '9999px',
  '--radius-shape-lg': '16px',
  '--radius-shape-md': '12px',
  '--radius-shape-none': '0px',
  '--radius-shape-picker': '20px',
  '--radius-shape-sm': '8px',
  '--radius-shape-xl': '28px',
  '--radius-shape-xs': '4px',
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
  '--text-2xs': '10px',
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
  '--color-outline': '#938f99',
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
  '--color-text-disabled': '#757575',
  '--color-warning': '#efb8c8',
  '--color-warning-container': '#6f4954',
  '--ease-material-standard': 'cubic-bezier(0.4, 0, 0.2, 1)',
  '--ease-ripple': 'cubic-bezier(0.68, 0.01, 0.62, 0.6)',
  '--ease-snappy': 'cubic-bezier(0.18, 0.89, 0.32, 1.28)',
  '--ease-standard': 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  '--gradient-picker-mask':
    'linear-gradient(180deg, color-mix(in srgb, var(--color-surface) 90%, transparent), color-mix(in srgb, var(--color-surface) 40%, transparent)), linear-gradient(0deg, color-mix(in srgb, var(--color-surface) 90%, transparent), color-mix(in srgb, var(--color-surface) 40%, transparent))',
  '--gradient-skeleton-shimmer':
    'linear-gradient(90deg, hsla(0,0%,100%,0), hsla(0,0%,100%,.05), hsla(0,0%,100%,0))',
  '--opacity-disabled': '0.6',
  '--opacity-focus': '0.2',
  '--opacity-hover': '0.12',
  '--opacity-pressed': '0.1',
  '--radius-shape-2xl': '24px',
  '--radius-shape-full': '9999px',
  '--radius-shape-lg': '16px',
  '--radius-shape-md': '12px',
  '--radius-shape-none': '0px',
  '--radius-shape-picker': '20px',
  '--radius-shape-sm': '8px',
  '--radius-shape-xl': '28px',
  '--radius-shape-xs': '4px',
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
  '--text-2xs': '10px',
  '--z-base': '1',
  '--z-nav': '40',
  '--z-overlay': '50',
  '--z-popover': '60',
  '--z-sticky': '10',
  '--z-toast': '70',
}
