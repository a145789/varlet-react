import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Button, Icon, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const CUSTOM_ACTIVE_CLASS =
  'data-[active]:text-warning [&_[data-active]]:bg-warning-container [&_[data-active]]:text-on-warning-container'

const ZH = {
  customColor: '自定义颜色',
  fabTitle: '悬浮按钮',
  variant: '变体',
  label: '标签',
}

const EN = {
  customColor: 'Custom Color',
  fabTitle: 'Fab',
  variant: 'Variant',
  label: 'label',
}

export default function BottomNavigationStyleAndFabDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [isEven, setIsEven] = useState(true)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.customColor}</h3>
        <BottomNavigation.Root defaultValue={0}>
          <BottomNavigation.Item
            value={0}
            label={t.label}
            icon={<Icon name="home" size={22} />}
            className={CUSTOM_ACTIVE_CLASS}
          />
          <BottomNavigation.Item
            value={1}
            label={t.label}
            icon={<Icon name="magnify" size={22} />}
            className={CUSTOM_ACTIVE_CLASS}
          />
          <BottomNavigation.Item
            value={2}
            label={t.label}
            icon={<Icon name="heart" size={22} />}
            className={CUSTOM_ACTIVE_CLASS}
          />
          <BottomNavigation.Item
            value={3}
            label={t.label}
            icon={<Icon name="account-circle" size={22} />}
            className={CUSTOM_ACTIVE_CLASS}
          />
        </BottomNavigation.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.fabTitle}</h3>
        <div className="pt-4">
          <BottomNavigation.Root
            defaultValue={0}
            fab={
              <Button
                shape="fab"
                color="primary"
                aria-label="heart"
                onClick={() => setIsEven((prev) => !prev)}
              >
                <Icon name="heart" size={22} />
              </Button>
            }
          >
            <BottomNavigation.Item
              value={0}
              label={t.label}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value={1}
              label={t.label}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value={2}
              label={t.label}
              icon={<Icon name="heart" size={22} />}
            />
            <BottomNavigation.Item
              value={3}
              label={t.label}
              icon={<Icon name="bell" size={22} />}
            />
            {!isEven && (
              <BottomNavigation.Item
                value={4}
                label={t.label}
                icon={<Icon name="account-circle" size={22} />}
              />
            )}
          </BottomNavigation.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.variant}</h3>
        <Space direction="column" size="normal">
          <BottomNavigation.Root defaultValue={0} border>
            <BottomNavigation.Item
              value={0}
              label={t.label}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value={1}
              label={t.label}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value={2}
              label={t.label}
              icon={<Icon name="heart" size={22} />}
            />
            <BottomNavigation.Item
              value={3}
              label={t.label}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
          <BottomNavigation.Root defaultValue={0} elevation={3}>
            <BottomNavigation.Item
              value={0}
              label={t.label}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value={1}
              label={t.label}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value={2}
              label={t.label}
              icon={<Icon name="heart" size={22} />}
            />
            <BottomNavigation.Item
              value={3}
              label={t.label}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </Space>
      </section>
    </div>
  )
}
