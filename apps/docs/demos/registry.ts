import type { ComponentType } from 'react'

export type DemoCategoryId = 'basic' | 'display' | 'navigation' | 'hooks' | 'feedback' | 'form'

export interface DemoCategory {
  readonly id: DemoCategoryId
  readonly labelZh: string
  readonly labelEn: string
}

export interface DemoLoaderItem {
  readonly id: string
  readonly load: () => Promise<{ default: ComponentType }>
}

export interface DemoEntry {
  readonly slug: string
  readonly titleZh: string
  readonly titleEn: string
  readonly categoryId: DemoCategoryId
  readonly demos: readonly DemoLoaderItem[]
}

export const DEMO_CATEGORIES: readonly DemoCategory[] = [
  { id: 'basic', labelZh: '基础组件', labelEn: 'Basic Components' },
  { id: 'display', labelZh: '展示与布局', labelEn: 'Display & Layout' },
  { id: 'navigation', labelZh: '导航组件', labelEn: 'Navigation' },
  { id: 'hooks', labelZh: '交互 Hooks', labelEn: 'Hooks' },
  { id: 'feedback', labelZh: '反馈与选择器', labelEn: 'Feedback & Pickers' },
  { id: 'form', labelZh: '表单组件', labelEn: 'Form Components' },
]

