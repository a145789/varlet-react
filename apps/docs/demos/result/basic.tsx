import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Result } from 'varlet-react'
import type { ResultType } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const RESULT_TYPES: ResultType[] = ['success', 'info', 'warning', 'error', 'question', 'empty']

const zh = {
  sectionTitle: '全部状态类型',
  titleMap: {
    success: '操作成功',
    info: '提示信息',
    warning: '注意警告',
    error: '提交失败',
    question: '需要确认',
    empty: '暂无数据',
  },
  descMap: {
    success: '您的设置已经成功保存并生效。',
    info: '请留意接下来的系统更新通知。',
    warning: '部分配置尚未完成，请检查后再提交。',
    error: '网络连接超时，请稍后重试。',
    question: '您确定要继续执行此操作吗？',
    empty: '当前列表为空，可以点击下方按钮新增。',
  },
  action: '知道了',
}

const en = {
  sectionTitle: 'All Status Types',
  titleMap: {
    success: 'Success',
    info: 'Information',
    warning: 'Warning',
    error: 'Error',
    question: 'Confirm',
    empty: 'Empty',
  },
  descMap: {
    success: 'Your changes have been saved successfully.',
    info: 'Please review the latest release details.',
    warning: 'Some required fields still need attention.',
    error: 'Request timed out. Please try again later.',
    question: 'Are you sure you want to continue?',
    empty: 'There are no items to display right now.',
  },
  action: 'Got it',
}

export default function ResultBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [type, setType] = useState<ResultType>('success')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <div className="mb-3 flex flex-wrap gap-2">
        {RESULT_TYPES.map((item) => (
          <Button
            key={item}
            size="small"
            variant={type === item ? 'filled' : 'tonal'}
            color={
              item === 'error'
                ? 'danger'
                : item === 'empty'
                  ? 'default'
                  : item === 'question'
                    ? 'primary'
                    : item
            }
            onClick={() => setType(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="rounded-xl bg-surface-container-low">
        <Result
          type={type}
          title={t.titleMap[type]}
          description={t.descMap[type]}
          footer={
            <Button variant="filled" color="primary" size="small">
              {t.action}
            </Button>
          }
        />
      </div>
    </section>
  )
}
