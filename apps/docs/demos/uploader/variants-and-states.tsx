import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Uploader } from 'varlet-react'
import type { UploaderFile } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SAMPLE_IMG =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="%236750A4"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="18">MD3</text></svg>'

export default function UploaderVariantsAndStatesDemo(): ReactNode {
  const [dataUrlFiles, setDataUrlFiles] = useState<UploaderFile[]>([])
  const [rawFiles, setRawFiles] = useState<UploaderFile[]>([])
  const [customFiles, setCustomFiles] = useState<UploaderFile[]>([])
  const t = useDemoLocale(
    {
      variants: '外观变体（variant）',
      standard: '标准（standard）',
      outlined: '描边（outlined）',
      filled: '填充（filled）',
      resolveType: '解析类型（resolveType）',
      dataUrlTip: 'data-url 异步读取为 Base64',
      fileTip: 'file 仅保留原生 File 对象',
      uploadState: '上传状态（state）',
      disabledReadonly: '禁用与只读',
      customTrigger: '自定义触发按钮',
      uploadBtn: '选择文件',
    },
    {
      variants: 'Variants',
      standard: 'Standard',
      outlined: 'Outlined',
      filled: 'Filled',
      resolveType: 'Resolve Type',
      dataUrlTip: 'data-url (Base64)',
      fileTip: 'file (raw File only)',
      uploadState: 'Upload States',
      disabledReadonly: 'Disabled & ReadOnly',
      customTrigger: 'Custom Trigger',
      uploadBtn: 'Choose File',
    },
  )

  return (
    <section className="demo-section space-y-5">
      <div>
        <h3 className="demo-title">{t.variants}</h3>
        <div className="flex flex-wrap gap-4">
          <div>
            <Uploader variant="standard" maxLength={1} uploadText={t.standard} />
          </div>
          <div>
            <Uploader variant="outlined" maxLength={1} uploadText={t.outlined} />
          </div>
          <div>
            <Uploader variant="filled" maxLength={1} uploadText={t.filled} />
          </div>
        </div>
      </div>

      <div>
        <h3 className="demo-title">{t.resolveType}</h3>
        <div className="space-y-3">
          <div>
            <p className="mb-1.5 text-xs text-on-surface-variant">{t.dataUrlTip}</p>
            <Uploader
              resolveType="data-url"
              variant="outlined"
              files={dataUrlFiles}
              onFilesChange={setDataUrlFiles}
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs text-on-surface-variant">{t.fileTip}</p>
            <Uploader
              resolveType="file"
              variant="filled"
              files={rawFiles}
              onFilesChange={setRawFiles}
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="demo-title">{t.uploadState}</h3>
        <Uploader
          defaultFiles={[
            {
              id: 's1',
              name: 'loading.png',
              url: SAMPLE_IMG,
              state: 'loading',
              message: 'Uploading',
            },
            { id: 's2', name: 'done.png', url: SAMPLE_IMG, state: 'success', message: 'Done' },
            { id: 's3', name: 'fail.png', url: SAMPLE_IMG, state: 'error', message: 'Error' },
          ]}
        />
      </div>

      <div>
        <h3 className="demo-title">{t.disabledReadonly}</h3>
        <div className="flex flex-wrap gap-4">
          <Uploader disabled maxLength={1} uploadText="Disabled" />
          <Uploader readOnly defaultFiles={[{ id: 'r1', name: 'readonly.svg', url: SAMPLE_IMG }]} />
        </div>
      </div>

      <div>
        <h3 className="demo-title">{t.customTrigger}</h3>
        <Uploader files={customFiles} onFilesChange={setCustomFiles} multiple>
          <Button type="button" color="primary" variant="tonal" size="small">
            {t.uploadBtn}
          </Button>
        </Uploader>
      </div>
    </section>
  )
}
