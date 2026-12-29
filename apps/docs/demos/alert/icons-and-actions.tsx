import type { ReactNode } from 'react'
import { Alert, Button, Icon, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '自定义图标与操作',
  alertTitle: '傲慢与偏见',
  alertText:
    '我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。',
  noIconTitle: '隐藏图标',
  noIconText: '通过设置 icon={false} 可隐藏左侧默认图标。',
  actionTitle: '带操作按钮',
  actionText: '右侧 action 插槽可用于放置快捷操作按钮。',
  view: '查看',
  clicked: '点击了操作按钮',
}

const en = {
  sectionTitle: 'Custom Icon & Actions',
  alertTitle: 'Pride And Prejudice',
  alertText:
    "I can't say exactly when, where, what expression I saw on your face, or what words I heard, that made me fall in love with you.",
  noIconTitle: 'Hidden Icon',
  noIconText: 'Pass icon={false} to hide the leading icon.',
  actionTitle: 'With Action Slot',
  actionText: 'Use the action slot for quick contextual controls.',
  view: 'View',
  clicked: 'Action clicked',
}

export default function AlertIconsAndActionsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={12}>
        <Alert
          color="primary"
          icon={<Icon name="heart" size={20} />}
          title={t.alertTitle}
          message={t.alertText}
        />
        <Alert color="info" icon={false} title={t.noIconTitle} message={t.noIconText} />
        <Alert
          color="warning"
          variant="outlined"
          title={t.actionTitle}
          message={t.actionText}
          action={
            <Button
              size="mini"
              variant="text"
              color="warning"
              onClick={() => snackbar.info(t.clicked)}
            >
              {t.view}
            </Button>
          }
        />
      </Space>
    </section>
  )
}