export const DEMO_LIST: readonly DemoEntry[] = [
  {
    slug: 'style-provider',
    titleZh: 'StyleProvider 样式定制',
    titleEn: 'StyleProvider',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./style-provider/basic') },
      { id: 'custom-tag', load: () => import('./style-provider/custom-tag') },
    ],
  },
  {
    slug: 'button',
    titleZh: 'Button 按钮',
    titleEn: 'Button',
    categoryId: 'basic',
    demos: [
      { id: 'variants', load: () => import('./button/variants') },
      { id: 'colors', load: () => import('./button/colors') },
      { id: 'sizes', load: () => import('./button/sizes') },
      { id: 'shapes', load: () => import('./button/shapes') },
      { id: 'loading', load: () => import('./button/loading') },
      { id: 'icons', load: () => import('./button/icons') },
    ],
  },
  {
    slug: 'button-group',
    titleZh: 'ButtonGroup 按钮组',
    titleEn: 'ButtonGroup',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./button-group/basic') },
      { id: 'modes', load: () => import('./button-group/modes') },
      { id: 'direction-and-size', load: () => import('./button-group/direction-and-size') },
    ],
  },
  {
    slug: 'fab',
    titleZh: 'Fab 悬浮动作按钮',
    titleEn: 'Fab',
    categoryId: 'basic',
    demos: [{ id: 'basic', load: () => import('./fab/basic') }],
  },
  {
    slug: 'breadcrumbs',
    titleZh: 'Breadcrumbs 面包屑',
    titleEn: 'Breadcrumbs',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./breadcrumbs/basic') },
      { id: 'separator', load: () => import('./breadcrumbs/separator') },
      { id: 'events', load: () => import('./breadcrumbs/events') },
    ],
  },
  {
    slug: 'link',
    titleZh: 'Link 链接',
    titleEn: 'Link',
    categoryId: 'basic',
    demos: [
      { id: 'colors', load: () => import('./link/colors') },
      { id: 'underline', load: () => import('./link/underline') },
      { id: 'icons-and-external', load: () => import('./link/icons-and-external') },
      { id: 'disabled', load: () => import('./link/disabled') },
    ],
  },
  {
    slug: 'cell',
    titleZh: 'Cell 单元格',
    titleEn: 'Cell',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./cell/basic') },
      { id: 'icons-and-extra', load: () => import('./cell/icons-and-extra') },
      { id: 'borders', load: () => import('./cell/borders') },
      { id: 'interactive', load: () => import('./cell/interactive') },
    ],
  },
  {
    slug: 'icon',
    titleZh: 'Icon 图标',
    titleEn: 'Icon',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./icon/basic') },
      { id: 'sizes-and-colors', load: () => import('./icon/sizes-and-colors') },
      { id: 'image', load: () => import('./icon/image') },
      { id: 'transition', load: () => import('./icon/transition') },
    ],
  },
  {
    slug: 'image',
    titleZh: 'Image 图片',
    titleEn: 'Image',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./image/basic') },
      { id: 'fit', load: () => import('./image/fit') },
      { id: 'lazy', load: () => import('./image/lazy') },
      { id: 'slots', load: () => import('./image/slots') },
    ],
  },
  {
    slug: 'avatar',
    titleZh: 'Avatar 头像',
    titleEn: 'Avatar',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./avatar/basic') },
      { id: 'sizes-and-shapes', load: () => import('./avatar/sizes-and-shapes') },
      { id: 'bordered', load: () => import('./avatar/bordered') },
      { id: 'group', load: () => import('./avatar/group') },
    ],
  },
  {
    slug: 'loading',
    titleZh: 'Loading 加载',
    titleEn: 'Loading',
    categoryId: 'basic',
    demos: [
      { id: 'types', load: () => import('./loading/types') },
      { id: 'colors', load: () => import('./loading/colors') },
      { id: 'sizes', load: () => import('./loading/sizes') },
      { id: 'overlay', load: () => import('./loading/overlay') },
    ],
  },
  {
    slug: 'chip',
    titleZh: 'Chip 纸片',
    titleEn: 'Chip',
    categoryId: 'basic',
    demos: [
      { id: 'variants', load: () => import('./chip/variants') },
      { id: 'colors', load: () => import('./chip/colors') },
      { id: 'sizes-and-shapes', load: () => import('./chip/sizes-and-shapes') },
      { id: 'icons-and-closable', load: () => import('./chip/icons-and-closable') },
    ],
  },
  {
    slug: 'badge',
    titleZh: 'Badge 徽标',
    titleEn: 'Badge',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./badge/basic') },
      { id: 'colors', load: () => import('./badge/colors') },
      { id: 'dot-and-hidden', load: () => import('./badge/dot-and-hidden') },
      { id: 'position', load: () => import('./badge/position') },
    ],
  },
  {
    slug: 'ellipsis',
    titleZh: 'Ellipsis 文本省略',
    titleEn: 'Ellipsis',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./ellipsis/basic') },
      { id: 'expand', load: () => import('./ellipsis/expand') },
      { id: 'tooltip', load: () => import('./ellipsis/tooltip') },
    ],
  },
  {
    slug: 'shimmer-text',
    titleZh: 'ShimmerText 流光文字',
    titleEn: 'ShimmerText',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./shimmer-text/basic') },
      { id: 'colors', load: () => import('./shimmer-text/colors') },
      { id: 'controls', load: () => import('./shimmer-text/controls') },
    ],
  },
  {
    slug: 'paper',
    titleZh: 'Paper 纸张',
    titleEn: 'Paper',
    categoryId: 'basic',
    demos: [
      { id: 'basic', load: () => import('./paper/basic') },
      { id: 'variants', load: () => import('./paper/variants') },
      { id: 'interactions', load: () => import('./paper/interactions') },
    ],
  },
  {
    slug: 'space',
    titleZh: 'Space 间隔',
    titleEn: 'Space',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./space/basic') },
      { id: 'sizes', load: () => import('./space/sizes') },
      { id: 'direction', load: () => import('./space/direction') },
      { id: 'align-and-justify', load: () => import('./space/align-and-justify') },
    ],
  },
  {
    slug: 'layout',
    titleZh: 'Layout 栅格布局',
    titleEn: 'Layout',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./layout/basic') },
      { id: 'responsive', load: () => import('./layout/responsive') },
    ],
  },
  {
    slug: 'sticky',
    titleZh: 'Sticky 粘性布局',
    titleEn: 'Sticky',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./sticky/basic') }],
  },
  {
    slug: 'divider',
    titleZh: 'Divider 分割线',
    titleEn: 'Divider',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./divider/basic') },
      { id: 'styles', load: () => import('./divider/styles') },
      { id: 'vertical', load: () => import('./divider/vertical') },
    ],
  },
  {
    slug: 'card',
    titleZh: 'Card 卡片',
    titleEn: 'Card',
    categoryId: 'display',
    demos: [
      { id: 'variants', load: () => import('./card/variants') },
      { id: 'media', load: () => import('./card/media') },
      { id: 'horizontal', load: () => import('./card/horizontal') },
      { id: 'compound', load: () => import('./card/compound') },
    ],
  },
  {
    slug: 'skeleton',
    titleZh: 'Skeleton 骨架屏',
    titleEn: 'Skeleton',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./skeleton/basic') },
      { id: 'avatar-and-card', load: () => import('./skeleton/avatar-and-card') },
      { id: 'loading-toggle', load: () => import('./skeleton/loading-toggle') },
    ],
  },
  {
    slug: 'collapse',
    titleZh: 'Collapse 折叠面板',
    titleEn: 'Collapse',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./collapse/basic') },
      { id: 'accordion', load: () => import('./collapse/accordion') },
      { id: 'styles', load: () => import('./collapse/styles') },
      { id: 'icons-and-arrow', load: () => import('./collapse/icons-and-arrow') },
    ],
  },
  {
    slug: 'collapse-transition',
    titleZh: 'CollapseTransition 折叠动效',
    titleEn: 'CollapseTransition',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./collapse-transition/basic') }],
  },
  {
    slug: 'progress',
    titleZh: 'Progress 进度条',
    titleEn: 'Progress',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./progress/basic') },
      { id: 'colors-and-track', load: () => import('./progress/colors-and-track') },
      { id: 'indeterminate', load: () => import('./progress/indeterminate') },
      { id: 'circle', load: () => import('./progress/circle') },
    ],
  },
  {
    slug: 'list',
    titleZh: 'List 无限滚动列表',
    titleEn: 'List',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./list/basic') },
      { id: 'error-retry', load: () => import('./list/error-retry') },
    ],
  },
  {
    slug: 'swipe',
    titleZh: 'Swipe 轮播',
    titleEn: 'Swipe',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./swipe/basic') }],
  },
  {
    slug: 'steps',
    titleZh: 'Steps 步骤条',
    titleEn: 'Steps',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./steps/basic') }],
  },
  {
    slug: 'image-preview',
    titleZh: 'ImagePreview 图片预览',
    titleEn: 'ImagePreview',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./image-preview/basic') }],
  },
  {
    slug: 'result',
    titleZh: 'Result 结果',
    titleEn: 'Result',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./result/basic') },
      { id: 'custom', load: () => import('./result/custom') },
    ],
  },
  {
    slug: 'table',
    titleZh: 'Table 表格',
    titleEn: 'Table',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./table/basic') },
      { id: 'scroll-border', load: () => import('./table/scroll-border') },
    ],
  },
  {
    slug: 'data-table',
    titleZh: 'DataTable 数据表格',
    titleEn: 'DataTable',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./data-table/basic') },
      { id: 'sorting', load: () => import('./data-table/sorting') },
      { id: 'layout-and-fixed', load: () => import('./data-table/layout-and-fixed') },
      { id: 'states', load: () => import('./data-table/states') },
    ],
  },
  {
    slug: 'pagination',
    titleZh: 'Pagination 分页',
    titleEn: 'Pagination',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./pagination/basic') }],
  },
  {
    slug: 'watermark',
    titleZh: 'Watermark 水印',
    titleEn: 'Watermark',
    categoryId: 'display',
    demos: [
      { id: 'basic', load: () => import('./watermark/basic') },
      { id: 'image-and-style', load: () => import('./watermark/image-and-style') },
    ],
  },
  {
    slug: 'code',
    titleZh: 'Code 代码块',
    titleEn: 'Code',
    categoryId: 'display',
    demos: [{ id: 'basic', load: () => import('./code/basic') }],
  },
  {
    slug: 'tabs',
    titleZh: 'Tabs 选项卡',
    titleEn: 'Tabs',
    categoryId: 'navigation',
    demos: [
      { id: 'basic', load: () => import('./tabs/basic') },
      { id: 'named', load: () => import('./tabs/named') },
      { id: 'short-indicator', load: () => import('./tabs/short-indicator') },
      { id: 'custom-style', load: () => import('./tabs/custom-style') },
      { id: 'disabled', load: () => import('./tabs/disabled') },
      { id: 'scrollable', load: () => import('./tabs/scrollable') },
      { id: 'item-vertical', load: () => import('./tabs/item-vertical') },
      { id: 'layout-vertical', load: () => import('./tabs/layout-vertical') },
      { id: 'view-relation', load: () => import('./tabs/view-relation') },
      { id: 'sticky', load: () => import('./tabs/sticky') },
      { id: 'indicator-position', load: () => import('./tabs/indicator-position') },
    ],
  },
  {
    slug: 'index-bar',
    titleZh: 'IndexBar 索引栏',
    titleEn: 'IndexBar',
    categoryId: 'navigation',
    demos: [{ id: 'basic', load: () => import('./index-bar/basic') }],
  },
  {
    slug: 'app-bar',
    titleZh: 'AppBar 导航栏',
    titleEn: 'AppBar',
    categoryId: 'navigation',
    demos: [
      { id: 'basic', load: () => import('./app-bar/basic') },
      { id: 'colors-and-style', load: () => import('./app-bar/colors-and-style') },
      { id: 'with-content', load: () => import('./app-bar/with-content') },
    ],
  },
  {
    slug: 'bottom-navigation',
    titleZh: 'BottomNavigation 底部导航栏',
    titleEn: 'BottomNavigation',
    categoryId: 'navigation',
    demos: [
      { id: 'basic', load: () => import('./bottom-navigation/basic') },
      { id: 'badge-and-disabled', load: () => import('./bottom-navigation/badge-and-disabled') },
      { id: 'events', load: () => import('./bottom-navigation/events') },
      { id: 'style-and-fab', load: () => import('./bottom-navigation/style-and-fab') },
    ],
  },
  {
    slug: 'rail-navigation',
    titleZh: 'RailNavigation 单轨导航',
    titleEn: 'RailNavigation',
    categoryId: 'navigation',
    demos: [
      { id: 'basic', load: () => import('./rail-navigation/basic') },
      { id: 'states-and-badges', load: () => import('./rail-navigation/states-and-badges') },
      { id: 'events-and-slots', load: () => import('./rail-navigation/events-and-slots') },
    ],
  },
  {
    slug: 'tree-menu',
    titleZh: 'TreeMenu 树形菜单',
    titleEn: 'TreeMenu',
    categoryId: 'navigation',
    demos: [{ id: 'basic', load: () => import('./tree-menu/basic') }],
  },
  {
    slug: 'ripple',
    titleZh: 'useRipple 水波纹',
    titleEn: 'useRipple',
    categoryId: 'hooks',
    demos: [
      { id: 'basic', load: () => import('./ripple/basic') },
      { id: 'custom-color', load: () => import('./ripple/custom-color') },
    ],
  },
  {
    slug: 'lazy',
    titleZh: 'useInView 懒加载',
    titleEn: 'useInView (Lazy)',
    categoryId: 'hooks',
    demos: [
      { id: 'basic', load: () => import('./lazy/basic') },
      { id: 'placeholder', load: () => import('./lazy/placeholder') },
    ],
  },
  {
    slug: 'hover',
    titleZh: 'useHover 悬停',
    titleEn: 'useHover',
    categoryId: 'hooks',
    demos: [
      { id: 'basic', load: () => import('./hover/basic') },
      { id: 'overlay', load: () => import('./hover/overlay') },
    ],
  },
  {
    slug: 'alert',
    titleZh: 'Alert 警告提示',
    titleEn: 'Alert',
    categoryId: 'feedback',
    demos: [
      { id: 'variants', load: () => import('./alert/variants') },
      { id: 'colors', load: () => import('./alert/colors') },
      { id: 'icons-and-actions', load: () => import('./alert/icons-and-actions') },
      { id: 'closable', load: () => import('./alert/closable') },
    ],
  },
  {
    slug: 'drag',
    titleZh: 'Drag 拖拽',
    titleEn: 'Drag',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./drag/basic') }],
  },
  {
    slug: 'snackbar',
    titleZh: 'Snackbar 消息条',
    titleEn: 'Snackbar',
    categoryId: 'feedback',
    demos: [
      { id: 'declarative', load: () => import('./snackbar/declarative') },
      { id: 'basic', load: () => import('./snackbar/basic') },
      { id: 'types', load: () => import('./snackbar/types') },
    ],
  },
  {
    slug: 'action-sheet',
    titleZh: 'ActionSheet 动作面板',
    titleEn: 'ActionSheet',
    categoryId: 'feedback',
    demos: [
      { id: 'imperative', load: () => import('./action-sheet/imperative') },
      { id: 'basic', load: () => import('./action-sheet/basic') },
      { id: 'icons-and-states', load: () => import('./action-sheet/icons-and-states') },
    ],
  },
  {
    slug: 'floating-panel',
    titleZh: 'FloatingPanel 浮动面板',
    titleEn: 'FloatingPanel',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./floating-panel/basic') }],
  },
  {
    slug: 'dialog',
    titleZh: 'Dialog 对话框',
    titleEn: 'Dialog',
    categoryId: 'feedback',
    demos: [
      { id: 'imperative', load: () => import('./dialog/imperative') },
      { id: 'basic', load: () => import('./dialog/basic') },
      { id: 'before-close', load: () => import('./dialog/before-close') },
      { id: 'compound', load: () => import('./dialog/compound') },
    ],
  },
  {
    slug: 'pull-refresh',
    titleZh: 'PullRefresh 下拉刷新',
    titleEn: 'PullRefresh',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./pull-refresh/basic') }],
  },
  {
    slug: 'overlay',
    titleZh: 'Overlay 遮罩层',
    titleEn: 'Overlay',
    categoryId: 'feedback',
    demos: [
      { id: 'basic', load: () => import('./overlay/basic') },
      { id: 'content', load: () => import('./overlay/content') },
      { id: 'options', load: () => import('./overlay/options') },
    ],
  },
  {
    slug: 'popup',
    titleZh: 'Popup 弹出层',
    titleEn: 'Popup',
    categoryId: 'feedback',
    demos: [
      { id: 'positions', load: () => import('./popup/positions') },
      { id: 'overlay', load: () => import('./popup/overlay') },
    ],
  },
  {
    slug: 'menu',
    titleZh: 'Menu 菜单',
    titleEn: 'Menu',
    categoryId: 'feedback',
    demos: [
      { id: 'basic', load: () => import('./menu/basic') },
      { id: 'icons-and-states', load: () => import('./menu/icons-and-states') },
      { id: 'groups', load: () => import('./menu/groups') },
      { id: 'radius', load: () => import('./menu/radius') },
    ],
  },
  {
    slug: 'menu-select',
    titleZh: 'MenuSelect 菜单选择器',
    titleEn: 'MenuSelect',
    categoryId: 'feedback',
    demos: [
      { id: 'basic', load: () => import('./menu-select/basic') },
      { id: 'sizes-and-options', load: () => import('./menu-select/sizes-and-options') },
      { id: 'advanced', load: () => import('./menu-select/advanced') },
    ],
  },
  {
    slug: 'tooltip',
    titleZh: 'Tooltip 文字提示',
    titleEn: 'Tooltip',
    categoryId: 'feedback',
    demos: [
      { id: 'basic', load: () => import('./tooltip/basic') },
      { id: 'placement', load: () => import('./tooltip/placement') },
      { id: 'colors', load: () => import('./tooltip/colors') },
      { id: 'delay-and-controlled', load: () => import('./tooltip/delay-and-controlled') },
      { id: 'compound', load: () => import('./tooltip/compound') },
    ],
  },
  {
    slug: 'back-top',
    titleZh: 'BackTop 回到顶部',
    titleEn: 'BackTop',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./back-top/basic') }],
  },
  {
    slug: 'loading-bar',
    titleZh: 'LoadingBar 加载条',
    titleEn: 'LoadingBar',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./loading-bar/basic') }],
  },
  {
    slug: 'count-to',
    titleZh: 'CountTo 数字动画',
    titleEn: 'CountTo',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./count-to/basic') }],
  },
  {
    slug: 'countdown',
    titleZh: 'Countdown 倒计时',
    titleEn: 'Countdown',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./countdown/basic') }],
  },
  {
    slug: 'picker',
    titleZh: 'Picker 多列选择器',
    titleEn: 'Picker',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./picker/basic') }],
  },
  {
    slug: 'date-picker',
    titleZh: 'DatePicker 日期选择器',
    titleEn: 'DatePicker',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./date-picker/basic') }],
  },
  {
    slug: 'time-picker',
    titleZh: 'TimePicker 时间选择器',
    titleEn: 'TimePicker',
    categoryId: 'feedback',
    demos: [{ id: 'basic', load: () => import('./time-picker/basic') }],
  },
  {
    slug: 'signature',
    titleZh: 'Signature 签名',
    titleEn: 'Signature',
    categoryId: 'feedback',
    demos: [
      { id: 'basic', load: () => import('./signature/basic') },
      { id: 'custom', load: () => import('./signature/custom') },
    ],
  },
  {
    slug: 'form',
    titleZh: 'Form 表单',
    titleEn: 'Form',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./form/basic') },
      { id: 'standard-schema', load: () => import('./form/standard-schema') },
      { id: 'states', load: () => import('./form/states') },
    ],
  },
  {
    slug: 'input',
    titleZh: 'Input 输入框',
    titleEn: 'Input',
    categoryId: 'form',
    demos: [
      { id: 'standard', load: () => import('./input/standard') },
      { id: 'outlined', load: () => import('./input/outlined') },
      { id: 'filled', load: () => import('./input/filled') },
    ],
  },
  {
    slug: 'date-input',
    titleZh: 'DateInput 日期输入框',
    titleEn: 'DateInput',
    categoryId: 'form',
    demos: [
      { id: 'standard', load: () => import('./date-input/standard') },
      { id: 'outlined', load: () => import('./date-input/outlined') },
      { id: 'filled', load: () => import('./date-input/filled') },
    ],
  },
  {
    slug: 'otp-input',
    titleZh: 'OtpInput 验证码输入框',
    titleEn: 'OtpInput',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./otp-input/basic') },
      { id: 'states', load: () => import('./otp-input/states') },
      { id: 'types-and-align', load: () => import('./otp-input/types-and-align') },
    ],
  },
  {
    slug: 'auto-complete',
    titleZh: 'AutoComplete 自动补全',
    titleEn: 'AutoComplete',
    categoryId: 'form',
    demos: [
      { id: 'standard', load: () => import('./auto-complete/standard') },
      { id: 'outlined', load: () => import('./auto-complete/outlined') },
      { id: 'filled', load: () => import('./auto-complete/filled') },
      { id: 'menu-radius', load: () => import('./auto-complete/menu-radius') },
    ],
  },
  {
    slug: 'select',
    titleZh: 'Select 选择框',
    titleEn: 'Select',
    categoryId: 'form',
    demos: [
      { id: 'standard', load: () => import('./select/standard') },
      { id: 'outlined', load: () => import('./select/outlined') },
      { id: 'filled', load: () => import('./select/filled') },
      { id: 'radius', load: () => import('./select/radius') },
    ],
  },
  {
    slug: 'segmented-buttons',
    titleZh: 'SegmentedButtons 分段按钮',
    titleEn: 'SegmentedButtons',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./segmented-buttons/basic') },
      { id: 'variants', load: () => import('./segmented-buttons/variants') },
    ],
  },
  {
    slug: 'radio',
    titleZh: 'Radio 单选框',
    titleEn: 'Radio',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./radio/basic') },
      { id: 'direction', load: () => import('./radio/direction') },
      { id: 'colors-and-sizes', load: () => import('./radio/colors-and-sizes') },
    ],
  },
  {
    slug: 'checkbox',
    titleZh: 'Checkbox 复选框',
    titleEn: 'Checkbox',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./checkbox/basic') },
      { id: 'colors', load: () => import('./checkbox/colors') },
      { id: 'indeterminate', load: () => import('./checkbox/indeterminate') },
      { id: 'group', load: () => import('./checkbox/group') },
    ],
  },
  {
    slug: 'counter',
    titleZh: 'Counter 计数器',
    titleEn: 'Counter',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./counter/basic') },
      { id: 'colors-and-sizes', load: () => import('./counter/colors-and-sizes') },
      { id: 'states', load: () => import('./counter/states') },
    ],
  },
  {
    slug: 'switch',
    titleZh: 'Switch 开关',
    titleEn: 'Switch',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./switch/basic') },
      { id: 'colors', load: () => import('./switch/colors') },
      { id: 'sizes', load: () => import('./switch/sizes') },
      { id: 'states', load: () => import('./switch/states') },
      { id: 'variants', load: () => import('./switch/variants') },
    ],
  },
  {
    slug: 'slider',
    titleZh: 'Slider 滑块',
    titleEn: 'Slider',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./slider/basic') },
      { id: 'range', load: () => import('./slider/range') },
      { id: 'step-and-label', load: () => import('./slider/step-and-label') },
      { id: 'vertical', load: () => import('./slider/vertical') },
      { id: 'colors', load: () => import('./slider/colors') },
    ],
  },
  {
    slug: 'rate',
    titleZh: 'Rate 评分',
    titleEn: 'Rate',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./rate/basic') },
      { id: 'custom', load: () => import('./rate/custom') },
    ],
  },
  {
    slug: 'uploader',
    titleZh: 'Uploader 文件上传',
    titleEn: 'Uploader',
    categoryId: 'form',
    demos: [
      { id: 'basic', load: () => import('./uploader/basic') },
      { id: 'dropzone', load: () => import('./uploader/dropzone') },
      { id: 'variants-and-states', load: () => import('./uploader/variants-and-states') },
    ],
  },
]

export const DEMO_REGISTRY: Readonly<Record<string, DemoEntry>> = Object.fromEntries(
  DEMO_LIST.map((entry) => [entry.slug, entry]),
)

/**
 * Extracts a known component slug from a docs pathname, accounting for base path,
 * optional `/en` prefix, and optional `.html` suffix.
 */
export function getComponentSlugFromPath(pathname: string): string | null {
  const cleaned = pathname.replace(/\.html$/, '').replace(/\/+$/, '')
  const match = cleaned.match(/\/components\/([^/]+)$/)
  if (!match) {
    return null
  }
  const slug = match[1]
  return slug && Object.hasOwn(DEMO_REGISTRY, slug) ? slug : null
}
