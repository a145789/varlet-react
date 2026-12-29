import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Space } from 'varlet-react'

export default function AppBarBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic &amp; Title Position</h3>
      <Space direction="column" size="normal">
        <AppBar
          title="Varlet React"
          left={
            <Button variant="text" shape="round" size="small" className="text-inherit">
              <Icon name="chevron-left" size={22} />
            </Button>
          }
          right={
            <Button variant="text" shape="round" size="small" className="text-inherit">
              <Icon name="dots-vertical" size={20} />
            </Button>
          }
        />
        <AppBar
          title="Centered Title"
          titlePosition="center"
          left={
            <Button variant="text" shape="round" size="small" className="text-inherit">
              <Icon name="menu" size={20} />
            </Button>
          }
          right={
            <Button variant="text" shape="round" size="small" className="text-inherit">
              <Icon name="magnify" size={20} />
            </Button>
          }
        />
      </Space>
    </section>
  )
}
