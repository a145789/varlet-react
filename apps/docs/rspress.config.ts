import path from 'node:path'
import { defineConfig } from '@rspress/core'
import { pluginPreview } from '@rspress/plugin-preview'

const previewWrapperPath = path.resolve(import.meta.dirname, 'theme/preview-wrapper.tsx')
const demoLocalePath = path.resolve(import.meta.dirname, 'demos/_shared/use-demo-locale.ts')
const docsBase = process.env.DOCS_BASE ?? (process.env.GITHUB_ACTIONS ? '/varlet-react/' : '/')

export default defineConfig({
  root: 'docs',
  base: docsBase,
  lang: 'zh',
  title: 'Varlet React',
  description: '基于 React 19、Base UI 与 Tailwind CSS v4 的 MD3 组件库',
  icon: '/logo.svg',
  logo: '/logo.svg',
  logoText: 'Varlet React',
  llms: true,
  i18nSource: {
    outlineTitle: { zh: '本页目录', en: 'On this page' },
    prevPageText: { zh: '上一页', en: 'Previous page' },
    nextPageText: { zh: '下一页', en: 'Next page' },
    searchPlaceholderText: { zh: '搜索文档...', en: 'Search docs...' },
  },
  locales: [
    {
      lang: 'zh',
      label: '简体中文',
      title: 'Varlet React',
      description: '基于 React 19、Base UI 与 Tailwind CSS v4 的 MD3 组件库',
    },
    {
      lang: 'en',
      label: 'English',
      title: 'Varlet React',
      description:
        'A React 19 Material Design 3 component library built with Base UI and Tailwind CSS v4',
    },
  ],
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/a145789/varlet-react',
      },
    ],
    locales: [
      {
        lang: 'zh',
        label: '简体中文',
        nav: [
          {
            text: '指南',
            link: '/guide/quick-start',
            activeMatch: '^/guide/',
          },
          {
            text: '组件',
            link: '/components/button',
            activeMatch: '^/components/',
          },
        ],
        sidebar: {
          '/': [
            {
              text: '指南',
              items: [
                { text: '快速开始', link: '/guide/quick-start' },
                { text: '主题定制', link: '/guide/theme' },
                { text: 'AI Agent 指南', link: '/guide/ai-guide' },
              ],
            },
            {
              text: '基础组件',
              items: [
                { text: 'StyleProvider 样式定制', link: '/components/style-provider' },
                { text: 'Button 按钮', link: '/components/button' },
                { text: 'ButtonGroup 按钮组', link: '/components/button-group' },
                { text: 'Fab 悬浮动作按钮', link: '/components/fab' },
                { text: 'Breadcrumbs 面包屑', link: '/components/breadcrumbs' },
                { text: 'Link 链接', link: '/components/link' },
                { text: 'Cell 单元格', link: '/components/cell' },
                { text: 'Icon 图标', link: '/components/icon' },
                { text: 'Image 图片', link: '/components/image' },
                { text: 'Avatar 头像', link: '/components/avatar' },
                { text: 'Loading 加载', link: '/components/loading' },
                { text: 'Chip 纸片', link: '/components/chip' },
                { text: 'Badge 徽标', link: '/components/badge' },
                { text: 'Ellipsis 文本省略', link: '/components/ellipsis' },
                { text: 'ShimmerText 流光文字', link: '/components/shimmer-text' },
                { text: 'Paper 纸张', link: '/components/paper' },
              ],
            },
            {
              text: '展示与布局',
              items: [
                { text: 'Space 间隔', link: '/components/space' },
                { text: 'Layout 栅格布局', link: '/components/layout' },
                { text: 'Sticky 粘性布局', link: '/components/sticky' },
                { text: 'Divider 分割线', link: '/components/divider' },
                { text: 'Card 卡片', link: '/components/card' },
                { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
                { text: 'Collapse 折叠面板', link: '/components/collapse' },
                { text: 'CollapseTransition 折叠动效', link: '/components/collapse-transition' },
                { text: 'Progress 进度条', link: '/components/progress' },
                { text: 'List 无限滚动列表', link: '/components/list' },
                { text: 'Swipe 轮播', link: '/components/swipe' },
                { text: 'Steps 步骤条', link: '/components/steps' },
                { text: 'ImagePreview 图片预览', link: '/components/image-preview' },
                { text: 'Result 结果', link: '/components/result' },
                { text: 'Table 表格', link: '/components/table' },
                { text: 'DataTable 数据表格', link: '/components/data-table' },
                { text: 'Pagination 分页', link: '/components/pagination' },
                { text: 'Watermark 水印', link: '/components/watermark' },
                { text: 'Code 代码块', link: '/components/code' },
              ],
            },
            {
              text: '导航组件',
              items: [
                { text: 'Tabs 选项卡', link: '/components/tabs' },
                { text: 'IndexBar 索引栏', link: '/components/index-bar' },
                { text: 'AppBar 导航栏', link: '/components/app-bar' },
                { text: 'BottomNavigation 底部导航栏', link: '/components/bottom-navigation' },
                { text: 'RailNavigation 单轨导航', link: '/components/rail-navigation' },
                { text: 'TreeMenu 树形菜单', link: '/components/tree-menu' },
              ],
            },
            {
              text: '交互 Hooks',
              items: [
                { text: 'useRipple 水波纹', link: '/components/ripple' },
                { text: 'useInView 懒加载', link: '/components/lazy' },
                { text: 'useHover 悬停', link: '/components/hover' },
              ],
            },
            {
              text: '反馈与选择器',
              items: [
                { text: 'Alert 警告提示', link: '/components/alert' },
                { text: 'Drag 拖拽', link: '/components/drag' },
                { text: 'Snackbar 消息条', link: '/components/snackbar' },
                { text: 'ActionSheet 动作面板', link: '/components/action-sheet' },
                { text: 'FloatingPanel 浮动面板', link: '/components/floating-panel' },
                { text: 'Dialog 对话框', link: '/components/dialog' },
                { text: 'PullRefresh 下拉刷新', link: '/components/pull-refresh' },
                { text: 'Overlay 遮罩层', link: '/components/overlay' },
                { text: 'Popup 弹出层', link: '/components/popup' },
                { text: 'Menu 菜单', link: '/components/menu' },
                { text: 'MenuSelect 菜单选择器', link: '/components/menu-select' },
                { text: 'Tooltip 文字提示', link: '/components/tooltip' },
                { text: 'BackTop 回到顶部', link: '/components/back-top' },
                { text: 'LoadingBar 加载条', link: '/components/loading-bar' },
                { text: 'CountTo 数字动画', link: '/components/count-to' },
                { text: 'Countdown 倒计时', link: '/components/countdown' },
                { text: 'Picker 多列选择器', link: '/components/picker' },
                { text: 'DatePicker 日期选择器', link: '/components/date-picker' },
                { text: 'TimePicker 时间选择器', link: '/components/time-picker' },
                { text: 'Signature 签名', link: '/components/signature' },
              ],
            },
            {
              text: '表单组件',
              items: [
                { text: 'Form 表单', link: '/components/form' },
                { text: 'Input 输入框', link: '/components/input' },
                { text: 'DateInput 日期输入框', link: '/components/date-input' },
                { text: 'OtpInput 验证码输入框', link: '/components/otp-input' },
                { text: 'AutoComplete 自动补全', link: '/components/auto-complete' },
                { text: 'Select 选择框', link: '/components/select' },
                { text: 'SegmentedButtons 分段按钮', link: '/components/segmented-buttons' },
                { text: 'Radio 单选框', link: '/components/radio' },
                { text: 'Checkbox 复选框', link: '/components/checkbox' },
                { text: 'Counter 计数器', link: '/components/counter' },
                { text: 'Switch 开关', link: '/components/switch' },
                { text: 'Slider 滑块', link: '/components/slider' },
                { text: 'Rate 评分', link: '/components/rate' },
                { text: 'Uploader 文件上传', link: '/components/uploader' },
              ],
            },
          ],
        },
      },
      {
        lang: 'en',
        label: 'English',
        nav: [
          {
            text: 'Guide',
            link: '/en/guide/quick-start',
            activeMatch: '^/en/guide/',
          },
          {
            text: 'Components',
            link: '/en/components/button',
            activeMatch: '^/en/components/',
          },
        ],
        sidebar: {
          '/en/': [
            {
              text: 'Guide',
              items: [
                { text: 'Quick Start', link: '/en/guide/quick-start' },
                { text: 'Theme', link: '/en/guide/theme' },
                { text: 'AI Agent Guide', link: '/en/guide/ai-guide' },
              ],
            },
            {
              text: 'Basic Components',
              items: [
                { text: 'StyleProvider', link: '/en/components/style-provider' },
                { text: 'Button', link: '/en/components/button' },
                { text: 'ButtonGroup', link: '/en/components/button-group' },
                { text: 'Fab', link: '/en/components/fab' },
                { text: 'Breadcrumbs', link: '/en/components/breadcrumbs' },
                { text: 'Link', link: '/en/components/link' },
                { text: 'Cell', link: '/en/components/cell' },
                { text: 'Icon', link: '/en/components/icon' },
                { text: 'Image', link: '/en/components/image' },
                { text: 'Avatar', link: '/en/components/avatar' },
                { text: 'Loading', link: '/en/components/loading' },
                { text: 'Chip', link: '/en/components/chip' },
                { text: 'Badge', link: '/en/components/badge' },
                { text: 'Ellipsis', link: '/en/components/ellipsis' },
                { text: 'ShimmerText', link: '/en/components/shimmer-text' },
                { text: 'Paper', link: '/en/components/paper' },
              ],
            },
            {
              text: 'Display & Layout',
              items: [
                { text: 'Space', link: '/en/components/space' },
                { text: 'Layout', link: '/en/components/layout' },
                { text: 'Sticky', link: '/en/components/sticky' },
                { text: 'Divider', link: '/en/components/divider' },
                { text: 'Card', link: '/en/components/card' },
                { text: 'Skeleton', link: '/en/components/skeleton' },
                { text: 'Collapse', link: '/en/components/collapse' },
                { text: 'CollapseTransition', link: '/en/components/collapse-transition' },
                { text: 'Progress', link: '/en/components/progress' },
                { text: 'List', link: '/en/components/list' },
                { text: 'Swipe', link: '/en/components/swipe' },
                { text: 'Steps', link: '/en/components/steps' },
                { text: 'ImagePreview', link: '/en/components/image-preview' },
                { text: 'Result', link: '/en/components/result' },
                { text: 'Table', link: '/en/components/table' },
                { text: 'DataTable', link: '/en/components/data-table' },
                { text: 'Pagination', link: '/en/components/pagination' },
                { text: 'Watermark', link: '/en/components/watermark' },
                { text: 'Code', link: '/en/components/code' },
              ],
            },
            {
              text: 'Navigation Components',
              items: [
                { text: 'Tabs', link: '/en/components/tabs' },
                { text: 'IndexBar', link: '/en/components/index-bar' },
                { text: 'AppBar', link: '/en/components/app-bar' },
                { text: 'BottomNavigation', link: '/en/components/bottom-navigation' },
                { text: 'RailNavigation', link: '/en/components/rail-navigation' },
                { text: 'TreeMenu', link: '/en/components/tree-menu' },
              ],
            },
            {
              text: 'Hooks',
              items: [
                { text: 'useRipple', link: '/en/components/ripple' },
                { text: 'useInView (Lazy)', link: '/en/components/lazy' },
                { text: 'useHover', link: '/en/components/hover' },
              ],
            },
            {
              text: 'Feedback & Pickers',
              items: [
                { text: 'Alert', link: '/en/components/alert' },
                { text: 'Drag', link: '/en/components/drag' },
                { text: 'Snackbar', link: '/en/components/snackbar' },
                { text: 'ActionSheet', link: '/en/components/action-sheet' },
                { text: 'FloatingPanel', link: '/en/components/floating-panel' },
                { text: 'Dialog', link: '/en/components/dialog' },
                { text: 'PullRefresh', link: '/en/components/pull-refresh' },
                { text: 'Overlay', link: '/en/components/overlay' },
                { text: 'Popup', link: '/en/components/popup' },
                { text: 'Menu', link: '/en/components/menu' },
                { text: 'MenuSelect', link: '/en/components/menu-select' },
                { text: 'Tooltip', link: '/en/components/tooltip' },
                { text: 'BackTop', link: '/en/components/back-top' },
                { text: 'LoadingBar', link: '/en/components/loading-bar' },
                { text: 'CountTo', link: '/en/components/count-to' },
                { text: 'Countdown', link: '/en/components/countdown' },
                { text: 'Picker', link: '/en/components/picker' },
                { text: 'DatePicker', link: '/en/components/date-picker' },
                { text: 'TimePicker', link: '/en/components/time-picker' },
                { text: 'Signature', link: '/en/components/signature' },
              ],
            },
            {
              text: 'Form Components',
              items: [
                { text: 'Form', link: '/en/components/form' },
                { text: 'Input', link: '/en/components/input' },
                { text: 'DateInput', link: '/en/components/date-input' },
                { text: 'OtpInput', link: '/en/components/otp-input' },
                { text: 'AutoComplete', link: '/en/components/auto-complete' },
                { text: 'Select', link: '/en/components/select' },
                { text: 'SegmentedButtons', link: '/en/components/segmented-buttons' },
                { text: 'Radio', link: '/en/components/radio' },
                { text: 'Checkbox', link: '/en/components/checkbox' },
                { text: 'Counter', link: '/en/components/counter' },
                { text: 'Switch', link: '/en/components/switch' },
                { text: 'Slider', link: '/en/components/slider' },
                { text: 'Rate', link: '/en/components/rate' },
                { text: 'Uploader', link: '/en/components/uploader' },
              ],
            },
          ],
        },
      },
    ],
  },
  plugins: [
    pluginPreview({
      defaultRenderMode: 'preview',
      defaultPreviewMode: 'iframe-fixed',
      iframeOptions: {
        devPort: 7890,
        builderConfig: {
          resolve: {
            alias: {
              '../_shared/use-demo-locale': demoLocalePath,
            },
          },
        },
        customEntry: ({ demoPath }) => `
import { createRoot } from 'react-dom/client';
import { PreviewWrapper } from ${JSON.stringify(previewWrapperPath)};
import Demo from ${JSON.stringify(demoPath)};

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <PreviewWrapper>
      <Demo />
    </PreviewWrapper>
  );
}
`,
      },
    }),
  ],
})
