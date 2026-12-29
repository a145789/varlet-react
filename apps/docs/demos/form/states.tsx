import type { ReactNode } from 'react'
import { Field, Form, Input, Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function FormStatesDemo(): ReactNode {
  const t = useDemoLocale(
    {
      disabledTitle: '继承禁用态表单',
      org: '组织',
      region: '地区',
      na: '北美',
      eu: '欧洲',
      ap: '亚太',
      readonlyTitle: '继承只读态表单',
      apiKey: 'API 密钥',
    },
    {
      disabledTitle: 'Inherited Disabled Form',
      org: 'Organization',
      region: 'Region',
      na: 'North America',
      eu: 'Europe',
      ap: 'Asia Pacific',
      readonlyTitle: 'Inherited ReadOnly Form',
      apiKey: 'API Key',
    },
  )

  const regionOptions = [
    { label: t.na, value: 'na' },
    { label: t.eu, value: 'eu' },
    { label: t.ap, value: 'ap' },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.disabledTitle}</h3>
      <Form disabled className="flex flex-col gap-3">
        <Field name="org" label={t.org}>
          <Input variant="outlined" defaultValue="Varlet Studio" />
        </Field>
        <Field name="region" label={t.region}>
          <Select variant="outlined" defaultValue="ap" options={regionOptions} />
        </Field>
      </Form>

      <h3 className="demo-title">{t.readonlyTitle}</h3>
      <Form readOnly className="flex flex-col gap-3">
        <Field name="key" label={t.apiKey}>
          <Input variant="outlined" defaultValue="vr_live_••••••••••••" />
        </Field>
      </Form>
    </section>
  )
}
