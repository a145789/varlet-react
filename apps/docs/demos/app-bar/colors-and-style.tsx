import type { ReactNode } from 'react'
import { AppBar, Space } from 'varlet-react'

export default function AppBarColorsAndStyleDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors, Round &amp; Elevation</h3>
      <Space direction="column" size="normal">
        <AppBar title="Default Color" color="default" />
        <AppBar title="Surface Color" color="surface" elevation={false} />
        <AppBar title="Round AppBar" color="primary" round elevation={4} />
        <AppBar
          title="Custom Gradient"
          color="linear-gradient(90deg, #4f378b 0%, #6750a4 100%)"
          textColor="#ffffff"
          round
        />
      </Space>
    </section>
  )
}
