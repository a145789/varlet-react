export default {
  form: {
    title: 'Form',
    zh: {
      summary:
        '`Form` 与 `Field` 基于 Base UI `Form`/`Field` 构建，提供 `FormHandle` 命令式校验与重置、同步/异步规则、零依赖 Standard Schema v1（`~standard.validate`，兼容 Zod 等），并通过 `FormContext` 向子控件传播 `disabled`/`readOnly`。',
      notes: [
        '`Form` 属性：`disabled`（默认 `false`）、`readOnly`（默认 `false`）、`scrollToError`（`"start"`/`"end"`）、`scrollToErrorOffsetY`（数字 px 或 CSS 单位字符串，默认 `0`）、`onSubmit`、`onReset`、`onValidationSubmit`、`className`、`children`、`ref`（`FormHandle`），其余属性透传到原生 `<form>`。',
        '`FormHandle` 通过 `ref` 暴露：`validate(): Promise<boolean>` 并行校验所有已注册 `Field`；`reset(): void` 调用每个 `Field` 的 `onReset` 并清空错误；`resetValidation(): void` 仅清空错误、不改值。',
        '`Field` 属性：`name`、`label`、`description`、`value`、`rules`（单个或数组：返回 `true` 或错误字符串的同步/异步函数，或 Standard Schema v1 对象）、`errorMessage`（优先于内部校验错误）、`extraMessage`、`disabled`（默认 `false`，与父级 `Form` 的禁用态合并）、`readOnly`（与父级 `Form` 的只读态合并）、`required`、`onReset`、`classNames`（`root`/`label`/`control`/`description`/`error`/`extraMessage`）、`ref`（根 `<div>`）。',
        'Standard Schema v1 只需实现 `~standard`：`version: 1`、`vendor` 与 `validate(value)`，返回 `{ value }` 或 `{ issues: [{ message, path? }] }`（可为 Promise），Zod / Valibot / ArkType schema 可直接传给 `rules`。',
        '提交与滚动：提供 `onValidationSubmit` 时 `Form` 自动阻止原生提交（仍调用 `onSubmit`）并在校验后回调 `onValidationSubmit(valid)`；原生 reset 会调用 `reset()` 与 `onReset`。`scrollToError="start"` 滚动到第一个无效字段，`"end"` 滚动到最后一个，`scrollToErrorOffsetY` 从目标位置中减去该偏移。',
        '`Form` 通过 `<FormContext value>` 提供 `disabled`/`readOnly`/`register`，所有读取 `useFormContext()` 的子控件（`Input`、`DateInput`、`OtpInput`、`AutoComplete`、`Select`、`SegmentedButtons`、`Radio`/`RadioGroup`、`Checkbox`/`CheckboxGroup`、`Counter`、`Switch`、`Slider`、`Rate`、`Uploader`）都会继承 `Form` 的 `disabled`/`readOnly`；`Field` 自身也会合并上下文状态。',
      ],
      examples: [
        {
          title: '命令式校验、同步/异步规则与重置',
          code: `import { useRef, useState } from 'react'
import { Button, Field, Form, Input } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'

export default function FormHandleExample() {
  const formRef = useRef<FormHandle>(null)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  return (
    <Form
      ref={formRef}
      className="flex flex-col gap-4"
      scrollToError="start"
      scrollToErrorOffsetY={16}
      onValidationSubmit={(valid) => setStatus(valid ? '校验通过' : '请修正错误')}
    >
      <Field
        name="username"
        label="用户名"
        required
        value={username}
        rules={(value) => (String(value).trim() ? true : '请输入用户名')}
        onReset={() => setUsername('')}
      >
        <Input
          variant="outlined"
          value={username}
          onValueChange={setUsername}
          clearable
        />
      </Field>
      <Field
        name="email"
        label="邮箱"
        value={email}
        rules={[
          async (value) => {
            await Promise.resolve()
            return String(value).includes('@') ? true : '邮箱格式不正确'
          },
        ]}
        onReset={() => setEmail('')}
      >
        <Input
          variant="outlined"
          type="email"
          value={email}
          onValueChange={setEmail}
        />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" color="primary">
          提交
        </Button>
        <Button type="button" variant="outlined" onClick={() => formRef.current?.reset()}>
          重置
        </Button>
        <Button
          type="button"
          variant="text"
          onClick={() => formRef.current?.resetValidation()}
        >
          清除校验
        </Button>
      </div>
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </Form>
  )
}`,
        },
        {
          title: '零依赖 Standard Schema v1（~standard.validate）',
          code: `import { useRef, useState } from 'react'
import { Button, Field, Form, Input } from '@clencat/varlet-react'
import type { FormHandle, StandardSchemaV1 } from '@clencat/varlet-react'

const emailSchema: StandardSchemaV1<string> = {
  '~standard': {
    version: 1,
    vendor: 'inline-example',
    validate(value) {
      const text = typeof value === 'string' ? value.trim() : ''
      if (!text) {
        return { issues: [{ message: '请输入邮箱' }] }
      }
      if (!text.includes('@')) {
        return { issues: [{ message: '邮箱格式不正确' }] }
      }
      return { value: text }
    },
  },
}

export default function FormStandardSchemaExample() {
  const formRef = useRef<FormHandle>(null)
  const [email, setEmail] = useState('')
  const [result, setResult] = useState('')

  return (
    <Form
      ref={formRef}
      className="flex flex-col gap-4"
      onValidationSubmit={(valid) => setResult(valid ? '通过' : '失败')}
    >
      <Field
        name="email"
        label="邮箱"
        value={email}
        rules={emailSchema}
        description="校验规则来自 Standard Schema v1 的 ~standard.validate"
        onReset={() => setEmail('')}
      >
        <Input
          variant="outlined"
          type="email"
          value={email}
          onValueChange={setEmail}
          clearable
        />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" color="primary">
          提交
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => {
            void formRef.current?.validate()
          }}
        >
          手动校验
        </Button>
      </div>
      {result ? <span className="text-sm text-on-surface-variant">{result}</span> : null}
    </Form>
  )
}`,
        },
        {
          title: 'Zod Standard Schema 校验',
          code: `import { useState } from 'react'
import { Button, Field, Form, Input } from '@clencat/varlet-react'
import { z } from 'zod'

const emailSchema = z.string().email('邮箱格式不正确')
const passwordSchema = z.string().min(8, '密码至少需要 8 个字符')

export default function FormZodExample() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')

  return (
    <Form
      className="flex flex-col gap-4"
      onValidationSubmit={(valid) => setStatus(valid ? '登录信息有效' : '请检查表单')}
    >
      <Field
        name="email"
        label="邮箱"
        value={email}
        rules={emailSchema}
        required
        onReset={() => setEmail('')}
      >
        <Input
          variant="outlined"
          type="email"
          value={email}
          onValueChange={setEmail}
        />
      </Field>
      <Field
        name="password"
        label="密码"
        value={password}
        rules={passwordSchema}
        required
        onReset={() => setPassword('')}
      >
        <Input
          variant="outlined"
          type="password"
          value={password}
          onValueChange={setPassword}
          clearable
        />
      </Field>
      <Button type="submit" color="primary">
        提交
      </Button>
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </Form>
  )
}`,
        },
        {
          title: 'Form 上下文的 disabled / readOnly 继承',
          code: `import { useRef, useState } from 'react'
import { Button, Field, Form, Input, Select, Switch } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'

const regionOptions = [
  { label: '华东', value: 'east' },
  { label: '华北', value: 'north' },
  { label: '华南', value: 'south' },
]

export default function FormContextStatesExample() {
  const formRef = useRef<FormHandle>(null)
  const [company, setCompany] = useState('')
  const [region, setRegion] = useState('')
  const [enabled, setEnabled] = useState(true)
  const [disabled, setDisabled] = useState(false)
  const [readOnly, setReadOnly] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <Form
        ref={formRef}
        disabled={disabled}
        readOnly={readOnly}
        scrollToError="end"
        scrollToErrorOffsetY={24}
        className="flex flex-col gap-4"
      >
        <Field
          name="company"
          label="公司"
          value={company}
          rules={(value) => (String(value).trim() ? true : '请输入公司名称')}
          onReset={() => setCompany('')}
        >
          <Input
            variant="outlined"
            value={company}
            onValueChange={setCompany}
            clearable
          />
        </Field>
        <Field
          name="region"
          label="地区"
          value={region}
          rules={(value) => (value ? true : '请选择地区')}
          onReset={() => setRegion('')}
        >
          <Select
            variant="outlined"
            options={regionOptions}
            value={region}
            onValueChange={(next) => {
              if (typeof next === 'string') setRegion(next)
            }}
          />
        </Field>
        <Field name="enabled" label="启用通知" value={enabled}>
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        </Field>
      </Form>
      <div className="flex gap-2">
        <Button type="button" variant="outlined" onClick={() => setDisabled((value) => !value)}>
          切换禁用
        </Button>
        <Button type="button" variant="outlined" onClick={() => setReadOnly((value) => !value)}>
          切换只读
        </Button>
        <Button
          type="button"
          color="primary"
          onClick={() => {
            void formRef.current?.validate()
          }}
        >
          校验并滚动到错误
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Form` and `Field` are built on Base UI `Form`/`Field`, providing imperative `FormHandle` validation and reset, sync/async rules, zero-dependency Standard Schema v1 (`~standard.validate`, compatible with Zod and others), and `FormContext` propagation of `disabled`/`readOnly`.',
      notes: [
        '`Form` props: `disabled` (default `false`), `readOnly` (default `false`), `scrollToError` (`"start"` / `"end"`), `scrollToErrorOffsetY` (number in px or CSS unit string, default `0`), `onSubmit`, `onReset`, `onValidationSubmit`, `className`, `children`, `ref` (`FormHandle`), with remaining attributes forwarded to the native `<form>`.',
        '`FormHandle` is exposed through `ref`: `validate(): Promise<boolean>` validates every registered `Field` in parallel; `reset(): void` calls each `Field` `onReset` and clears errors; `resetValidation(): void` clears errors without changing values.',
        '`Field` props: `name`, `label`, `description`, `value`, `rules` (one rule or an array: sync/async functions returning `true` or an error string, or a Standard Schema v1 object), `errorMessage` (takes precedence over internal validation errors), `extraMessage`, `disabled` (default `false`, merged with the parent `Form` disabled state), `readOnly` (merged with the parent `Form` readOnly state), `required`, `onReset`, `classNames` (`root` / `label` / `control` / `description` / `error` / `extraMessage`), `ref` (root `<div>`).',
        'Standard Schema v1 only requires `~standard` with `version: 1`, `vendor`, and `validate(value)` returning `{ value }` or `{ issues: [{ message, path? }] }` (may be async). Zod / Valibot / ArkType schemas can be passed directly to `rules`.',
        'Submit and scroll behavior: when `onValidationSubmit` is provided, `Form` automatically prevents native submission (still calling `onSubmit`) and calls `onValidationSubmit(valid)` after validating. Native reset invokes `reset()` and `onReset`. `scrollToError="start"` scrolls to the first invalid field and `"end"` to the last; `scrollToErrorOffsetY` is subtracted from the target scroll position.',
        '`Form` provides `disabled` / `readOnly` / `register` through `<FormContext value>`, so every control that reads `useFormContext()` (`Input`, `DateInput`, `OtpInput`, `AutoComplete`, `Select`, `SegmentedButtons`, `Radio`/`RadioGroup`, `Checkbox`/`CheckboxGroup`, `Counter`, `Switch`, `Slider`, `Rate`, `Uploader`) inherits `Form` `disabled`/`readOnly`; `Field` itself also merges the context state.',
      ],
      examples: [
        {
          title: 'Imperative Validation, Sync/Async Rules, and Reset',
          code: `import { useRef, useState } from 'react'
import { Button, Field, Form, Input } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'

export default function FormHandleExample() {
  const formRef = useRef<FormHandle>(null)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  return (
    <Form
      ref={formRef}
      className="flex flex-col gap-4"
      scrollToError="start"
      scrollToErrorOffsetY={16}
      onValidationSubmit={(valid) => setStatus(valid ? 'Validation passed' : 'Please fix the errors')}
    >
      <Field
        name="username"
        label="Username"
        required
        value={username}
        rules={(value) => (String(value).trim() ? true : 'Username is required')}
        onReset={() => setUsername('')}
      >
        <Input
          variant="outlined"
          value={username}
          onValueChange={setUsername}
          clearable
        />
      </Field>
      <Field
        name="email"
        label="Email"
        value={email}
        rules={[
          async (value) => {
            await Promise.resolve()
            return String(value).includes('@') ? true : 'Invalid email format'
          },
        ]}
        onReset={() => setEmail('')}
      >
        <Input
          variant="outlined"
          type="email"
          value={email}
          onValueChange={setEmail}
        />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" color="primary">
          Submit
        </Button>
        <Button type="button" variant="outlined" onClick={() => formRef.current?.reset()}>
          Reset
        </Button>
        <Button
          type="button"
          variant="text"
          onClick={() => formRef.current?.resetValidation()}
        >
          Clear Validation
        </Button>
      </div>
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </Form>
  )
}`,
        },
        {
          title: 'Zero-Dependency Standard Schema v1 (~standard.validate)',
          code: `import { useRef, useState } from 'react'
import { Button, Field, Form, Input } from '@clencat/varlet-react'
import type { FormHandle, StandardSchemaV1 } from '@clencat/varlet-react'

const emailSchema: StandardSchemaV1<string> = {
  '~standard': {
    version: 1,
    vendor: 'inline-example',
    validate(value) {
      const text = typeof value === 'string' ? value.trim() : ''
      if (!text) {
        return { issues: [{ message: 'Email is required' }] }
      }
      if (!text.includes('@')) {
        return { issues: [{ message: 'Invalid email format' }] }
      }
      return { value: text }
    },
  },
}

export default function FormStandardSchemaExample() {
  const formRef = useRef<FormHandle>(null)
  const [email, setEmail] = useState('')
  const [result, setResult] = useState('')

  return (
    <Form
      ref={formRef}
      className="flex flex-col gap-4"
      onValidationSubmit={(valid) => setResult(valid ? 'Valid' : 'Invalid')}
    >
      <Field
        name="email"
        label="Email"
        value={email}
        rules={emailSchema}
        description="Validation comes from Standard Schema v1 ~standard.validate"
        onReset={() => setEmail('')}
      >
        <Input
          variant="outlined"
          type="email"
          value={email}
          onValueChange={setEmail}
          clearable
        />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" color="primary">
          Submit
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => {
            void formRef.current?.validate()
          }}
        >
          Validate
        </Button>
      </div>
      {result ? <span className="text-sm text-on-surface-variant">{result}</span> : null}
    </Form>
  )
}`,
        },
        {
          title: 'Zod Standard Schema Validation',
          code: `import { useState } from 'react'
import { Button, Field, Form, Input } from '@clencat/varlet-react'
import { z } from 'zod'

const emailSchema = z.string().email('Please enter a valid email')
const passwordSchema = z.string().min(8, 'Password must be at least 8 characters')

export default function FormZodExample() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')

  return (
    <Form
      className="flex flex-col gap-4"
      onValidationSubmit={(valid) => setStatus(valid ? 'Credentials are valid' : 'Please check the form')}
    >
      <Field
        name="email"
        label="Email"
        value={email}
        rules={emailSchema}
        required
        onReset={() => setEmail('')}
      >
        <Input
          variant="outlined"
          type="email"
          value={email}
          onValueChange={setEmail}
        />
      </Field>
      <Field
        name="password"
        label="Password"
        value={password}
        rules={passwordSchema}
        required
        onReset={() => setPassword('')}
      >
        <Input
          variant="outlined"
          type="password"
          value={password}
          onValueChange={setPassword}
          clearable
        />
      </Field>
      <Button type="submit" color="primary">
        Submit
      </Button>
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </Form>
  )
}`,
        },
        {
          title: 'Form Context Inheritance for disabled / readOnly',
          code: `import { useRef, useState } from 'react'
import { Button, Field, Form, Input, Select, Switch } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'

const regionOptions = [
  { label: 'East', value: 'east' },
  { label: 'North', value: 'north' },
  { label: 'South', value: 'south' },
]

export default function FormContextStatesExample() {
  const formRef = useRef<FormHandle>(null)
  const [company, setCompany] = useState('')
  const [region, setRegion] = useState('')
  const [enabled, setEnabled] = useState(true)
  const [disabled, setDisabled] = useState(false)
  const [readOnly, setReadOnly] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <Form
        ref={formRef}
        disabled={disabled}
        readOnly={readOnly}
        scrollToError="end"
        scrollToErrorOffsetY={24}
        className="flex flex-col gap-4"
      >
        <Field
          name="company"
          label="Company"
          value={company}
          rules={(value) => (String(value).trim() ? true : 'Company name is required')}
          onReset={() => setCompany('')}
        >
          <Input
            variant="outlined"
            value={company}
            onValueChange={setCompany}
            clearable
          />
        </Field>
        <Field
          name="region"
          label="Region"
          value={region}
          rules={(value) => (value ? true : 'Please select a region')}
          onReset={() => setRegion('')}
        >
          <Select
            variant="outlined"
            options={regionOptions}
            value={region}
            onValueChange={(next) => {
              if (typeof next === 'string') setRegion(next)
            }}
          />
        </Field>
        <Field name="enabled" label="Enable notifications" value={enabled}>
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        </Field>
      </Form>
      <div className="flex gap-2">
        <Button type="button" variant="outlined" onClick={() => setDisabled((value) => !value)}>
          Toggle Disabled
        </Button>
        <Button type="button" variant="outlined" onClick={() => setReadOnly((value) => !value)}>
          Toggle ReadOnly
        </Button>
        <Button
          type="button"
          color="primary"
          onClick={() => {
            void formRef.current?.validate()
          }}
        >
          Validate and Scroll to Error
        </Button>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  input: {
    title: 'Input',
    zh: {
      summary:
        '`Input` 是基于 `@base-ui/react/input` 的 Material Design 3 单行/多行文本输入框，支持 `standard` / `outlined` / `filled` 变体、浮动标签、清除按钮、字数统计与前后缀插槽。',
      notes: [
        '`variant` 可选 `"standard"` / `"outlined"` / `"filled"`，默认 `"standard"`；`size` 可选 `"small"` / `"normal"`，默认 `"normal"`；`type` 默认 `"text"`（`textarea` 为 `true` 时忽略）。',
        '`value` / `defaultValue`（默认 `""`）/ `onValueChange(value: string)` 为受控与非受控字符串 API；同时透传原生 `onChange`、`onFocus`、`onBlur`、`onKeyDown` 等属性，`ref` 指向底层 `<input>` 或 `<textarea>`。',
        '`textarea` 默认 `false`（开启后 `rows` 默认 `3`、`resize` 默认 `false`）；`autoFocus` 默认 `false`；`clearable` 默认 `false`（在非禁用/非只读且有值时显示清除按钮，点击清空并触发 `onClear`）；`showCount` 默认 `false`（有 `maxLength` 时显示 `当前值/maxLength`）。',
        '`label` 为浮动标签，`placeholder` 在有 `label` 时会等标签浮动后渐显；`hint` 在无 `errorMessage` 时显示，`errorMessage` 以 danger 样式显示；`prefix` / `suffix` 为 `ReactNode` 插槽。`classNames` 支持 `root` / `wrapper` / `label` / `input` / `clearButton` / `message`。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`（组件自身传 `true` 同样生效）；`required` 在标签上显示必填星号并把原生必填属性传给控件，`name`、`id` 透传用于表单提交与关联。',
      ],
      examples: [
        {
          title: '变体、尺寸与前后缀',
          code: `import { Input } from '@clencat/varlet-react'

export default function InputVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <Input variant="standard" label="Standard" placeholder="请输入文本" hint="标准下划线样式" />
      <Input
        variant="outlined"
        label="Outlined"
        placeholder="请输入邮箱"
        prefix={<span className="text-sm">@</span>}
        suffix={<span className="text-sm">.com</span>}
      />
      <Input variant="filled" size="small" label="Filled Small" defaultValue="已填写内容" />
      <Input variant="outlined" type="number" label="Number" placeholder="0" />
    </div>
  )
}`,
        },
        {
          title: '受控输入、清除与字数统计',
          code: `import { useState } from 'react'
import { Input } from '@clencat/varlet-react'

export default function InputControlledExample() {
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [cleared, setCleared] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <Input
        variant="outlined"
        label="昵称"
        value={name}
        onValueChange={setName}
        maxLength={12}
        showCount
        clearable
        onClear={() => setCleared((count) => count + 1)}
        hint="最多 12 个字符"
        errorMessage={name.length > 0 && name.length < 2 ? '昵称至少 2 个字符' : undefined}
      />
      <span className="text-sm text-on-surface-variant">已清除 {cleared} 次</span>
      <Input
        variant="outlined"
        label="个人简介"
        textarea
        rows={4}
        resize
        value={bio}
        onValueChange={setBio}
        placeholder="介绍一下自己"
      />
    </div>
  )
}`,
        },
        {
          title: '禁用、只读与错误状态',
          code: `import { Input } from '@clencat/varlet-react'

export default function InputStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Input variant="outlined" label="禁用" defaultValue="不可编辑" disabled />
      <Input variant="outlined" label="只读" defaultValue="只读内容" readOnly />
      <Input
        variant="outlined"
        label="错误"
        defaultValue="abc"
        errorMessage="内容格式不正确"
        required
      />
      <Input variant="filled" label="无错误提示" defaultValue="ok" hint="显示 hint 文本" clearable />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Input` is a Material Design 3 single-line or multiline text field built on `@base-ui/react/input`, featuring `standard` / `outlined` / `filled` variants, floating labels, a clear button, character counting, and prefix/suffix slots.',
      notes: [
        '`variant` accepts `"standard"` / `"outlined"` / `"filled"` and defaults to `"standard"`. `size` accepts `"small"` / `"normal"` (default `"normal"`). `type` defaults to `"text"` and is ignored when `textarea` is `true`.',
        '`value` / `defaultValue` (default `""`) / `onValueChange(value: string)` form the controlled and uncontrolled string API. Native `onChange`, `onFocus`, `onBlur`, `onKeyDown`, and other attributes are forwarded, and `ref` points to the underlying `<input>` or `<textarea>`.',
        '`textarea` defaults to `false` (with `rows` defaulting to `3` and `resize` to `false`). `autoFocus` defaults to `false`. `clearable` defaults to `false` (shows a clear button when non-empty and interactive, clearing the value and firing `onClear`). `showCount` defaults to `false` (renders `length/maxLength` when `maxLength` is set).',
        '`label` renders a floating label, and `placeholder` fades in after the label floats when both are set. `hint` is shown when there is no `errorMessage`; `errorMessage` renders with danger styling. `prefix` / `suffix` accept `ReactNode`. `classNames` supports `root` / `wrapper` / `label` / `input` / `clearButton` / `message`.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()` (component-level `true` also applies). `required` shows a required asterisk on the label and sets native required on the control; `name` and `id` are forwarded for form submission and labeling.',
      ],
      examples: [
        {
          title: 'Variants, Sizes, and Prefix/Suffix',
          code: `import { Input } from '@clencat/varlet-react'

export default function InputVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <Input variant="standard" label="Standard" placeholder="Type something" hint="Standard underline style" />
      <Input
        variant="outlined"
        label="Outlined"
        placeholder="Enter email"
        prefix={<span className="text-sm">@</span>}
        suffix={<span className="text-sm">.com</span>}
      />
      <Input variant="filled" size="small" label="Filled Small" defaultValue="Filled value" />
      <Input variant="outlined" type="number" label="Number" placeholder="0" />
    </div>
  )
}`,
        },
        {
          title: 'Controlled Input, Clear, and Character Count',
          code: `import { useState } from 'react'
import { Input } from '@clencat/varlet-react'

export default function InputControlledExample() {
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [cleared, setCleared] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <Input
        variant="outlined"
        label="Nickname"
        value={name}
        onValueChange={setName}
        maxLength={12}
        showCount
        clearable
        onClear={() => setCleared((count) => count + 1)}
        hint="Up to 12 characters"
        errorMessage={name.length > 0 && name.length < 2 ? 'Nickname needs at least 2 characters' : undefined}
      />
      <span className="text-sm text-on-surface-variant">Cleared {cleared} times</span>
      <Input
        variant="outlined"
        label="Bio"
        textarea
        rows={4}
        resize
        value={bio}
        onValueChange={setBio}
        placeholder="Tell us about yourself"
      />
    </div>
  )
}`,
        },
        {
          title: 'Disabled, ReadOnly, and Error States',
          code: `import { Input } from '@clencat/varlet-react'

export default function InputStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Input variant="outlined" label="Disabled" defaultValue="Cannot edit" disabled />
      <Input variant="outlined" label="ReadOnly" defaultValue="Read only content" readOnly />
      <Input
        variant="outlined"
        label="Error"
        defaultValue="abc"
        errorMessage="Invalid format"
        required
      />
      <Input variant="filled" label="With Hint" defaultValue="ok" hint="Helper text appears here" clearable />
    </div>
  )
}`,
        },
      ],
    },
  },
  'date-input': {
    title: 'DateInput',
    zh: {
      summary:
        '`DateInput` 是基于 `FieldDecorator` + `<DatePicker>` 与 Base UI Popover 的 Material Design 3 日期输入框，支持 `data` / `month` / `year` / `datetime` 模式、日期范围、多选、时间限制与自定义显示格式。',
      notes: [
        '`type` 可选 `"year"` / `"month"` / `"date"` / `"datetime"`，默认 `"date"`；`variant` 可选 `"standard"` / `"outlined"` / `"filled"`（默认 `"standard"`），`size` 可选 `"small"` / `"normal"`（默认 `"normal"`）。',
        '单值模式的 `value` / `defaultValue` / `onValueChange` 值形状：默认字符串格式下，`year` 为 `"YYYY"`（如 `"2026"`），`month` 为 `"YYYY-MM"`（如 `"2026-05"`），`date` 为 `"YYYY-MM-DD"`（如 `"2026-05-20"`），`datetime` 为 `"YYYY-MM-DD HH:mm:ss"`（`useSeconds={false}`（默认 `true`）时为 `"YYYY-MM-DD HH:mm"`）；空值为 `""`。',
        '`range` 模式使用 `[start, end]` 数组（类型为 `DateInputValue[]`，DatePicker 选择端点时按升序排列，显示时也按时间升序排序，空值为 `[]`）；`multiple` 模式使用 `DateInputValue[]`（空值为 `[]`，显示时用 `separator`（默认 `", "`）连接）；`multiple` 在 `type="datetime"` 时被忽略（源码 `isMultiple = multiple && !isDatetime`）；`range` 的显示分隔符为 `rangeSeparator`（默认 `" ~ "`）。',
        '`valueFormat` 控制输出类型：省略时输出上述格式化字符串（按 `type` 决定，不受自定义 `format` 影响）；`"timestamp"` 输出 Unix 毫秒数字（单值 `number`，数组模式 `number[]`）；`"date"` 输出 `Date` 实例（单值 `Date`，数组模式 `Date[]`）。输入值 `DateInputValue` 可为字符串、时间戳数字或 `Date`。',
        '`format` 仅影响触发按钮中的显示文本，支持 `YYYY`、`YY`、`MM`、`M`、`DD`、`D`、`HH`、`H`、`mm`、`m`、`ss`、`s` 与 `[literal]` 转义；`min` / `max` 为 ISO 字符串；`allowedDates(date)` 控制某 ISO 日期是否可选；`allowedTimes(date, position?)` 仅在 `datetime` 模式生效，`date` 参数为 `YYYY-MM-DD`，`range` 模式会传入 `"start"` / `"end"`，返回 `{ hours?, minutes?, seconds? }` 谓词配置。',
        '`firstDayOfWeek` 默认 `0`（周日）；`closeOnSelect` 在单个非 datetime 与 range 选完时默认为 `true`，在 `multiple` 与 `datetime` 模式默认为 `false`；`clearable` 默认 `false`，清空时数组模式输出 `[]`、单值模式输出 `""` 并触发 `onClear`。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`。`classNames` 支持 `root` / `wrapper` / `label` / `popup` / `message`；`ref` 指向触发 `<button>`；其余属性透传给触发按钮。',
      ],
      examples: [
        {
          title: '基础日期、月份、年份与显示格式',
          code: `import { useState } from 'react'
import { DateInput } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'

export default function DateInputModesExample() {
  const [date, setDate] = useState<DateInputValue>('2026-05-20')
  const [month, setMonth] = useState<DateInputValue>('2026-05')
  const [year, setYear] = useState<DateInputValue>('2026')
  const [formatted, setFormatted] = useState<DateInputValue>('2026-05-20')

  return (
    <div className="flex flex-col gap-4">
      <DateInput
        variant="outlined"
        label="日期"
        value={date}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDate(next)
        }}
        min="2026-01-01"
        max="2026-12-31"
        clearable
      />
      <DateInput
        variant="outlined"
        type="month"
        label="月份"
        value={month}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setMonth(next)
        }}
      />
      <DateInput
        variant="filled"
        type="year"
        label="年份"
        value={year}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setYear(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="date"
        format="YYYY年MM月DD日"
        label="自定义显示格式"
        value={formatted}
        hint="显示格式不影响 v-model 输出的 YYYY-MM-DD 字符串"
        onValueChange={(next) => {
          if (!Array.isArray(next)) setFormatted(next)
        }}
      />
    </div>
  )
}`,
        },
        {
          title: '范围、多选与 datetime 值形状',
          code: `import { useState } from 'react'
import { DateInput } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'

export default function DateInputArrayModesExample() {
  const [range, setRange] = useState<DateInputValue[]>(['2026-05-01', '2026-05-10'])
  const [multiple, setMultiple] = useState<DateInputValue[]>(['2026-05-01', '2026-05-03'])
  const [datetime, setDatetime] = useState<DateInputValue>('2026-05-20 14:30:00')
  const [datetimeNoSeconds, setDatetimeNoSeconds] = useState<DateInputValue>('2026-05-20 14:30')
  const [datetimeRange, setDatetimeRange] = useState<DateInputValue[]>([
    '2026-05-20 09:00:00',
    '2026-05-22 18:30:00',
  ])

  return (
    <div className="flex flex-col gap-4">
      <DateInput
        variant="outlined"
        range
        label="日期范围"
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange(next)
        }}
      />
      <DateInput
        variant="outlined"
        multiple
        separator="、"
        label="多个日期"
        value={multiple}
        onValueChange={(next) => {
          if (Array.isArray(next)) setMultiple(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="datetime"
        label="日期时间"
        value={datetime}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDatetime(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="datetime"
        useSeconds={false}
        label="精确到分钟"
        value={datetimeNoSeconds}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDatetimeNoSeconds(next)
        }}
      />
      <DateInput
        variant="filled"
        type="datetime"
        range
        label="日期时间范围"
        value={datetimeRange}
        onValueChange={(next) => {
          if (Array.isArray(next)) setDatetimeRange(next)
        }}
      />
    </div>
  )
}`,
        },
        {
          title: 'valueFormat、allowedDates 与 allowedTimes',
          code: `import { useState } from 'react'
import { DateInput } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'

export default function DateInputValueFormatExample() {
  const [timestamp, setTimestamp] = useState<DateInputValue>(1779235200000)
  const [dateObject, setDateObject] = useState<DateInputValue>(new Date(2026, 4, 20))
  const [restricted, setRestricted] = useState<DateInputValue>('2026-05-20 09:00:00')

  return (
    <div className="flex flex-col gap-4">
      <DateInput
        variant="outlined"
        valueFormat="timestamp"
        label="时间戳输出"
        value={timestamp}
        hint={String(timestamp)}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setTimestamp(next)
        }}
      />
      <DateInput
        variant="outlined"
        valueFormat="date"
        label="Date 对象输出"
        value={dateObject}
        hint={dateObject instanceof Date ? dateObject.toDateString() : String(dateObject)}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDateObject(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="datetime"
        label="工作时间限制"
        value={restricted}
        allowedDates={(date) => Number(date.split('-')[2]) % 2 === 1}
        allowedTimes={(date, position) => ({
          hours: (hour) => hour >= 9 && hour <= 18,
          minutes: (minute) => (position === 'end' ? minute <= 30 : minute >= 0),
        })}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setRestricted(next)
        }}
      />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`DateInput` is a Material Design 3 date field built with `FieldDecorator`, `<DatePicker>`, and a Base UI Popover. It supports `date` / `month` / `year` / `datetime` modes, range and multiple selection, time restrictions, and custom display formats.',
      notes: [
        '`type` accepts `"year"` / `"month"` / `"date"` / `"datetime"` and defaults to `"date"`. `variant` accepts `"standard"` / `"outlined"` / `"filled"` (default `"standard"`); `size` accepts `"small"` / `"normal"` (default `"normal"`).',
        'Single-value `value` / `defaultValue` / `onValueChange` shapes with the default string output: `"year"` yields `"YYYY"` (for example `"2026"`), `"month"` yields `"YYYY-MM"` (`"2026-05"`), `"date"` yields `"YYYY-MM-DD"` (`"2026-05-20"`), and `"datetime"` yields `"YYYY-MM-DD HH:mm:ss"` (`"YYYY-MM-DD HH:mm"` when `useSeconds={false}`; `useSeconds` defaults to `true`). The empty single value is `""`.',
        '`range` mode uses a `[start, end]` array of type `DateInputValue[]` (DatePicker sorts endpoints ascending when selected, and display also sorts ascending; empty value is `[]`). `multiple` mode uses `DateInputValue[]` (empty value is `[]`) joined in the trigger by `separator` (default `", "`). `multiple` is ignored when `type="datetime"` (source: `isMultiple = multiple && !isDatetime`). Range display uses `rangeSeparator` (default `" ~ "`).',
        '`valueFormat` controls output types. When omitted, the formatted strings above are emitted based on `type` (custom `format` does not change emitted values). `"timestamp"` emits Unix millisecond numbers (`number` or `number[]`), and `"date"` emits `Date` instances (`Date` or `Date[]`). Accepted input value type `DateInputValue` is `string | number | Date`.',
        '`format` only affects the display text in the trigger and supports `YYYY`, `YY`, `MM`, `M`, `DD`, `D`, `HH`, `H`, `mm`, `m`, `ss`, `s`, and `[literal]` escapes. `min` / `max` are ISO strings. `allowedDates(date)` decides whether an ISO date is selectable. `allowedTimes(date, position?)` applies only in `datetime` mode: `date` is `YYYY-MM-DD`, `range` mode passes `"start"` / `"end"`, and it returns `{ hours?, minutes?, seconds? }` predicates.',
        '`firstDayOfWeek` defaults to `0` (Sunday). `closeOnSelect` defaults to `true` for single non-datetime selection and completed range selection, and to `false` for `multiple` and `datetime`. `clearable` defaults to `false`; clearing emits `[]` in array modes or `""` in single mode and fires `onClear`.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. `classNames` supports `root` / `wrapper` / `label` / `popup` / `message`. `ref` points to the trigger `<button>`, and remaining props are forwarded to it.',
      ],
      examples: [
        {
          title: 'Date, Month, Year Modes and Custom Display Format',
          code: `import { useState } from 'react'
import { DateInput } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'

export default function DateInputModesExample() {
  const [date, setDate] = useState<DateInputValue>('2026-05-20')
  const [month, setMonth] = useState<DateInputValue>('2026-05')
  const [year, setYear] = useState<DateInputValue>('2026')
  const [formatted, setFormatted] = useState<DateInputValue>('2026-05-20')

  return (
    <div className="flex flex-col gap-4">
      <DateInput
        variant="outlined"
        label="Date"
        value={date}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDate(next)
        }}
        min="2026-01-01"
        max="2026-12-31"
        clearable
      />
      <DateInput
        variant="outlined"
        type="month"
        label="Month"
        value={month}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setMonth(next)
        }}
      />
      <DateInput
        variant="filled"
        type="year"
        label="Year"
        value={year}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setYear(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="date"
        format="YYYY/MM/DD"
        label="Custom display format"
        value={formatted}
        hint="Display format does not change the emitted YYYY-MM-DD string"
        onValueChange={(next) => {
          if (!Array.isArray(next)) setFormatted(next)
        }}
      />
    </div>
  )
}`,
        },
        {
          title: 'Range, Multiple, and datetime Value Shapes',
          code: `import { useState } from 'react'
import { DateInput } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'

export default function DateInputArrayModesExample() {
  const [range, setRange] = useState<DateInputValue[]>(['2026-05-01', '2026-05-10'])
  const [multiple, setMultiple] = useState<DateInputValue[]>(['2026-05-01', '2026-05-03'])
  const [datetime, setDatetime] = useState<DateInputValue>('2026-05-20 14:30:00')
  const [datetimeNoSeconds, setDatetimeNoSeconds] = useState<DateInputValue>('2026-05-20 14:30')
  const [datetimeRange, setDatetimeRange] = useState<DateInputValue[]>([
    '2026-05-20 09:00:00',
    '2026-05-22 18:30:00',
  ])

  return (
    <div className="flex flex-col gap-4">
      <DateInput
        variant="outlined"
        range
        label="Date range"
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange(next)
        }}
      />
      <DateInput
        variant="outlined"
        multiple
        separator=", "
        label="Multiple dates"
        value={multiple}
        onValueChange={(next) => {
          if (Array.isArray(next)) setMultiple(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="datetime"
        label="Datetime"
        value={datetime}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDatetime(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="datetime"
        useSeconds={false}
        label="Minute precision"
        value={datetimeNoSeconds}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDatetimeNoSeconds(next)
        }}
      />
      <DateInput
        variant="filled"
        type="datetime"
        range
        label="Datetime range"
        value={datetimeRange}
        onValueChange={(next) => {
          if (Array.isArray(next)) setDatetimeRange(next)
        }}
      />
    </div>
  )
}`,
        },
        {
          title: 'valueFormat, allowedDates, and allowedTimes',
          code: `import { useState } from 'react'
import { DateInput } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'

export default function DateInputValueFormatExample() {
  const [timestamp, setTimestamp] = useState<DateInputValue>(1779235200000)
  const [dateObject, setDateObject] = useState<DateInputValue>(new Date(2026, 4, 20))
  const [restricted, setRestricted] = useState<DateInputValue>('2026-05-20 09:00:00')

  return (
    <div className="flex flex-col gap-4">
      <DateInput
        variant="outlined"
        valueFormat="timestamp"
        label="Timestamp output"
        value={timestamp}
        hint={String(timestamp)}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setTimestamp(next)
        }}
      />
      <DateInput
        variant="outlined"
        valueFormat="date"
        label="Date object output"
        value={dateObject}
        hint={dateObject instanceof Date ? dateObject.toDateString() : String(dateObject)}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDateObject(next)
        }}
      />
      <DateInput
        variant="outlined"
        type="datetime"
        label="Working hours restriction"
        value={restricted}
        allowedDates={(date) => Number(date.split('-')[2]) % 2 === 1}
        allowedTimes={(date, position) => ({
          hours: (hour) => hour >= 9 && hour <= 18,
          minutes: (minute) => (position === 'end' ? minute <= 30 : minute >= 0),
        })}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setRestricted(next)
        }}
      />
    </div>
  )
}`,
        },
      ],
    },
  },
  'otp-input': {
    title: 'OtpInput',
    zh: {
      summary:
        '`OtpInput` 是构建在 `@base-ui/react/otp-field` 上的多格一次性验证码输入框，支持粘贴分发、方向键导航、字符遮罩、类型过滤、对齐与自动提交表单。',
      notes: [
        '`length` 默认 `6`（最小 1）；`value` / `defaultValue`（默认 `""`）/ `onValueChange(value: string)` 为受控与非受控 API；`onComplete(value)` 在所有格子填满时触发，`onValueInvalid(value)` 在输入或粘贴包含被拒绝字符时触发。',
        '`type` 可选 `"digit"` / `"text"` / `"alphanumeric"` / `"number"`（`"number"` 是 `"digit"` 的别名），默认 `"digit"`：`digit`/`number` 仅保留数字（`inputMode="numeric"`），`alphanumeric` 仅保留 ASCII 字母与数字，`text` 移除空白字符；`inputMode` 由 `type` 自动决定。',
        '`mask` 默认 `false`；`maskSymbol` 在 `mask` 为 `true` 时自定义遮罩字符（源码默认 `"?"`，仅取第一个字符）；`gutter` 设置格子间距（数字 px 或 CSS 字符串）；`align` 可选 `"start"` / `"center"` / `"end"`，默认 `"center"`；`variant` 可选 `"standard"` / `"outlined"` / `"filled"`，默认 `"outlined"`；`size` 可选 `"small"` / `"normal"` / `"large"`，默认 `"normal"`。',
        '`allowPaste` 默认 `true`；`pasteTransform(value)` 在类型过滤和填充前转换剪贴板文本；`onPaste(value, event)` 在粘贴时接收转换并过滤后的值与剪贴板事件；`autoFocus` 默认 `false`；`autoSubmit` 默认 `false`（填满后自动提交所属表单）；`required`、`name`、`id`（首格使用 `id`，后续为 `id-2`、`id-3` ...）透传。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`。`hint` 在无 `errorMessage` 时显示；`aria-label` 应用于 OTP 组容器；`classNames` 支持 `root` / `group` / `input` / `message`；`ref` 指向 Base UI OTP 组的 `<div>`；其余属性透传到根容器。',
      ],
      examples: [
        {
          title: '基础验证码与完成回调',
          code: `import { useState } from 'react'
import { OtpInput } from '@clencat/varlet-react'

export default function OtpInputBasicExample() {
  const [code, setCode] = useState('')
  const [completed, setCompleted] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <OtpInput
        length={4}
        aria-label="验证码"
        value={code}
        onValueChange={setCode}
        onComplete={setCompleted}
        onValueInvalid={(value) => setCompleted('包含无效字符: ' + value)}
      />
      <OtpInput
        length={6}
        variant="filled"
        size="large"
        align="start"
        defaultValue="1234"
        hint="已填写 4 位"
        aria-label="填充样式验证码"
      />
      {completed ? (
        <span className="text-sm text-on-surface-variant">已完成: {completed}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: '遮罩、字符类型与粘贴转换',
          code: `import { useState } from 'react'
import { OtpInput } from '@clencat/varlet-react'

export default function OtpInputMaskAndTypeExample() {
  const [alpha, setAlpha] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <OtpInput
        length={6}
        mask
        maskSymbol="*"
        defaultValue="1234"
        gutter={8}
        aria-label="遮罩验证码"
      />
      <OtpInput
        length={6}
        type="alphanumeric"
        variant="standard"
        size="small"
        value={alpha}
        onValueChange={setAlpha}
        pasteTransform={(text) => text.replaceAll('-', '')}
        allowPaste
        onPaste={(value) => {
          if (value.length > 0) setAlpha(value.slice(0, 6))
        }}
        aria-label="字母数字验证码"
      />
      <OtpInput
        length={5}
        type="text"
        align="end"
        variant="outlined"
        hint="字母数字混合，可使用粘贴"
        aria-label="文本验证码"
      />
    </div>
  )
}`,
        },
        {
          title: '校验、禁用/只读与自动提交',
          code: `import { useState } from 'react'
import { Button, Field, Form, OtpInput } from '@clencat/varlet-react'

export default function OtpInputStatesExample() {
  const [code, setCode] = useState('12')
  const [submitted, setSubmitted] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <OtpInput
        length={6}
        variant="filled"
        value={code}
        onValueChange={setCode}
        errorMessage={code.length > 0 && code.length < 6 ? '验证码必须为 6 位' : undefined}
        aria-label="校验验证码"
      />
      <OtpInput length={6} defaultValue="123456" disabled aria-label="禁用验证码" />
      <OtpInput length={6} defaultValue="123456" readOnly aria-label="只读验证码" />
      <Form onSubmit={() => setSubmitted('表单已通过 autoSubmit 提交')}>
        <div className="flex flex-col gap-3">
          <Field name="otp" label="自动提交验证码">
            <OtpInput
              length={6}
              autoSubmit
              value={code}
              onValueChange={setCode}
              aria-label="自动提交验证码"
            />
          </Field>
          <Button type="submit" color="primary">
            提交
          </Button>
        </div>
      </Form>
      {submitted ? <span className="text-sm text-on-surface-variant">{submitted}</span> : null}
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`OtpInput` is a multi-slot one-time passcode input built on `@base-ui/react/otp-field`, with paste distribution, arrow-key navigation, character masking, type filtering, alignment, and automatic form submission.',
      notes: [
        '`length` defaults to `6` (minimum 1). `value` / `defaultValue` (default `""`) / `onValueChange(value: string)` form the controlled and uncontrolled API. `onComplete(value)` fires when all slots are filled, and `onValueInvalid(value)` fires when entered or pasted text contains rejected characters.',
        '`type` accepts `"digit"` / `"text"` / `"alphanumeric"` / `"number"` (`"number"` is an alias of `"digit"`) and defaults to `"digit"`. `digit`/`number` keep digits only (`inputMode="numeric"`), `alphanumeric` keeps ASCII letters and digits, and `text` strips whitespace. `inputMode` is derived from `type`.',
        '`mask` defaults to `false`. `maskSymbol` customizes the masked glyph when `mask` is `true` (source default `"?"`, using the first character only). `gutter` sets slot spacing (number in px or CSS string). `align` accepts `"start"` / `"center"` / `"end"` (default `"center"`). `variant` accepts `"standard"` / `"outlined"` / `"filled"` (default `"outlined"`). `size` accepts `"small"` / `"normal"` / `"large"` (default `"normal"`).',
        '`allowPaste` defaults to `true`. `pasteTransform(value)` transforms clipboard text before type filtering and filling slots. `onPaste(value, event)` receives the transformed and filtered value plus the clipboard event. `autoFocus` defaults to `false`. `autoSubmit` defaults to `false` and submits the owning form when all slots are filled. `required`, `name`, and `id` (first slot uses `id`, later slots use `id-2`, `id-3`, ...) are forwarded.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. `hint` renders when there is no `errorMessage`. `aria-label` is applied to the OTP group container. `classNames` supports `root` / `group` / `input` / `message`. `ref` points to the Base UI OTP group `<div>`, and remaining attributes are forwarded to the root container.',
      ],
      examples: [
        {
          title: 'Basic OTP Input and Completion Callback',
          code: `import { useState } from 'react'
import { OtpInput } from '@clencat/varlet-react'

export default function OtpInputBasicExample() {
  const [code, setCode] = useState('')
  const [completed, setCompleted] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <OtpInput
        length={4}
        aria-label="Verification code"
        value={code}
        onValueChange={setCode}
        onComplete={setCompleted}
        onValueInvalid={(value) => setCompleted('Invalid characters: ' + value)}
      />
      <OtpInput
        length={6}
        variant="filled"
        size="large"
        align="start"
        defaultValue="1234"
        hint="4 slots filled"
        aria-label="Filled verification code"
      />
      {completed ? (
        <span className="text-sm text-on-surface-variant">Completed: {completed}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'Mask, Character Types, and Paste Transform',
          code: `import { useState } from 'react'
import { OtpInput } from '@clencat/varlet-react'

export default function OtpInputMaskAndTypeExample() {
  const [alpha, setAlpha] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <OtpInput
        length={6}
        mask
        maskSymbol="*"
        defaultValue="1234"
        gutter={8}
        aria-label="Masked verification code"
      />
      <OtpInput
        length={6}
        type="alphanumeric"
        variant="standard"
        size="small"
        value={alpha}
        onValueChange={setAlpha}
        pasteTransform={(text) => text.replaceAll('-', '')}
        allowPaste
        onPaste={(value) => {
          if (value.length > 0) setAlpha(value.slice(0, 6))
        }}
        aria-label="Alphanumeric verification code"
      />
      <OtpInput
        length={5}
        type="text"
        align="end"
        variant="outlined"
        hint="Mixed characters, paste enabled"
        aria-label="Text verification code"
      />
    </div>
  )
}`,
        },
        {
          title: 'Validation, Disabled/ReadOnly, and Auto Submit',
          code: `import { useState } from 'react'
import { Button, Field, Form, OtpInput } from '@clencat/varlet-react'

export default function OtpInputStatesExample() {
  const [code, setCode] = useState('12')
  const [submitted, setSubmitted] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <OtpInput
        length={6}
        variant="filled"
        value={code}
        onValueChange={setCode}
        errorMessage={code.length > 0 && code.length < 6 ? 'Code must be 6 digits' : undefined}
        aria-label="Validated verification code"
      />
      <OtpInput length={6} defaultValue="123456" disabled aria-label="Disabled verification code" />
      <OtpInput length={6} defaultValue="123456" readOnly aria-label="ReadOnly verification code" />
      <Form onSubmit={() => setSubmitted('Form submitted through autoSubmit')}>
        <div className="flex flex-col gap-3">
          <Field name="otp" label="Auto submit code">
            <OtpInput
              length={6}
              autoSubmit
              value={code}
              onValueChange={setCode}
              aria-label="Auto submit verification code"
            />
          </Field>
          <Button type="submit" color="primary">
            Submit
          </Button>
        </div>
      </Form>
      {submitted ? <span className="text-sm text-on-surface-variant">{submitted}</span> : null}
    </div>
  )
}`,
        },
      ],
    },
  },
  'auto-complete': {
    title: 'AutoComplete',
    zh: {
      summary:
        '`AutoComplete` 是基于 `@base-ui/react/autocomplete` 与 `FieldDecorator` 的 Material Design 3 自动补全输入框，支持自定义过滤、弹出时机控制、空状态文本、清除按钮与前后缀插槽。',
      notes: [
        '`options`（默认 `[]`）为 `AutoCompleteOption` 数组：`value: string`（选中后写入输入框的值）、`label?: ReactNode`（默认显示 `value`）、`disabled?: boolean`（默认 `false`）。`value` / `defaultValue`（默认 `""`）/ `onValueChange(value: string)` 控制输入文本；`onSelect(option)` 在点击某个建议项时触发。',
        '`filter` 默认 `true`：`true` 对 `option.value` 与字符串 `option.label` 做大小写不敏感子串匹配；`false` 显示全部选项；也可传 `(option, query) => boolean` 自定义过滤。`getShow(value)` 控制当前输入值下弹出层是否允许显示；`openOnInputClick` 默认 `true`（点击输入框立即打开弹层）。',
        '`menuRadius` 可选 `"normal"`（`4px`）/ `"large"`（`12px`），默认 `"normal"`；`variant` 可选 `"standard"` / `"outlined"` / `"filled"`，默认 `"standard"`；`size` 可选 `"small"` / `"normal"`，默认 `"normal"`；`emptyText` 在有内容且无匹配选项时渲染空状态，未提供且无匹配时不显示弹层。',
        '`label` 为浮动标签，`placeholder`、`maxLength`、`hint`、`errorMessage`、`clearable`（默认 `false`）、`prefix`、`suffix`、`required`、`name`、`id`、`onClear` 与 `Input` 语义一致；`ref` 指向原生 `<input>`，其余属性透传到 `<input>`；`classNames` 支持 `root` / `wrapper` / `label` / `input` / `clearButton` / `popup` / `option` / `message`。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`；禁用或只读时不会打开建议弹层。',
      ],
      examples: [
        {
          title: '基础建议列表与选择回调',
          code: `import { useState } from 'react'
import { AutoComplete } from '@clencat/varlet-react'
import type { AutoCompleteOption } from '@clencat/varlet-react'

const fruits: AutoCompleteOption[] = [
  { value: 'apple', label: '苹果' },
  { value: 'banana', label: '香蕉' },
  { value: 'cherry', label: '樱桃' },
  { value: 'durian', label: '榴莲', disabled: true },
]

export default function AutoCompleteBasicExample() {
  const [value, setValue] = useState('')
  const [selected, setSelected] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <AutoComplete
        variant="outlined"
        label="选择水果"
        placeholder="输入关键词"
        options={fruits}
        value={value}
        onValueChange={setValue}
        onSelect={(option) => setSelected(option.value)}
        clearable
        emptyText="没有匹配的水果"
      />
      {selected ? (
        <span className="text-sm text-on-surface-variant">已选择: {selected}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: '自定义过滤、显示时机与菜单圆角',
          code: `import { useState } from 'react'
import { AutoComplete } from '@clencat/varlet-react'
import type { AutoCompleteOption } from '@clencat/varlet-react'

const domains = [
  { value: '@gmail.com', label: 'Gmail' },
  { value: '@qq.com', label: 'QQ 邮箱' },
  { value: '@163.com', label: '163 邮箱' },
]

export default function AutoCompleteFilterExample() {
  const [value, setValue] = useState('user@')
  const [prefix = ''] = value.split('@')
  const options: AutoCompleteOption[] = domains.map((domain) => ({
    value: prefix + domain.value,
    label: domain.label,
  }))

  return (
    <div className="flex flex-col gap-4">
      <AutoComplete
        variant="filled"
        label="邮箱"
        placeholder="输入邮箱前缀"
        options={options}
        value={value}
        onValueChange={setValue}
        getShow={(current) => current.includes('@')}
        menuRadius="large"
        emptyText="请输入完整邮箱"
        hint="只有包含 @ 时才显示建议"
      />
      <AutoComplete
        variant="outlined"
        label="显示全部选项"
        placeholder="点击输入框查看全部"
        options={[
          { value: 'one', label: '选项一' },
          { value: 'two', label: '选项二' },
          { value: 'three', label: '选项三' },
        ]}
        filter={false}
        openOnInputClick
        clearable
      />
    </div>
  )
}`,
        },
        {
          title: '禁用、只读与错误状态',
          code: `import { AutoComplete } from '@clencat/varlet-react'

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
]

export default function AutoCompleteStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <AutoComplete variant="outlined" label="禁用" options={options} disabled />
      <AutoComplete variant="outlined" label="只读" options={options} readOnly defaultValue="react" />
      <AutoComplete
        variant="outlined"
        label="校验错误"
        options={options}
        defaultValue="x"
        errorMessage="请选择列表中的选项"
        hint="仅在无错误时显示"
        clearable
        maxLength={20}
      />
      <AutoComplete
        variant="outlined"
        label="小尺寸"
        size="small"
        options={options}
        prefix={<span className="text-sm">#</span>}
        suffix={<span className="text-sm">?</span>}
      />
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`AutoComplete` is a Material Design 3 autocomplete input built on `@base-ui/react/autocomplete` and `FieldDecorator`, with custom filtering, popup visibility control, empty-state text, a clear button, and prefix/suffix slots.',
      notes: [
        '`options` (default `[]`) is an array of `AutoCompleteOption`: `value: string` (written into the input when selected), `label?: ReactNode` (defaults to `value`), and `disabled?: boolean` (default `false`). `value` / `defaultValue` (default `""`) / `onValueChange(value: string)` control the input text; `onSelect(option)` fires when a suggestion is clicked.',
        '`filter` defaults to `true`: `true` performs case-insensitive substring matching against `option.value` and string `option.label`, `false` shows all options, and a function `(option, query) => boolean` provides custom filtering. `getShow(value)` decides whether the popup may show for the current value. `openOnInputClick` defaults to `true` (opens the popup when the input is clicked).',
        '`menuRadius` accepts `"normal"` (`4px`) / `"large"` (`12px`) and defaults to `"normal"`. `variant` accepts `"standard"` / `"outlined"` / `"filled"` (default `"standard"`). `size` accepts `"small"` / `"normal"` (default `"normal"`). `emptyText` renders when there are no matches and is provided; when omitted with no matches, the popup is hidden.',
        '`label` is a floating label. `placeholder`, `maxLength`, `hint`, `errorMessage`, `clearable` (default `false`), `prefix`, `suffix`, `required`, `name`, `id`, and `onClear` follow `Input` semantics. `ref` points to the native `<input>` and remaining attributes are forwarded to it. `classNames` supports `root` / `wrapper` / `label` / `input` / `clearButton` / `popup` / `option` / `message`.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. While disabled or read-only, the suggestion popup does not open.',
      ],
      examples: [
        {
          title: 'Basic Suggestions and Select Callback',
          code: `import { useState } from 'react'
import { AutoComplete } from '@clencat/varlet-react'
import type { AutoCompleteOption } from '@clencat/varlet-react'

const fruits: AutoCompleteOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'durian', label: 'Durian', disabled: true },
]

export default function AutoCompleteBasicExample() {
  const [value, setValue] = useState('')
  const [selected, setSelected] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <AutoComplete
        variant="outlined"
        label="Pick a fruit"
        placeholder="Type a keyword"
        options={fruits}
        value={value}
        onValueChange={setValue}
        onSelect={(option) => setSelected(option.value)}
        clearable
        emptyText="No matching fruits"
      />
      {selected ? (
        <span className="text-sm text-on-surface-variant">Selected: {selected}</span>
      ) : null}
    </div>
  )
}`,
        },
        {
          title: 'Custom Filtering, Visibility Timing, and Menu Radius',
          code: `import { useState } from 'react'
import { AutoComplete } from '@clencat/varlet-react'
import type { AutoCompleteOption } from '@clencat/varlet-react'

const domains = [
  { value: '@gmail.com', label: 'Gmail' },
  { value: '@outlook.com', label: 'Outlook' },
  { value: '@proton.me', label: 'Proton' },
]

export default function AutoCompleteFilterExample() {
  const [value, setValue] = useState('user@')
  const [prefix = ''] = value.split('@')
  const options: AutoCompleteOption[] = domains.map((domain) => ({
    value: prefix + domain.value,
    label: domain.label,
  }))

  return (
    <div className="flex flex-col gap-4">
      <AutoComplete
        variant="filled"
        label="Email"
        placeholder="Type the email prefix"
        options={options}
        value={value}
        onValueChange={setValue}
        getShow={(current) => current.includes('@')}
        menuRadius="large"
        emptyText="Enter a complete email"
        hint="Suggestions only show when the input contains @"
      />
      <AutoComplete
        variant="outlined"
        label="Show all options"
        placeholder="Click the input to see everything"
        options={[
          { value: 'one', label: 'Option One' },
          { value: 'two', label: 'Option Two' },
          { value: 'three', label: 'Option Three' },
        ]}
        filter={false}
        openOnInputClick
        clearable
      />
    </div>
  )
}`,
        },
        {
          title: 'Disabled, ReadOnly, and Error States',
          code: `import { AutoComplete } from '@clencat/varlet-react'

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
]

export default function AutoCompleteStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <AutoComplete variant="outlined" label="Disabled" options={options} disabled />
      <AutoComplete variant="outlined" label="ReadOnly" options={options} readOnly defaultValue="react" />
      <AutoComplete
        variant="outlined"
        label="Validation error"
        options={options}
        defaultValue="x"
        errorMessage="Please choose an option from the list"
        hint="Only shown when there is no error"
        clearable
        maxLength={20}
      />
      <AutoComplete
        variant="outlined"
        label="Small size"
        size="small"
        options={options}
        prefix={<span className="text-sm">#</span>}
        suffix={<span className="text-sm">?</span>}
      />
    </div>
  )
}`,
        },
      ],
    },
  },
  select: {
    title: 'Select',
    zh: {
      summary:
        '`Select` 是基于 `@base-ui/react/select` 的 Material Design 3 下拉选择器，提供扁平的 `options` 快捷 API 与 `Select.Root`/`Trigger`/`Portal`/`Positioner`/`Popup`/`Option` 复合 API，支持单选、多选、纸片标签、搜索过滤、清空与自定义圆角。',
      notes: [
        '扁平模式属性：`options?: readonly SelectOption[]`（`label: ReactNode`、`value: string`、`disabled?: boolean`）、`value` / `defaultValue`（单选为 `string`，`multiple` 时为 `string[]`）、`onValueChange(value: string | string[])`、`multiple`（默认 `false`）、`chip`（默认 `false`，多选时将已选项渲染为可关闭的 MD3 纸片）、`separator`（非纸片多选分隔符，默认 `","`）、`onClose(value)`（仅在多选纸片模式下移除纸片时触发，携带更新后的值）。',
        '`filterable` 默认 `false`（弹层内显示搜索框）；`filter?: (pattern: string, option: SelectOption) => boolean` 自定义过滤，默认按 `value` 与字符串 `label` 做大小写不敏感匹配；`clearable` 默认 `false`，点击清空后单选输出 `""`、多选输出 `[]` 并触发 `onClear`；`emptyText` 为无选项时的空状态内容，默认使用当前 locale 的 `selectEmptyText`。',
        '外观与交互：`menuRadius` 可选 `"normal"`（`4px`）/ `"large"`（`16px`），默认 `"normal"`，优先于旧的 `largeRadius`（默认 `false`）；`textAlign` 可选 `"left"` / `"center"` / `"right"`，默认 `"left"`；`variant` 可选 `"standard"` / `"outlined"` / `"filled"`，默认 `"standard"`；`size` 可选 `"small"` / `"normal"`，默认 `"normal"`；`label` 为浮动标签，另有 `placeholder`、`prefix`、`suffix`、`hint`、`errorMessage`、`name`。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`。扁平模式 `classNames` 支持 `root` / `trigger` / `label` / `popup` / `option` / `chip` / `message`；`children` 可替换弹层内默认的 options 节点；`ref` 指向触发 `<button>`；其余属性透传到触发按钮。',
        '复合模式：`Select.Root` 即 Base UI `Select.Root`（支持 `value` / `defaultValue` / `onValueChange` / `multiple` / `disabled` / `readOnly` / `name` / `items` 等 Base UI 属性）；`Select.Trigger` 封装 Base UI 触发器并额外支持 `variant`（默认 `"standard"`）、`size`（默认 `"normal"`）、`textAlign`（默认 `"left"`），自动追加下拉箭头图标；`Select.Value` 为 Base UI `Value`。',
        '复合模式其余部分：`Select.Portal` 在未传 `container` 时默认使用 `usePortalContainer()`；`Select.Positioner` 封装 Base UI Positioner，`sideOffset` 默认 `2`、`alignItemWithTrigger` 默认 `false`；`Select.Popup` 额外支持 `menuRadius`（`"normal"` `4px` / `"large"` `16px`，默认 `"normal"`）与 `largeRadius`；`Select.Option` 封装 Base UI Item，支持 `checkbox`（默认 `false`，左侧 MD3 勾选框，用于多选）与 `textAlign`（默认 `"left"`）。',
      ],
      examples: [
        {
          title: '扁平 options 单选与搜索过滤',
          code: `import { useState } from 'react'
import { Select } from '@clencat/varlet-react'
import type { SelectOption } from '@clencat/varlet-react'

const cityOptions: SelectOption[] = [
  { label: '杭州', value: 'hangzhou' },
  { label: '上海', value: 'shanghai' },
  { label: '北京', value: 'beijing' },
  { label: '深圳', value: 'shenzhen' },
  { label: '成都', value: 'chengdu', disabled: true },
]

export default function SelectFlatExample() {
  const [city, setCity] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Select
        variant="outlined"
        label="城市"
        placeholder="请选择城市"
        options={cityOptions}
        value={city}
        onValueChange={(next) => {
          if (typeof next === 'string') setCity(next)
        }}
        filterable
        clearable
        onClear={() => setCity('')}
        menuRadius="large"
        textAlign="left"
        hint="支持输入关键词过滤选项"
      />
      <Select
        variant="filled"
        label="校验示例"
        options={cityOptions}
        defaultValue=""
        errorMessage="请选择至少一个城市"
        size="small"
        required
        name="city"
      />
    </div>
  )
}`,
        },
        {
          title: '扁平模式多选与纸片标签',
          code: `import { useState } from 'react'
import { Select } from '@clencat/varlet-react'
import type { SelectOption } from '@clencat/varlet-react'

const fruitOptions: SelectOption[] = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '樱桃', value: 'cherry' },
  { label: '哈密瓜', value: 'melon' },
]

export default function SelectMultipleExample() {
  const [chips, setChips] = useState<string[]>(['apple'])
  const [plain, setPlain] = useState<string[]>(['banana', 'cherry'])

  return (
    <div className="flex flex-col gap-4">
      <Select
        variant="outlined"
        multiple
        chip
        label="纸片多选"
        placeholder="选择水果"
        options={fruitOptions}
        value={chips}
        onValueChange={(next) => {
          if (Array.isArray(next)) setChips(next)
        }}
        onClose={(next) => {
          if (Array.isArray(next)) setChips(next)
        }}
        clearable
        onClear={() => setChips([])}
        filterable
        emptyText="没有可选水果"
      />
      <Select
        variant="outlined"
        multiple
        separator=" / "
        label="普通多选"
        options={fruitOptions}
        value={plain}
        onValueChange={(next) => {
          if (Array.isArray(next)) setPlain(next)
        }}
        clearable
        onClear={() => setPlain([])}
      />
      <span className="text-sm text-on-surface-variant">
        当前值: {chips.join(', ')} | {plain.join(', ')}
      </span>
    </div>
  )
}`,
        },
        {
          title: '复合模式：Select.Root / Trigger / Portal / Positioner / Popup / Option',
          code: `import { Select } from '@clencat/varlet-react'

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
]

export default function SelectCompoundExample() {
  return (
    <Select.Root defaultValue="apple" items={items}>
      <Select.Trigger variant="outlined" aria-label="Fruit">
        <Select.Value />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4}>
          <Select.Popup menuRadius="large">
            {items.map((item) => (
              <Select.Option key={item.value} value={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,
        },
        {
          title: '复合模式多选（带 checkbox 指示器）',
          code: `import { useState } from 'react'
import { Select } from '@clencat/varlet-react'

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry', disabled: true },
]

export default function SelectCompoundMultipleExample() {
  const [value, setValue] = useState<string[]>(['apple'])

  return (
    <Select.Root
      multiple
      value={value}
      onValueChange={(next) => setValue(next)}
      items={items}
    >
      <Select.Trigger variant="filled" size="small" aria-label="Fruits">
        <Select.Value />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup menuRadius="large">
            {items.map((item) => (
              <Select.Option
                key={item.value}
                value={item.value}
                disabled={item.disabled}
                checkbox
              >
                {item.label}
              </Select.Option>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Select` is a Material Design 3 dropdown built on `@base-ui/react/select`. It offers a flat `options` shortcut API and a compound `Select.Root` / `Trigger` / `Portal` / `Positioner` / `Popup` / `Option` API, with single and multiple selection, chip pills, search filtering, clearing, and configurable radius.',
      notes: [
        'Flat mode props: `options?: readonly SelectOption[]` (`label: ReactNode`, `value: string`, `disabled?: boolean`), `value` / `defaultValue` (`string` for single, `string[]` when `multiple`), `onValueChange(value: string | string[])`, `multiple` (default `false`), `chip` (default `false`; renders selected values as closable MD3 chips in the trigger when `multiple`), `separator` (separator for non-chip multiple mode, default `","`), and `onClose(value)` (fires only when a chip is removed in multiple chip mode with the updated value).',
        '`filterable` defaults to `false` (renders a search input inside the popup). `filter?: (pattern: string, option: SelectOption) => boolean` customizes filtering; the default matches `value` and string `label` case-insensitively. `clearable` defaults to `false`; clearing emits `""` for single or `[]` for multiple and fires `onClear`. `emptyText` is shown when there are no options and defaults to the active locale `selectEmptyText`.',
        'Appearance and interaction: `menuRadius` accepts `"normal"` (`4px`) / `"large"` (`16px`), defaults to `"normal"`, and takes precedence over the legacy `largeRadius` (default `false`). `textAlign` accepts `"left"` / `"center"` / `"right"` (default `"left"`). `variant` accepts `"standard"` / `"outlined"` / `"filled"` (default `"standard"`). `size` accepts `"small"` / `"normal"` (default `"normal"`). `label` is a floating label, alongside `placeholder`, `prefix`, `suffix`, `hint`, `errorMessage`, and `name`.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. Flat mode `classNames` supports `root` / `trigger` / `label` / `popup` / `option` / `chip` / `message`. `children` can replace the default options nodes inside the popup. `ref` points to the trigger `<button>`, and remaining props are forwarded to it.',
        'Compound mode: `Select.Root` is Base UI `Select.Root` (supporting Base UI props such as `value` / `defaultValue` / `onValueChange` / `multiple` / `disabled` / `readOnly` / `name` / `items`). `Select.Trigger` wraps the Base UI trigger and adds `variant` (default `"standard"`), `size` (default `"normal"`), and `textAlign` (default `"left"`), appending the chevron icon automatically. `Select.Value` is Base UI `Value`.',
        'Other compound parts: `Select.Portal` defaults `container` to `usePortalContainer()`. `Select.Positioner` wraps Base UI Positioner with `sideOffset` defaulting to `2` and `alignItemWithTrigger` defaulting to `false`. `Select.Popup` adds `menuRadius` (`"normal"` `4px` / `"large"` `16px`, default `"normal"`) and `largeRadius`. `Select.Option` wraps Base UI Item with `checkbox` (default `false`, left MD3 check indicator for multiple mode) and `textAlign` (default `"left"`).',
      ],
      examples: [
        {
          title: 'Flat options Single Select with Search',
          code: `import { useState } from 'react'
import { Select } from '@clencat/varlet-react'
import type { SelectOption } from '@clencat/varlet-react'

const cityOptions: SelectOption[] = [
  { label: 'Hangzhou', value: 'hangzhou' },
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shenzhen', value: 'shenzhen' },
  { label: 'Chengdu', value: 'chengdu', disabled: true },
]

export default function SelectFlatExample() {
  const [city, setCity] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Select
        variant="outlined"
        label="City"
        placeholder="Select a city"
        options={cityOptions}
        value={city}
        onValueChange={(next) => {
          if (typeof next === 'string') setCity(next)
        }}
        filterable
        clearable
        onClear={() => setCity('')}
        menuRadius="large"
        textAlign="left"
        hint="Type a keyword to filter options"
      />
      <Select
        variant="filled"
        label="Validation example"
        options={cityOptions}
        defaultValue=""
        errorMessage="Please select a city"
        size="small"
        required
        name="city"
      />
    </div>
  )
}`,
        },
        {
          title: 'Flat Multiple Mode with Chip Pills',
          code: `import { useState } from 'react'
import { Select } from '@clencat/varlet-react'
import type { SelectOption } from '@clencat/varlet-react'

const fruitOptions: SelectOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Melon', value: 'melon' },
]

export default function SelectMultipleExample() {
  const [chips, setChips] = useState<string[]>(['apple'])
  const [plain, setPlain] = useState<string[]>(['banana', 'cherry'])

  return (
    <div className="flex flex-col gap-4">
      <Select
        variant="outlined"
        multiple
        chip
        label="Chip multiple"
        placeholder="Select fruits"
        options={fruitOptions}
        value={chips}
        onValueChange={(next) => {
          if (Array.isArray(next)) setChips(next)
        }}
        onClose={(next) => {
          if (Array.isArray(next)) setChips(next)
        }}
        clearable
        onClear={() => setChips([])}
        filterable
        emptyText="No fruits available"
      />
      <Select
        variant="outlined"
        multiple
        separator=" / "
        label="Plain multiple"
        options={fruitOptions}
        value={plain}
        onValueChange={(next) => {
          if (Array.isArray(next)) setPlain(next)
        }}
        clearable
        onClear={() => setPlain([])}
      />
      <span className="text-sm text-on-surface-variant">
        Current values: {chips.join(', ')} | {plain.join(', ')}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Compound Mode: Select.Root / Trigger / Portal / Positioner / Popup / Option',
          code: `import { Select } from '@clencat/varlet-react'

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
]

export default function SelectCompoundExample() {
  return (
    <Select.Root defaultValue="apple" items={items}>
      <Select.Trigger variant="outlined" aria-label="Fruit">
        <Select.Value />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4}>
          <Select.Popup menuRadius="large">
            {items.map((item) => (
              <Select.Option key={item.value} value={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,
        },
        {
          title: 'Compound Multiple Mode with checkbox Indicator',
          code: `import { useState } from 'react'
import { Select } from '@clencat/varlet-react'

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry', disabled: true },
]

export default function SelectCompoundMultipleExample() {
  const [value, setValue] = useState<string[]>(['apple'])

  return (
    <Select.Root
      multiple
      value={value}
      onValueChange={(next) => setValue(next)}
      items={items}
    >
      <Select.Trigger variant="filled" size="small" aria-label="Fruits">
        <Select.Value />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup menuRadius="large">
            {items.map((item) => (
              <Select.Option
                key={item.value}
                value={item.value}
                disabled={item.disabled}
                checkbox
              >
                {item.label}
              </Select.Option>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,
        },
      ],
    },
  },
  'segmented-buttons': {
    title: 'SegmentedButtons',
    zh: {
      summary:
        '`SegmentedButtons` 是基于 `@base-ui/react/toggle-group` 与 `@base-ui/react/toggle` 的 Material Design 3 分段按钮组，支持单选/多选、内联勾选图标、方向、尺寸、语义色与键盘循环聚焦。',
      notes: [
        '`value` / `defaultValue`（单选为 `string`，`multiple` 时为 `string[]`；默认单选 `""`、多选 `[]`）/ `onValueChange(value: string | string[])`；`multiple` 默认 `false`，开启后每个按钮可独立按下。',
        '`color` 可选 `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`，默认 `"primary"`；`size` 可选 `"small"` / `"normal"` / `"large"`，默认 `"normal"`；`direction` 可选 `"horizontal"` / `"vertical"`，默认 `"horizontal"`；`showCheckIcon` 默认 `true`；`loopFocus` 默认 `true`（方向键聚焦在首尾循环）；`aria-label` 应用于组元素。',
        '`SegmentedButton` 属性：`value`（必填唯一字符串）、`disabled`（默认 `false`）、`icon?: ReactNode`（文本前图标）、`showCheckIcon?: boolean`（覆盖组的设置）、`className`、`children` 标签内容；`ref` 指向 `<button>`，其余按钮属性透传。',
        '`SegmentedButtons` 的 `color` / `size` / `direction` / `disabled` / `showCheckIcon` 通过内部上下文级联到每个 `SegmentedButton`；组 `ref` 指向 `<div>`，其余属性透传到组元素。',
        '`disabled` 与只读态通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`（组件本身只有 `disabled` 属性，没有 `readOnly` 属性；`<Form readOnly>` 会阻止选择变化）。',
      ],
      examples: [
        {
          title: '单选与多选模式',
          code: `import { useState } from 'react'
import { SegmentedButton, SegmentedButtons } from '@clencat/varlet-react'

export default function SegmentedButtonsSelectionExample() {
  const [period, setPeriod] = useState('day')
  const [days, setDays] = useState<string[]>(['mon', 'fri'])

  return (
    <div className="flex flex-col gap-6">
      <SegmentedButtons
        value={period}
        onValueChange={(next) => {
          if (typeof next === 'string') setPeriod(next)
        }}
        aria-label="统计周期"
      >
        <SegmentedButton value="day">日</SegmentedButton>
        <SegmentedButton value="week">周</SegmentedButton>
        <SegmentedButton value="month">月</SegmentedButton>
      </SegmentedButtons>
      <SegmentedButtons
        multiple
        value={days}
        onValueChange={(next) => {
          if (Array.isArray(next)) setDays(next)
        }}
        color="success"
        aria-label="工作日"
      >
        <SegmentedButton value="mon">周一</SegmentedButton>
        <SegmentedButton value="wed">周三</SegmentedButton>
        <SegmentedButton value="fri">周五</SegmentedButton>
      </SegmentedButtons>
      <span className="text-sm text-on-surface-variant">
        当前: {period} | {days.join(', ')}
      </span>
    </div>
  )
}`,
        },
        {
          title: '方向、尺寸、颜色与勾选图标',
          code: `import { SegmentedButtons, SegmentedButton } from '@clencat/varlet-react'

export default function SegmentedButtonsVariantsExample() {
  return (
    <div className="flex flex-col gap-6">
      <SegmentedButtons defaultValue="list" color="primary" size="large" aria-label="视图">
        <SegmentedButton value="list">列表</SegmentedButton>
        <SegmentedButton value="grid" showCheckIcon={false}>
          网格
        </SegmentedButton>
        <SegmentedButton value="map" disabled>
          地图
        </SegmentedButton>
      </SegmentedButtons>
      <SegmentedButtons
        defaultValue={['wifi', 'bluetooth']}
        multiple
        direction="vertical"
        color="info"
        size="small"
        aria-label="连接"
      >
        <SegmentedButton value="wifi">Wi-Fi</SegmentedButton>
        <SegmentedButton value="bluetooth">蓝牙</SegmentedButton>
        <SegmentedButton value="nfc">NFC</SegmentedButton>
      </SegmentedButtons>
      <SegmentedButtons
        defaultValue="left"
        direction="vertical"
        color="warning"
        showCheckIcon={false}
        loopFocus={false}
        aria-label="对齐"
      >
        <SegmentedButton value="left">左对齐</SegmentedButton>
        <SegmentedButton value="center">居中</SegmentedButton>
        <SegmentedButton value="right">右对齐</SegmentedButton>
      </SegmentedButtons>
    </div>
  )
}`,
        },
        {
          title: '禁用与只读继承',
          code: `import { Form, SegmentedButtons, SegmentedButton } from '@clencat/varlet-react'

export default function SegmentedButtonsStatesExample() {
  return (
    <div className="flex flex-col gap-6">
      <SegmentedButtons defaultValue="a" disabled aria-label="禁用分组">
        <SegmentedButton value="a">选项 A</SegmentedButton>
        <SegmentedButton value="b">选项 B</SegmentedButton>
      </SegmentedButtons>
      <Form disabled>
        <SegmentedButtons defaultValue="a" aria-label="表单禁用">
          <SegmentedButton value="a">继承禁用 A</SegmentedButton>
          <SegmentedButton value="b">继承禁用 B</SegmentedButton>
        </SegmentedButtons>
      </Form>
      <Form readOnly>
        <SegmentedButtons defaultValue="a" aria-label="表单只读">
          <SegmentedButton value="a">继承只读 A</SegmentedButton>
          <SegmentedButton value="b">继承只读 B</SegmentedButton>
        </SegmentedButtons>
      </Form>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`SegmentedButtons` is a Material Design 3 connected button group built on `@base-ui/react/toggle-group` and `@base-ui/react/toggle`, with single and multiple selection, inline check icons, direction, size, semantic colors, and looping keyboard focus.',
      notes: [
        '`value` / `defaultValue` (`string` for single, `string[]` when `multiple`; defaults are `""` for single and `[]` for multiple) / `onValueChange(value: string | string[])`. `multiple` defaults to `false`; when enabled, each button can be pressed independently.',
        '`color` accepts `"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` and defaults to `"primary"`. `size` accepts `"small"` / `"normal"` / `"large"` (default `"normal"`). `direction` accepts `"horizontal"` / `"vertical"` (default `"horizontal"`). `showCheckIcon` defaults to `true`. `loopFocus` defaults to `true` (arrow-key focus wraps at the ends). `aria-label` labels the group element.',
        '`SegmentedButton` props: `value` (required unique string), `disabled` (default `false`), `icon?: ReactNode` (leading icon), `showCheckIcon?: boolean` (overrides the group setting), `className`, and `children` label content. `ref` points to the `<button>`, and remaining button attributes are forwarded.',
        '`SegmentedButtons` cascades `color` / `size` / `direction` / `disabled` / `showCheckIcon` to child `SegmentedButton` items through internal context. The group `ref` points to the `<div>`, and remaining attributes are forwarded to the group element.',
        '`disabled` and the read-only state are inherited from the parent `<Form>` through `useFormContext()` (the component only has a `disabled` prop, no `readOnly` prop; `<Form readOnly>` prevents selection changes).',
      ],
      examples: [
        {
          title: 'Single and Multiple Selection',
          code: `import { useState } from 'react'
import { SegmentedButton, SegmentedButtons } from '@clencat/varlet-react'

export default function SegmentedButtonsSelectionExample() {
  const [period, setPeriod] = useState('day')
  const [days, setDays] = useState<string[]>(['mon', 'fri'])

  return (
    <div className="flex flex-col gap-6">
      <SegmentedButtons
        value={period}
        onValueChange={(next) => {
          if (typeof next === 'string') setPeriod(next)
        }}
        aria-label="Period"
      >
        <SegmentedButton value="day">Day</SegmentedButton>
        <SegmentedButton value="week">Week</SegmentedButton>
        <SegmentedButton value="month">Month</SegmentedButton>
      </SegmentedButtons>
      <SegmentedButtons
        multiple
        value={days}
        onValueChange={(next) => {
          if (Array.isArray(next)) setDays(next)
        }}
        color="success"
        aria-label="Weekdays"
      >
        <SegmentedButton value="mon">Mon</SegmentedButton>
        <SegmentedButton value="wed">Wed</SegmentedButton>
        <SegmentedButton value="fri">Fri</SegmentedButton>
      </SegmentedButtons>
      <span className="text-sm text-on-surface-variant">
        Current: {period} | {days.join(', ')}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Direction, Size, Color, and Check Icons',
          code: `import { SegmentedButtons, SegmentedButton } from '@clencat/varlet-react'

export default function SegmentedButtonsVariantsExample() {
  return (
    <div className="flex flex-col gap-6">
      <SegmentedButtons defaultValue="list" color="primary" size="large" aria-label="View">
        <SegmentedButton value="list">List</SegmentedButton>
        <SegmentedButton value="grid" showCheckIcon={false}>
          Grid
        </SegmentedButton>
        <SegmentedButton value="map" disabled>
          Map
        </SegmentedButton>
      </SegmentedButtons>
      <SegmentedButtons
        defaultValue={['wifi', 'bluetooth']}
        multiple
        direction="vertical"
        color="info"
        size="small"
        aria-label="Connections"
      >
        <SegmentedButton value="wifi">Wi-Fi</SegmentedButton>
        <SegmentedButton value="bluetooth">Bluetooth</SegmentedButton>
        <SegmentedButton value="nfc">NFC</SegmentedButton>
      </SegmentedButtons>
      <SegmentedButtons
        defaultValue="left"
        direction="vertical"
        color="warning"
        showCheckIcon={false}
        loopFocus={false}
        aria-label="Alignment"
      >
        <SegmentedButton value="left">Left</SegmentedButton>
        <SegmentedButton value="center">Center</SegmentedButton>
        <SegmentedButton value="right">Right</SegmentedButton>
      </SegmentedButtons>
    </div>
  )
}`,
        },
        {
          title: 'Disabled and Inherited ReadOnly States',
          code: `import { Form, SegmentedButtons, SegmentedButton } from '@clencat/varlet-react'

export default function SegmentedButtonsStatesExample() {
  return (
    <div className="flex flex-col gap-6">
      <SegmentedButtons defaultValue="a" disabled aria-label="Disabled group">
        <SegmentedButton value="a">Option A</SegmentedButton>
        <SegmentedButton value="b">Option B</SegmentedButton>
      </SegmentedButtons>
      <Form disabled>
        <SegmentedButtons defaultValue="a" aria-label="Form disabled">
          <SegmentedButton value="a">Inherited A</SegmentedButton>
          <SegmentedButton value="b">Inherited B</SegmentedButton>
        </SegmentedButtons>
      </Form>
      <Form readOnly>
        <SegmentedButtons defaultValue="a" aria-label="Form readOnly">
          <SegmentedButton value="a">ReadOnly A</SegmentedButton>
          <SegmentedButton value="b">ReadOnly B</SegmentedButton>
        </SegmentedButtons>
      </Form>
    </div>
  )
}`,
        },
      ],
    },
  },
  radio: {
    title: 'Radio',
    zh: {
      summary:
        '`Radio` 与 `RadioGroup` 是基于 `@base-ui/react/radio` 与 `@base-ui/react/radio-group` 的 Material Design 3 单选框组件，支持数据驱动 `options`、方向、语义色、尺寸、只读/禁用与组级样式级联。',
      notes: [
        '`RadioGroup` 属性：`value` / `defaultValue`（`string | number`）、`onValueChange(value: string | number)`、`options?: readonly RadioGroupOption[]`（`label: ReactNode`、`value: string`、`disabled?: boolean`）、`ariaLabel`（设置组的 `aria-label`，原生 `aria-label` 作为回退）、`direction` 可选 `"horizontal"` / `"vertical"`，默认 `"horizontal"`、`color` 可选 `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`（默认 `"primary"`）、`size` 可选 `"small"` / `"normal"` / `"large"`（默认 `"normal"`）、`disabled`（默认 `false`）、`readOnly`（默认 `false`）、`name`、`className`、`ref`（组 `<div>`），其余属性透传到组元素。',
        '`Radio` 属性：`value`（必填 `string | number`）、`color` 与 `size`（省略时继承 `<RadioGroup>`，否则分别默认 `"primary"` / `"normal"`）、`disabled`（默认 `false`）、`readOnly`（默认 `false`）、`id`、`aria-label`、`aria-labelledby`、`children`（右侧标签内容）、`classNames`（`root` / `control` / `indicator` / `label`）、`ref`（单选按钮 `<button>`），其余按钮属性透传。',
        '`RadioGroup` 通过内部上下文将 `color` / `size` / `disabled` / `readOnly` 级联给子 `Radio`；单个 `Radio` 的显式属性可覆盖组设置（`disabled` / `readOnly` 以逻辑或合并）。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`：`RadioGroup` 合并表单状态后向下级联，独立的 `Radio` 也会直接读取表单上下文。',
        '无障碍：无可见 `children` 时应提供 `aria-label` 或 `aria-labelledby`；提供 `children` 时组件自动使用 `<label>` 关联控件（`classNames` 的 `root` / `label` 生效）。',
      ],
      examples: [
        {
          title: '受控单选组与数据驱动 options',
          code: `import { useState } from 'react'
import { RadioGroup } from '@clencat/varlet-react'
import type { RadioGroupOption } from '@clencat/varlet-react'

const genderOptions: RadioGroupOption[] = [
  { label: '男', value: 'male' },
  { label: '女', value: 'female' },
  { label: '保密', value: 'secret' },
]

export default function RadioGroupOptionsExample() {
  const [gender, setGender] = useState<string | number>('male')

  return (
    <div className="flex flex-col gap-6">
      <RadioGroup
        value={gender}
        onValueChange={setGender}
        options={genderOptions}
        ariaLabel="性别"
        direction="horizontal"
        color="primary"
        size="normal"
        name="gender"
      />
      <RadioGroup
        defaultValue="a"
        options={[
          { label: '选项 A', value: 'a' },
          { label: '选项 B', value: 'b', disabled: true },
          { label: '选项 C', value: 'c' },
        ]}
        ariaLabel="垂直选项"
        direction="vertical"
        color="success"
        size="large"
      />
      <span className="text-sm text-on-surface-variant">当前值: {String(gender)}</span>
    </div>
  )
}`,
        },
        {
          title: '自定义子项、颜色尺寸覆盖与只读禁用',
          code: `import { Radio, RadioGroup } from '@clencat/varlet-react'

export default function RadioChildrenExample() {
  return (
    <div className="flex flex-col gap-6">
      <RadioGroup defaultValue="standard" color="info" ariaLabel="配送方式" direction="vertical">
        <Radio value="standard">标准配送</Radio>
        <Radio value="express" color="warning" size="large">
          加急配送
        </Radio>
        <Radio value="pickup" disabled>
          门店自取（不可用）
        </Radio>
      </RadioGroup>
      <RadioGroup defaultValue="1" readOnly ariaLabel="只读选项">
        <Radio value="1">只读 A</Radio>
        <Radio value="2" readOnly={false}>
          仍受组只读限制
        </Radio>
      </RadioGroup>
      <RadioGroup disabled ariaLabel="禁用选项">
        <Radio value="1">禁用 A</Radio>
        <Radio value="2">禁用 B</Radio>
      </RadioGroup>
      <RadioGroup defaultValue="a" ariaLabel="小尺寸危险色" size="small" color="danger">
        <Radio value="a">小号 A</Radio>
        <Radio value="b">小号 B</Radio>
      </RadioGroup>
    </div>
  )
}`,
        },
        {
          title: 'Form 上下文继承 disabled / readOnly',
          code: `import { Form, Radio, RadioGroup } from '@clencat/varlet-react'

export default function RadioFormContextExample() {
  return (
    <div className="flex flex-col gap-6">
      <Form disabled>
        <RadioGroup defaultValue="a" ariaLabel="表单禁用单选组">
          <Radio value="a">禁用 A</Radio>
          <Radio value="b">禁用 B</Radio>
        </RadioGroup>
      </Form>
      <Form readOnly>
        <RadioGroup defaultValue="a" ariaLabel="表单只读单选组">
          <Radio value="a">只读 A</Radio>
          <Radio value="b">只读 B</Radio>
        </RadioGroup>
      </Form>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Radio` and `RadioGroup` are Material Design 3 radio controls built on `@base-ui/react/radio` and `@base-ui/react/radio-group`, supporting data-driven `options`, direction, semantic colors, sizes, read-only/disabled states, and group-level style cascading.',
      notes: [
        '`RadioGroup` props: `value` / `defaultValue` (`string | number`), `onValueChange(value: string | number)`, `options?: readonly RadioGroupOption[]` (`label: ReactNode`, `value: string`, `disabled?: boolean`), `ariaLabel` (sets the group `aria-label`, with native `aria-label` as fallback), `direction` accepting `"horizontal"` / `"vertical"` (default `"horizontal"`), `color` accepting `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` (default `"primary"`), `size` accepting `"small"` / `"normal"` / `"large"` (default `"normal"`), `disabled` (default `false`), `readOnly` (default `false`), `name`, `className`, `ref` (group `<div>`), with remaining attributes forwarded to the group element.',
        '`Radio` props: `value` (required `string | number`), `color` and `size` (inherit from `<RadioGroup>` when omitted, otherwise default to `"primary"` / `"normal"` respectively), `disabled` (default `false`), `readOnly` (default `false`), `id`, `aria-label`, `aria-labelledby`, `children` (label content), `classNames` (`root` / `control` / `indicator` / `label`), `ref` (radio `<button>`), with remaining button attributes forwarded.',
        '`RadioGroup` cascades `color` / `size` / `disabled` / `readOnly` to child `Radio` items through internal context. Explicit props on an individual `Radio` override the group settings (`disabled` / `readOnly` combine with logical OR).',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. `RadioGroup` merges the form state and cascades it downward, and a standalone `Radio` also reads the form context directly.',
        'Accessibility: provide `aria-label` or `aria-labelledby` when there is no visible `children`. When `children` is provided, the component associates a `<label>` automatically (`classNames` `root` / `label` apply).',
      ],
      examples: [
        {
          title: 'Controlled Group with Data-Driven options',
          code: `import { useState } from 'react'
import { RadioGroup } from '@clencat/varlet-react'
import type { RadioGroupOption } from '@clencat/varlet-react'

const genderOptions: RadioGroupOption[] = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Prefer not to say', value: 'secret' },
]

export default function RadioGroupOptionsExample() {
  const [gender, setGender] = useState<string | number>('male')

  return (
    <div className="flex flex-col gap-6">
      <RadioGroup
        value={gender}
        onValueChange={setGender}
        options={genderOptions}
        ariaLabel="Gender"
        direction="horizontal"
        color="primary"
        size="normal"
        name="gender"
      />
      <RadioGroup
        defaultValue="a"
        options={[
          { label: 'Option A', value: 'a' },
          { label: 'Option B', value: 'b', disabled: true },
          { label: 'Option C', value: 'c' },
        ]}
        ariaLabel="Vertical options"
        direction="vertical"
        color="success"
        size="large"
      />
      <span className="text-sm text-on-surface-variant">Current value: {String(gender)}</span>
    </div>
  )
}`,
        },
        {
          title: 'Custom Children, Color/Size Overrides, and ReadOnly/Disabled',
          code: `import { Radio, RadioGroup } from '@clencat/varlet-react'

export default function RadioChildrenExample() {
  return (
    <div className="flex flex-col gap-6">
      <RadioGroup defaultValue="standard" color="info" ariaLabel="Delivery method" direction="vertical">
        <Radio value="standard">Standard delivery</Radio>
        <Radio value="express" color="warning" size="large">
          Express delivery
        </Radio>
        <Radio value="pickup" disabled>
          Store pickup (unavailable)
        </Radio>
      </RadioGroup>
      <RadioGroup defaultValue="1" readOnly ariaLabel="ReadOnly options">
        <Radio value="1">ReadOnly A</Radio>
        <Radio value="2" readOnly={false}>
          Still limited by the group
        </Radio>
      </RadioGroup>
      <RadioGroup disabled ariaLabel="Disabled options">
        <Radio value="1">Disabled A</Radio>
        <Radio value="2">Disabled B</Radio>
      </RadioGroup>
      <RadioGroup defaultValue="a" ariaLabel="Small danger" size="small" color="danger">
        <Radio value="a">Small A</Radio>
        <Radio value="b">Small B</Radio>
      </RadioGroup>
    </div>
  )
}`,
        },
        {
          title: 'Inherited Form disabled / readOnly Context',
          code: `import { Form, Radio, RadioGroup } from '@clencat/varlet-react'

export default function RadioFormContextExample() {
  return (
    <div className="flex flex-col gap-6">
      <Form disabled>
        <RadioGroup defaultValue="a" ariaLabel="Form disabled radio group">
          <Radio value="a">Disabled A</Radio>
          <Radio value="b">Disabled B</Radio>
        </RadioGroup>
      </Form>
      <Form readOnly>
        <RadioGroup defaultValue="a" ariaLabel="Form readOnly radio group">
          <Radio value="a">ReadOnly A</Radio>
          <Radio value="b">ReadOnly B</Radio>
        </RadioGroup>
      </Form>
    </div>
  )
}`,
        },
      ],
    },
  },
  checkbox: {
    title: 'Checkbox',
    zh: {
      summary:
        '`Checkbox` 与 `CheckboxGroup` 是基于 `@base-ui/react/checkbox` 与 `@base-ui/react/checkbox-group` 的 Material Design 3 复选框组件，支持受控/非受控、半选状态、组协调、最大选择数量、全选联动与语义色/尺寸级联。',
      notes: [
        '`Checkbox` 属性：`checked` / `defaultChecked`（默认 `false`）/ `onCheckedChange(checked: boolean)`、`indeterminate`（默认 `false`，半选状态）、`value`（组内标识或表单提交值）、`name`、`color` 可选 `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`（继承 `<CheckboxGroup>`，否则默认 `"primary"`）、`size` 可选 `"small"` / `"normal"` / `"large"`（继承 `<CheckboxGroup>`，否则默认 `"normal"`）、`disabled` / `readOnly` / `required`（均默认 `false`）、`id`、`aria-label`、`aria-labelledby`、`children`、`classNames`（`root` / `control` / `indicator` / `label`）、`ref`（复选框 `<button>`），其余按钮属性透传。',
        '`CheckboxGroup` 属性：`value` / `defaultValue`（`string[]`，默认 `[]`）、`onValueChange(value: string[])`、`allValues?: string[]`（传给 Base UI 组，用于父级复选框协调）、`max?: number`（最大可选数量，超出时阻止新增选择）、`options?: readonly CheckboxGroupOption[]`（`label: ReactNode`、`value: string`、`disabled?: boolean`）、`color`、`size`、`disabled`（默认 `false`）、`direction` 可选 `"horizontal"` / `"vertical"`（默认 `"horizontal"`）、`className`、`ref`（组 `<div>`），其余属性透传。',
        '`CheckboxGroup` 通过内部上下文级联 `color` / `size` / `disabled` / `readOnly`；`Checkbox` 显式属性可覆盖颜色与尺寸，`disabled` / `readOnly` 与组/表单状态以逻辑或合并。`allValues` 本身不改变组值，仅辅助父级复选框计算全选/半选状态。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`：`Checkbox` 直接合并表单状态与组状态；`CheckboxGroup` 读取表单上下文的 `disabled` 与 `readOnly`（组件本身无 `readOnly` 属性）并向下级联。',
        '`Checkbox` 的 `required` 与 `name` 用于原生表单校验/提交；无可见 `children` 时应提供 `aria-label` 或 `aria-labelledby`；有 `children` 时渲染为 `<label>` 包裹的标签（`classNames` 的 `root` / `label` 生效）。',
      ],
      examples: [
        {
          title: '受控复选、半选状态与组选择',
          code: `import { useState } from 'react'
import { Checkbox, CheckboxGroup } from '@clencat/varlet-react'

const options = [
  { label: '阅读', value: 'read' },
  { label: '运动', value: 'sport' },
  { label: '音乐', value: 'music' },
]

export default function CheckboxBasicExample() {
  const [checked, setChecked] = useState(false)
  const [indeterminate, setIndeterminate] = useState(true)
  const [selected, setSelected] = useState<string[]>(['read'])

  return (
    <div className="flex flex-col gap-6">
      <Checkbox checked={checked} onCheckedChange={setChecked} color="primary">
        同意服务条款
      </Checkbox>
      <Checkbox
        checked={checked}
        indeterminate={indeterminate}
        onCheckedChange={(next) => {
          setIndeterminate(false)
          setChecked(next)
        }}
        color="warning"
      >
        半选状态示例
      </Checkbox>
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        options={options}
        direction="vertical"
        color="success"
        size="large"
      />
      <span className="text-sm text-on-surface-variant">当前值: {selected.join(', ')}</span>
    </div>
  )
}`,
        },
        {
          title: '全选与半选（allValues / indeterminate / max）',
          code: `import { useState } from 'react'
import { Checkbox, CheckboxGroup } from '@clencat/varlet-react'

const ALL_ITEMS = ['eat', 'sleep', 'game']

export default function CheckboxSelectAllExample() {
  const [selected, setSelected] = useState<string[]>(['eat'])
  const allChecked = selected.length === ALL_ITEMS.length
  const indeterminate = selected.length > 0 && selected.length < ALL_ITEMS.length

  return (
    <div className="flex flex-col gap-4">
      <Checkbox
        checked={allChecked}
        indeterminate={indeterminate}
        onCheckedChange={(next) => setSelected(next ? ALL_ITEMS : [])}
      >
        全选
      </Checkbox>
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        allValues={ALL_ITEMS}
        max={2}
        direction="horizontal"
        color="primary"
      >
        <Checkbox value="eat">吃饭</Checkbox>
        <Checkbox value="sleep">睡觉</Checkbox>
        <Checkbox value="game">游戏</Checkbox>
      </CheckboxGroup>
      <span className="text-sm text-on-surface-variant">
        最多选择 2 项，当前 {selected.length} 项
      </span>
    </div>
  )
}`,
        },
        {
          title: '方向、颜色、禁用与只读状态',
          code: `import { Checkbox, CheckboxGroup, Form } from '@clencat/varlet-react'

export default function CheckboxStatesExample() {
  return (
    <div className="flex flex-col gap-6">
      <CheckboxGroup
        defaultValue={['a']}
        options={[
          { label: '选项 A', value: 'a' },
          { label: '选项 B', value: 'b' },
          { label: '选项 C', value: 'c', disabled: true },
        ]}
        direction="vertical"
        color="info"
        size="small"
      />
      <Checkbox defaultChecked disabled>
        禁用复选框
      </Checkbox>
      <Checkbox readOnly defaultChecked>
        只读复选框
      </Checkbox>
      <Checkbox required name="terms" value="accepted">
        必填协议
      </Checkbox>
      <Form disabled>
        <CheckboxGroup defaultValue={['x']} options={[{ label: '继承禁用', value: 'x' }]} />
      </Form>
      <Form readOnly>
        <CheckboxGroup defaultValue={['y']} options={[{ label: '继承只读', value: 'y' }]} />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Checkbox` and `CheckboxGroup` are Material Design 3 checkbox controls built on `@base-ui/react/checkbox` and `@base-ui/react/checkbox-group`, supporting controlled/uncontrolled state, indeterminate state, group coordination, max selection, select-all linking, and semantic color/size cascading.',
      notes: [
        '`Checkbox` props: `checked` / `defaultChecked` (default `false`) / `onCheckedChange(checked: boolean)`, `indeterminate` (default `false`, mixed state), `value` (group identifier or submitted value), `name`, `color` accepting `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` (inherits `<CheckboxGroup>`, otherwise defaults to `"primary"`), `size` accepting `"small"` / `"normal"` / `"large"` (inherits `<CheckboxGroup>`, otherwise defaults to `"normal"`), `disabled` / `readOnly` / `required` (all default `false`), `id`, `aria-label`, `aria-labelledby`, `children`, `classNames` (`root` / `control` / `indicator` / `label`), `ref` (checkbox `<button>`), with remaining button attributes forwarded.',
        '`CheckboxGroup` props: `value` / `defaultValue` (`string[]`, default `[]`), `onValueChange(value: string[])`, `allValues?: string[]` (passed to the Base UI group for parent checkbox coordination), `max?: number` (maximum checked items; blocks additional selections when reached), `options?: readonly CheckboxGroupOption[]` (`label: ReactNode`, `value: string`, `disabled?: boolean`), `color`, `size`, `disabled` (default `false`), `direction` accepting `"horizontal"` / `"vertical"` (default `"horizontal"`), `className`, `ref` (group `<div>`), with remaining attributes forwarded.',
        '`CheckboxGroup` cascades `color` / `size` / `disabled` / `readOnly` through internal context. Explicit `Checkbox` props override color and size, while `disabled` / `readOnly` combine with group/form state using logical OR. `allValues` does not change the group value itself; it helps a parent checkbox compute checked/indeterminate state.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. `Checkbox` merges form state with group state directly; `CheckboxGroup` reads `disabled` and `readOnly` from form context (the group component itself has no `readOnly` prop) and cascades them downward.',
        '`Checkbox` `required` and `name` support native form validation/submission. Provide `aria-label` or `aria-labelledby` when there is no visible `children`. With `children`, a `<label>` wraps the label content (`classNames` `root` / `label` apply).',
      ],
      examples: [
        {
          title: 'Controlled Checkbox, Indeterminate State, and Group Selection',
          code: `import { useState } from 'react'
import { Checkbox, CheckboxGroup } from '@clencat/varlet-react'

const options = [
  { label: 'Reading', value: 'read' },
  { label: 'Sports', value: 'sport' },
  { label: 'Music', value: 'music' },
]

export default function CheckboxBasicExample() {
  const [checked, setChecked] = useState(false)
  const [indeterminate, setIndeterminate] = useState(true)
  const [selected, setSelected] = useState<string[]>(['read'])

  return (
    <div className="flex flex-col gap-6">
      <Checkbox checked={checked} onCheckedChange={setChecked} color="primary">
        Agree to the terms
      </Checkbox>
      <Checkbox
        checked={checked}
        indeterminate={indeterminate}
        onCheckedChange={(next) => {
          setIndeterminate(false)
          setChecked(next)
        }}
        color="warning"
      >
        Indeterminate example
      </Checkbox>
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        options={options}
        direction="vertical"
        color="success"
        size="large"
      />
      <span className="text-sm text-on-surface-variant">Current values: {selected.join(', ')}</span>
    </div>
  )
}`,
        },
        {
          title: 'Select All and Indeterminate (allValues / indeterminate / max)',
          code: `import { useState } from 'react'
import { Checkbox, CheckboxGroup } from '@clencat/varlet-react'

const ALL_ITEMS = ['eat', 'sleep', 'game']

export default function CheckboxSelectAllExample() {
  const [selected, setSelected] = useState<string[]>(['eat'])
  const allChecked = selected.length === ALL_ITEMS.length
  const indeterminate = selected.length > 0 && selected.length < ALL_ITEMS.length

  return (
    <div className="flex flex-col gap-4">
      <Checkbox
        checked={allChecked}
        indeterminate={indeterminate}
        onCheckedChange={(next) => setSelected(next ? ALL_ITEMS : [])}
      >
        Select all
      </Checkbox>
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        allValues={ALL_ITEMS}
        max={2}
        direction="horizontal"
        color="primary"
      >
        <Checkbox value="eat">Eat</Checkbox>
        <Checkbox value="sleep">Sleep</Checkbox>
        <Checkbox value="game">Game</Checkbox>
      </CheckboxGroup>
      <span className="text-sm text-on-surface-variant">
        Up to 2 items, currently selected: {selected.length}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Direction, Color, Disabled, and ReadOnly States',
          code: `import { Checkbox, CheckboxGroup, Form } from '@clencat/varlet-react'

export default function CheckboxStatesExample() {
  return (
    <div className="flex flex-col gap-6">
      <CheckboxGroup
        defaultValue={['a']}
        options={[
          { label: 'Option A', value: 'a' },
          { label: 'Option B', value: 'b' },
          { label: 'Option C', value: 'c', disabled: true },
        ]}
        direction="vertical"
        color="info"
        size="small"
      />
      <Checkbox defaultChecked disabled>
        Disabled checkbox
      </Checkbox>
      <Checkbox readOnly defaultChecked>
        ReadOnly checkbox
      </Checkbox>
      <Checkbox required name="terms" value="accepted">
        Required agreement
      </Checkbox>
      <Form disabled>
        <CheckboxGroup defaultValue={['x']} options={[{ label: 'Inherited disabled', value: 'x' }]} />
      </Form>
      <Form readOnly>
        <CheckboxGroup defaultValue={['y']} options={[{ label: 'Inherited readOnly', value: 'y' }]} />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
  },
  counter: {
    title: 'Counter',
    zh: {
      summary:
        '`Counter` 是基于 `@base-ui/react/number-field` 的 Material Design 3 胶囊式数字步进器，支持统一药丸样式、步长、范围、小数位、长按连续步进、异步变更拦截、延迟提交与表单校验集成。',
      notes: [
        '`value`（`number | null`）/ `defaultValue`（`number`）/ `onValueChange(value: number | null)`；`min`、`max`、`step`（默认 `1`）、`decimalLength`（按固定小数位显示与四舍五入）；`color` 可选 `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`（默认 `"primary"`）；`size` 可选 `"small"` / `"normal"` / `"large"`（默认 `"normal"`）。',
        '`buttonSize`（圆形加减按钮宽高）、`inputWidth`（数字输入框宽度）、`inputTextSize`（数字输入框字号）接受数字（px）或 CSS 尺寸字符串；`elevation` 默认 `true`（映射到 2 级阴影）；`incrementButton` / `decrementButton` 默认 `true`；`disableDecrement` / `disableIncrement` 默认 `false`；`allowInput` 默认 `true`（为 `false` 时数字输入框只读）。',
        '`beforeChange(nextValue)` 在提交变更前同步或异步调用，返回 `false` 或 Promise 解析为 `false` 会取消变更（等待期间控件进入 pending 禁用态并带 `data-pending`）；`onIncrement(value)` / `onDecrement(value)` 在加减按钮触发时调用；`lazyChange` 默认 `false`，为 `true` 时直接键盘输入仅在失焦或按 `Enter` 时提交；`press` 默认 `true`，长按按钮连续步进（600ms 后每 100ms 一次）。',
        '`errorMessage` 渲染在胶囊下方并使胶囊切换为 danger 样式（根元素带 `data-invalid`）；`id` 应用于数字输入框，`name` 用于表单提交；`classNames` 支持 `root` / `pill` / `decrement` / `input` / `increment` / `message`；`ref` 指向根 `<div>`；其余属性透传到根元素。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`；异步 `beforeChange` pending 期间也会禁用交互，`readOnly` 保持可聚焦但不可修改。',
      ],
      examples: [
        {
          title: '受控计数、范围与步长',
          code: `import { useState } from 'react'
import { Counter } from '@clencat/varlet-react'

export default function CounterBasicExample() {
  const [quantity, setQuantity] = useState<number | null>(1)
  const [price, setPrice] = useState<number | null>(9.99)

  return (
    <div className="flex flex-col gap-4">
      <Counter
        value={quantity}
        onValueChange={setQuantity}
        min={0}
        max={10}
        step={1}
        color="primary"
        size="large"
        onIncrement={(value) => console.log('increment', value)}
        onDecrement={(value) => console.log('decrement', value)}
      />
      <Counter
        value={price}
        onValueChange={setPrice}
        min={0}
        max={99.99}
        step={0.5}
        decimalLength={2}
        color="success"
        buttonSize={36}
        inputWidth={72}
      />
      <span className="text-sm text-on-surface-variant">
        数量: {String(quantity)}，价格: {String(price)}
      </span>
    </div>
  )
}`,
        },
        {
          title: '异步 beforeChange 与 lazyChange',
          code: `import { useState } from 'react'
import { Counter } from '@clencat/varlet-react'

export default function CounterBeforeChangeExample() {
  const [value, setValue] = useState<number | null>(5)
  const [status, setStatus] = useState('')

  async function handleBeforeChange(nextValue: number): Promise<boolean> {
    setStatus('正在校验 ' + nextValue)
    await new Promise((resolve) => setTimeout(resolve, 600))
    if (nextValue > 15) {
      setStatus('不能超过 15')
      return false
    }
    setStatus('已接受 ' + nextValue)
    return true
  }

  return (
    <div className="flex flex-col gap-4">
      <Counter
        value={value}
        onValueChange={setValue}
        min={0}
        max={20}
        beforeChange={handleBeforeChange}
      />
      <Counter
        defaultValue={2}
        min={0}
        max={10}
        lazyChange
        allowInput
        inputTextSize={18}
        errorMessage="纯输入模式：失焦或回车提交"
      />
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </div>
  )
}`,
        },
        {
          title: '按钮显隐、禁用与只读状态',
          code: `import { Counter, Form } from '@clencat/varlet-react'

export default function CounterStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Counter defaultValue={5} min={1} max={10} allowInput={false} />
      <Counter defaultValue={3} disableDecrement />
      <Counter defaultValue={3} disableIncrement />
      <Counter
        defaultValue={6}
        decrementButton={false}
        color="warning"
        elevation={false}
      />
      <Counter defaultValue={7} press={false} color="info" />
      <Counter defaultValue={8} disabled />
      <Counter defaultValue={9} readOnly />
      <Counter
        defaultValue={2}
        errorMessage="数量不足"
        color="danger"
        classNames={{ message: 'mt-1' }}
      />
      <Form disabled>
        <Counter defaultValue={4} />
      </Form>
      <Form readOnly>
        <Counter defaultValue={4} />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Counter` is a Material Design 3 pill-shaped numeric stepper built on `@base-ui/react/number-field`, with unified pill styling, steps, bounds, decimals, hold-to-repeat stepping, async change guards, deferred input, and form validation integration.',
      notes: [
        '`value` (`number | null`) / `defaultValue` (`number`) / `onValueChange(value: number | null)`; `min`, `max`, `step` (default `1`), and `decimalLength` (fixed decimal display and rounding). `color` accepts `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` (default `"primary"`). `size` accepts `"small"` / `"normal"` / `"large"` (default `"normal"`).',
        '`buttonSize` (circular +/- button dimensions), `inputWidth` (numeric input width), and `inputTextSize` (numeric input font size) accept numbers (px) or CSS size strings. `elevation` defaults to `true` (maps to level 2 shadow). `incrementButton` / `decrementButton` default to `true`. `disableDecrement` / `disableIncrement` default to `false`. `allowInput` defaults to `true` (when `false`, the numeric input is read-only).',
        '`beforeChange(nextValue)` is invoked sync or async before committing a change; returning `false` or a Promise resolving to `false` cancels the change (while pending, the control is disabled and exposes `data-pending`). `onIncrement(value)` / `onDecrement(value)` fire when the buttons are activated. `lazyChange` defaults to `false`; when `true`, direct typing commits only on blur or `Enter`. `press` defaults to `true`, repeating steps while held (600ms delay, then every 100ms).',
        '`errorMessage` renders below the pill and switches it to danger styling (the root gets `data-invalid`). `id` applies to the numeric input and `name` is used for form submission. `classNames` supports `root` / `pill` / `decrement` / `input` / `increment` / `message`. `ref` points to the root `<div>`, and remaining attributes are forwarded to it.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. Interaction is also disabled while an async `beforeChange` is pending; `readOnly` remains focusable but cannot be modified.',
      ],
      examples: [
        {
          title: 'Controlled Counter, Range, and Step',
          code: `import { useState } from 'react'
import { Counter } from '@clencat/varlet-react'

export default function CounterBasicExample() {
  const [quantity, setQuantity] = useState<number | null>(1)
  const [price, setPrice] = useState<number | null>(9.99)

  return (
    <div className="flex flex-col gap-4">
      <Counter
        value={quantity}
        onValueChange={setQuantity}
        min={0}
        max={10}
        step={1}
        color="primary"
        size="large"
        onIncrement={(value) => console.log('increment', value)}
        onDecrement={(value) => console.log('decrement', value)}
      />
      <Counter
        value={price}
        onValueChange={setPrice}
        min={0}
        max={99.99}
        step={0.5}
        decimalLength={2}
        color="success"
        buttonSize={36}
        inputWidth={72}
      />
      <span className="text-sm text-on-surface-variant">
        Quantity: {String(quantity)}, price: {String(price)}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Async beforeChange and lazyChange',
          code: `import { useState } from 'react'
import { Counter } from '@clencat/varlet-react'

export default function CounterBeforeChangeExample() {
  const [value, setValue] = useState<number | null>(5)
  const [status, setStatus] = useState('')

  async function handleBeforeChange(nextValue: number): Promise<boolean> {
    setStatus('Validating ' + nextValue)
    await new Promise((resolve) => setTimeout(resolve, 600))
    if (nextValue > 15) {
      setStatus('Cannot exceed 15')
      return false
    }
    setStatus('Accepted ' + nextValue)
    return true
  }

  return (
    <div className="flex flex-col gap-4">
      <Counter
        value={value}
        onValueChange={setValue}
        min={0}
        max={20}
        beforeChange={handleBeforeChange}
      />
      <Counter
        defaultValue={2}
        min={0}
        max={10}
        lazyChange
        allowInput
        inputTextSize={18}
        errorMessage="Typing mode: commit on blur or Enter"
      />
      {status ? <span className="text-sm text-on-surface-variant">{status}</span> : null}
    </div>
  )
}`,
        },
        {
          title: 'Button Visibility, Disabled, and ReadOnly States',
          code: `import { Counter, Form } from '@clencat/varlet-react'

export default function CounterStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Counter defaultValue={5} min={1} max={10} allowInput={false} />
      <Counter defaultValue={3} disableDecrement />
      <Counter defaultValue={3} disableIncrement />
      <Counter
        defaultValue={6}
        decrementButton={false}
        color="warning"
        elevation={false}
      />
      <Counter defaultValue={7} press={false} color="info" />
      <Counter defaultValue={8} disabled />
      <Counter defaultValue={9} readOnly />
      <Counter
        defaultValue={2}
        errorMessage="Quantity too low"
        color="danger"
        classNames={{ message: 'mt-1' }}
      />
      <Form disabled>
        <Counter defaultValue={4} />
      </Form>
      <Form readOnly>
        <Counter defaultValue={4} />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
  },
  switch: {
    title: 'Switch',
    zh: {
      summary:
        '`Switch` 是基于 `@base-ui/react/switch` 的 Material Design 3 开关，默认使用 `classic` 细轨道加凸起拇指样式，也支持完整 MD3 胶囊样式的 `md3` 变体，并内置水波纹、加载指示器与异步变更拦截。',
      notes: [
        '`variant` 可选 `"classic"` / `"md3"`（源码与 `.d.ts` 均确认默认 `"classic"`，`"md3"` 为完整胶囊样式）；`checked` / `defaultChecked`（默认 `false`）/ `onCheckedChange(checked: boolean)`。`color` 可选 `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`，默认 `"primary"`；`size` 可选 `"small"` / `"normal"` / `"large"`，默认 `"normal"`。',
        '`activeColor` 与 `inactiveColor` 为任意 CSS 颜色字符串（`closeColor` 是 `inactiveColor` 的别名，两者同时设置时 `inactiveColor` 优先）；`errorMessage` 存在时轨道与拇指使用 danger 样式并渲染错误文本（此时自定义颜色不覆盖错误样式）；`buttonElevation` 默认 `true`（映射到 2 级阴影）；`loadingColor` 设置加载旋转器颜色。',
        '`beforeChange(nextChecked)` 在提交切换前同步或异步调用，返回 `false` 或 Promise 解析为 `false` 会取消切换（等待期间进入 pending 加载态）；`lazyChange` 默认 `false`，为 `true` 时延迟内部状态更新直到 `beforeChange` 确认或父级受控更新；若同时没有 `beforeChange`，则只调用 `onCheckedChange` 而不改变内部状态。',
        '`loading` 默认 `false`：在拇指内显示内联 SVG 旋转器并阻止切换（根元素带 `data-loading` 与 `aria-busy`）；`disabled`、`readOnly`、`required` 默认 `false`；`name` 为表单字段名，`value` 为选中时提交的字符串值，`id` 应用于按钮，`aria-label` / `aria-labelledby` 提供无障碍名称；根元素带 `data-variant` 与 `data-invalid`。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`；加载态期间也会被视为禁用并阻止切换。`classNames` 支持 `root` / `track` / `ripple` / `thumb`；`ref` 指向渲染的 `<button>`；其余属性透传到按钮。',
      ],
      examples: [
        {
          title: '受控切换、异步 beforeChange 与 lazyChange',
          code: `import { useState } from 'react'
import { Switch } from '@clencat/varlet-react'

export default function SwitchControlledExample() {
  const [enabled, setEnabled] = useState(false)
  const [status, setStatus] = useState('')
  const [lazyValue, setLazyValue] = useState(false)

  async function handleBeforeChange(nextChecked: boolean): Promise<boolean> {
    setStatus('正在提交 ' + String(nextChecked))
    await new Promise((resolve) => setTimeout(resolve, 500))
    if (nextChecked === false) {
      setStatus('不允许关闭')
      return false
    }
    setStatus('已开启')
    return true
  }

  return (
    <div className="flex flex-col gap-4">
      <Switch
        checked={enabled}
        onCheckedChange={setEnabled}
        beforeChange={handleBeforeChange}
        aria-label="启用通知"
      />
      <span className="text-sm text-on-surface-variant">{status}</span>
      <Switch
        checked={lazyValue}
        onCheckedChange={setLazyValue}
        lazyChange
        aria-label="异步切换"
      />
      <Switch
        defaultChecked
        onCheckedChange={(next) => console.log('checked', next)}
        aria-label="非受控切换"
      />
    </div>
  )
}`,
        },
        {
          title: 'classic / md3 变体、尺寸与自定义颜色',
          code: `import { Switch } from '@clencat/varlet-react'

export default function SwitchVariantsExample() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Switch defaultChecked variant="classic" aria-label="classic 默认" />
        <Switch defaultChecked variant="classic" size="small" color="success" aria-label="classic 小号" />
        <Switch defaultChecked variant="classic" size="large" color="warning" aria-label="classic 大号" />
      </div>
      <div className="flex items-center gap-4">
        <Switch defaultChecked variant="md3" aria-label="md3 默认" />
        <Switch defaultChecked variant="md3" color="info" aria-label="md3 信息色" />
        <Switch defaultChecked variant="md3" color="danger" aria-label="md3 危险色" />
      </div>
      <div className="flex items-center gap-4">
        <Switch
          defaultChecked
          activeColor="#7c3aed"
          inactiveColor="#94a3b8"
          aria-label="自定义颜色"
        />
        <Switch
          defaultChecked={false}
          closeColor="#f97316"
          buttonElevation={false}
          aria-label="别名颜色"
        />
      </div>
    </div>
  )
}`,
        },
        {
          title: '加载、错误、禁用与只读状态',
          code: `import { Form, Switch } from '@clencat/varlet-react'

export default function SwitchStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Switch defaultChecked loading loadingColor="#ffffff" aria-label="加载中" />
      <Switch defaultChecked errorMessage="必须开启此选项" aria-label="错误状态" />
      <Switch disabled aria-label="禁用" />
      <Switch readOnly defaultChecked aria-label="只读" />
      <Switch required name="notifications" value="on" aria-label="必填开关" />
      <div className="flex items-center gap-4">
        <Form disabled>
          <Switch defaultChecked aria-label="表单禁用继承" />
        </Form>
        <Form readOnly>
          <Switch defaultChecked aria-label="表单只读继承" />
        </Form>
      </div>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Switch` is a Material Design 3 toggle built on `@base-ui/react/switch`. It defaults to the `classic` thin-track silhouette with a raised thumb and also supports the full MD3 capsule `md3` variant, with ripple feedback, a loading spinner, and async change guards.',
      notes: [
        '`variant` accepts `"classic"` / `"md3"` (both source and `.d.ts` confirm the default is `"classic"`; `"md3"` is the full capsule style). `checked` / `defaultChecked` (default `false`) / `onCheckedChange(checked: boolean)`. `color` accepts `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` (default `"primary"`). `size` accepts `"small"` / `"normal"` / `"large"` (default `"normal"`).',
        '`activeColor` and `inactiveColor` accept any CSS color string (`closeColor` is an alias for `inactiveColor`; `inactiveColor` wins when both are set). When `errorMessage` is present, the track and thumb use danger styling and the message renders below (custom colors do not override the error styling in that case). `buttonElevation` defaults to `true` (maps to level 2 shadow). `loadingColor` colors the loading spinner.',
        '`beforeChange(nextChecked)` runs sync or async before committing a toggle; returning `false` or a Promise resolving to `false` cancels it (the control enters a pending loading state while awaiting). `lazyChange` defaults to `false`; when `true`, internal state updates wait for `beforeChange` confirmation or a controlled parent. When `lazyChange` is `true` without `beforeChange`, `onCheckedChange` fires without mutating internal state.',
        '`loading` defaults to `false`: it renders an inline SVG spinner in the thumb and blocks toggling (root gets `data-loading` and `aria-busy`). `disabled`, `readOnly`, and `required` default to `false`. `name` is the form field name, `value` is the string submitted when checked, `id` applies to the button, and `aria-label` / `aria-labelledby` provide accessible naming. The root exposes `data-variant` and `data-invalid`.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`; loading also makes the control non-interactive. `classNames` supports `root` / `track` / `ripple` / `thumb`. `ref` points to the rendered `<button>`, and remaining attributes are forwarded to it.',
      ],
      examples: [
        {
          title: 'Controlled Toggle, Async beforeChange, and lazyChange',
          code: `import { useState } from 'react'
import { Switch } from '@clencat/varlet-react'

export default function SwitchControlledExample() {
  const [enabled, setEnabled] = useState(false)
  const [status, setStatus] = useState('')
  const [lazyValue, setLazyValue] = useState(false)

  async function handleBeforeChange(nextChecked: boolean): Promise<boolean> {
    setStatus('Submitting ' + String(nextChecked))
    await new Promise((resolve) => setTimeout(resolve, 500))
    if (nextChecked === false) {
      setStatus('Turning off is not allowed')
      return false
    }
    setStatus('Enabled')
    return true
  }

  return (
    <div className="flex flex-col gap-4">
      <Switch
        checked={enabled}
        onCheckedChange={setEnabled}
        beforeChange={handleBeforeChange}
        aria-label="Enable notifications"
      />
      <span className="text-sm text-on-surface-variant">{status}</span>
      <Switch
        checked={lazyValue}
        onCheckedChange={setLazyValue}
        lazyChange
        aria-label="Lazy toggle"
      />
      <Switch
        defaultChecked
        onCheckedChange={(next) => console.log('checked', next)}
        aria-label="Uncontrolled toggle"
      />
    </div>
  )
}`,
        },
        {
          title: 'classic / md3 Variants, Sizes, and Custom Colors',
          code: `import { Switch } from '@clencat/varlet-react'

export default function SwitchVariantsExample() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Switch defaultChecked variant="classic" aria-label="classic default" />
        <Switch defaultChecked variant="classic" size="small" color="success" aria-label="classic small" />
        <Switch defaultChecked variant="classic" size="large" color="warning" aria-label="classic large" />
      </div>
      <div className="flex items-center gap-4">
        <Switch defaultChecked variant="md3" aria-label="md3 default" />
        <Switch defaultChecked variant="md3" color="info" aria-label="md3 info" />
        <Switch defaultChecked variant="md3" color="danger" aria-label="md3 danger" />
      </div>
      <div className="flex items-center gap-4">
        <Switch
          defaultChecked
          activeColor="#7c3aed"
          inactiveColor="#94a3b8"
          aria-label="Custom colors"
        />
        <Switch
          defaultChecked={false}
          closeColor="#f97316"
          buttonElevation={false}
          aria-label="Alias color"
        />
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Loading, Error, Disabled, and ReadOnly States',
          code: `import { Form, Switch } from '@clencat/varlet-react'

export default function SwitchStatesExample() {
  return (
    <div className="flex flex-col gap-4">
      <Switch defaultChecked loading loadingColor="#ffffff" aria-label="Loading" />
      <Switch defaultChecked errorMessage="This option must be enabled" aria-label="Error state" />
      <Switch disabled aria-label="Disabled" />
      <Switch readOnly defaultChecked aria-label="ReadOnly" />
      <Switch required name="notifications" value="on" aria-label="Required switch" />
      <div className="flex items-center gap-4">
        <Form disabled>
          <Switch defaultChecked aria-label="Inherited form disabled" />
        </Form>
        <Form readOnly>
          <Switch defaultChecked aria-label="Inherited form readOnly" />
        </Form>
      </div>
    </div>
  )
}`,
        },
      ],
    },
  },
  slider: {
    title: 'Slider',
    zh: {
      summary:
        '`Slider` 是基于 `@base-ui/react/slider` 的 Material Design 3 滑块，支持单值与范围（多拇指）、水平/垂直方向、语义色、悬浮值气泡与环境格式化。',
      notes: [
        '`value` / `defaultValue` 为 `number`（单拇指）或 `readonly number[]`（范围滑块，数组长度决定拇指数量）；`onValueChange(value: number | readonly number[])` 在拖动过程中持续触发，`onValueCommitted(value)` 在值提交时触发，`onStart()` 在指针/拖动开始时触发。',
        '`min` 默认 `0`，`max` 默认 `100`，`step` 默认 `1`；`color` 可选 `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`，默认 `"primary"`；`direction` 可选 `"horizontal"` / `"vertical"`，默认 `"horizontal"`（垂直模式需给父容器显式高度）。',
        '`labelVisible` 控制悬浮值气泡：`"never"` 从不显示、`"normal"`（默认）在悬停/聚焦/拖动时显示、`"always"` 始终显示；`formatLabel(value)` 自定义气泡内容（返回 `ReactNode`）；`aria-label` 应用于单拇指输入或作为回退。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`；只读态设置 `aria-readonly` 与 `data-readonly` 并取消值变更，禁用态传递给底层滑块。`name` 用于表单提交。',
        '`classNames` 支持 `root` / `control` / `track` / `indicator` / `thumb` / `label`；`ref` 指向根 `<div>`；其余属性透传到根元素（已省略原生 `value` / `defaultValue` / `onChange` / `color` / `dir`）。',
      ],
      examples: [
        {
          title: '受控单值、范围与标签格式化',
          code: `import { useState } from 'react'
import { Slider } from '@clencat/varlet-react'

export default function SliderBasicExample() {
  const [volume, setVolume] = useState(50)
  const [range, setRange] = useState<readonly number[]>([20, 70])
  const [committed, setCommitted] = useState('')

  return (
    <div className="flex flex-col gap-8">
      <Slider
        value={volume}
        onValueChange={(next) => {
          if (typeof next === 'number') setVolume(next)
        }}
        onValueCommitted={(next) => {
          if (typeof next === 'number') setCommitted(String(next))
        }}
        onStart={() => setCommitted('开始拖动')}
        min={0}
        max={100}
        step={5}
        labelVisible="always"
        formatLabel={(value) => value + '%'}
        aria-label="音量"
      />
      <Slider
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange([...next])
        }}
        min={0}
        max={100}
        step={10}
        color="success"
        labelVisible="always"
        aria-label="价格区间"
      />
      <Slider defaultValue={35} color="warning" labelVisible="never" aria-label="隐藏标签" />
      <span className="text-sm text-on-surface-variant">
        音量: {volume}，范围: {range.join(' - ')}，状态: {committed}
      </span>
    </div>
  )
}`,
        },
        {
          title: '垂直方向、颜色与禁用/只读',
          code: `import { Slider } from '@clencat/varlet-react'

export default function SliderVerticalExample() {
  return (
    <div className="flex items-center justify-around py-4">
      <div className="h-[220px]">
        <Slider
          direction="vertical"
          defaultValue={45}
          color="primary"
          labelVisible="always"
          aria-label="主音量"
        />
      </div>
      <div className="h-[220px]">
        <Slider
          direction="vertical"
          defaultValue={65}
          color="info"
          step={5}
          aria-label="信息色"
        />
      </div>
      <div className="h-[220px]">
        <Slider direction="vertical" defaultValue={30} color="danger" disabled aria-label="禁用" />
      </div>
      <div className="h-[220px]">
        <Slider direction="vertical" defaultValue={30} color="warning" readOnly aria-label="只读" />
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Form 上下文继承与受控范围更新',
          code: `import { useState } from 'react'
import { Form, Slider } from '@clencat/varlet-react'

export default function SliderFormContextExample() {
  const [value, setValue] = useState<number>(40)

  return (
    <div className="flex flex-col gap-8">
      <Slider
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'number') setValue(next)
        }}
        labelVisible="always"
        formatLabel={(current) => String(current) + 'px'}
        aria-label="尺寸"
      />
      <Form disabled>
        <Slider defaultValue={55} aria-label="表单禁用" />
      </Form>
      <Form readOnly>
        <Slider defaultValue={55} aria-label="表单只读" />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Slider` is a Material Design 3 slider built on `@base-ui/react/slider`, supporting single-value and range (multi-thumb) modes, horizontal and vertical directions, semantic colors, floating value bubbles, and custom label formatting.',
      notes: [
        '`value` / `defaultValue` accept `number` (single thumb) or `readonly number[]` (range slider; array length determines the number of thumbs). `onValueChange(value: number | readonly number[])` fires continuously while dragging, `onValueCommitted(value)` fires when the value is committed, and `onStart()` fires when a pointer/drag gesture starts.',
        '`min` defaults to `0`, `max` to `100`, and `step` to `1`. `color` accepts `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"` (default `"primary"`). `direction` accepts `"horizontal"` / `"vertical"` (default `"horizontal"`; vertical mode needs an explicit parent height).',
        '`labelVisible` controls the floating value bubble: `"never"` never shows it, `"normal"` (default) shows it on hover/focus/drag, and `"always"` always shows it. `formatLabel(value)` customizes the bubble content (returns `ReactNode`). `aria-label` labels single-thumb inputs or acts as a fallback.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. Read-only sets `aria-readonly` and `data-readonly` and cancels value changes; disabled is passed to the underlying slider. `name` is used for form submission.',
        '`classNames` supports `root` / `control` / `track` / `indicator` / `thumb` / `label`. `ref` points to the root `<div>`, and remaining attributes are forwarded to it (native `value` / `defaultValue` / `onChange` / `color` / `dir` are omitted).',
      ],
      examples: [
        {
          title: 'Controlled Single Value, Range, and Label Formatting',
          code: `import { useState } from 'react'
import { Slider } from '@clencat/varlet-react'

export default function SliderBasicExample() {
  const [volume, setVolume] = useState(50)
  const [range, setRange] = useState<readonly number[]>([20, 70])
  const [committed, setCommitted] = useState('')

  return (
    <div className="flex flex-col gap-8">
      <Slider
        value={volume}
        onValueChange={(next) => {
          if (typeof next === 'number') setVolume(next)
        }}
        onValueCommitted={(next) => {
          if (typeof next === 'number') setCommitted(String(next))
        }}
        onStart={() => setCommitted('Drag started')}
        min={0}
        max={100}
        step={5}
        labelVisible="always"
        formatLabel={(value) => value + '%'}
        aria-label="Volume"
      />
      <Slider
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange([...next])
        }}
        min={0}
        max={100}
        step={10}
        color="success"
        labelVisible="always"
        aria-label="Price range"
      />
      <Slider defaultValue={35} color="warning" labelVisible="never" aria-label="Hidden label" />
      <span className="text-sm text-on-surface-variant">
        Volume: {volume}, range: {range.join(' - ')}, status: {committed}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Vertical Direction, Colors, and Disabled/ReadOnly',
          code: `import { Slider } from '@clencat/varlet-react'

export default function SliderVerticalExample() {
  return (
    <div className="flex items-center justify-around py-4">
      <div className="h-[220px]">
        <Slider
          direction="vertical"
          defaultValue={45}
          color="primary"
          labelVisible="always"
          aria-label="Main volume"
        />
      </div>
      <div className="h-[220px]">
        <Slider
          direction="vertical"
          defaultValue={65}
          color="info"
          step={5}
          aria-label="Info color"
        />
      </div>
      <div className="h-[220px]">
        <Slider direction="vertical" defaultValue={30} color="danger" disabled aria-label="Disabled" />
      </div>
      <div className="h-[220px]">
        <Slider direction="vertical" defaultValue={30} color="warning" readOnly aria-label="ReadOnly" />
      </div>
    </div>
  )
}`,
        },
        {
          title: 'Inherited Form Context and Controlled Range Updates',
          code: `import { useState } from 'react'
import { Form, Slider } from '@clencat/varlet-react'

export default function SliderFormContextExample() {
  const [value, setValue] = useState<number>(40)

  return (
    <div className="flex flex-col gap-8">
      <Slider
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'number') setValue(next)
        }}
        labelVisible="always"
        formatLabel={(current) => String(current) + 'px'}
        aria-label="Size"
      />
      <Form disabled>
        <Slider defaultValue={55} aria-label="Form disabled" />
      </Form>
      <Form readOnly>
        <Slider defaultValue={55} aria-label="Form readOnly" />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
  },
  rate: {
    title: 'Rate',
    zh: {
      summary:
        '`Rate` 是可访问的评分组件，内置内联 MD3 星形 SVG，支持半星精度、可清除、自定义图标/颜色/尺寸/间距，以及方向键、`Home`、`End` 键盘操作。',
      notes: [
        '`count` 默认 `5`；`value` / `defaultValue`（默认 `0`）/ `onValueChange(value: number)`；`half` 默认 `false`（开启后步进为 `0.5`，按指针在星形左半/右半判定）；`clearable` 默认 `false`（再次点击当前已选值会重置为 `0`）。',
        '`color` 接受 `RateSemanticColor`（`"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`，默认 `"primary"`）或任意 CSS 颜色字符串；`emptyColor` 为未选中图标 CSS 颜色；`disabledColor` 为禁用时所有图标的 CSS 颜色；`size` 默认 `24`（数字 px 或 CSS 尺寸）；`gap` 默认 `4`（数字 px 或 CSS 尺寸）。',
        '`icon` / `emptyIcon` / `halfIcon` 为 `ReactNode`：默认使用内联 MD3 实心/描边星形 SVG；`halfIcon` 省略时用左半裁剪的实心图标叠加在空图标上实现半星；`disabled`、`readOnly` 默认 `false`。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`（组件无 `name` 属性，表单值由外部状态与 `Field` 的 `value`/`rules` 管理）。只读时禁止修改但保持可读，交互取消时图标仍可正常显示。',
        '无障碍：根元素 `role="slider"`，带 `aria-valuemin` / `aria-valuemax` / `aria-valuenow`、`aria-label`（默认 `"Rate"`）、`aria-disabled` / `aria-readonly`、`data-disabled` / `data-readonly`，每个星形项带 `data-state="full" | "half" | "empty"`；键盘支持 `ArrowLeft`/`ArrowDown` 减少、`ArrowRight`/`ArrowUp` 增加、`Home` 归零、`End` 设为 `count`。`classNames` 支持 `root` / `item` / `icon`；`ref` 指向根 `<div>`。',
      ],
      examples: [
        {
          title: '基础评分、半星与可清除',
          code: `import { useState } from 'react'
import { Rate } from '@clencat/varlet-react'

export default function RateBasicExample() {
  const [score, setScore] = useState(3)
  const [halfScore, setHalfScore] = useState(3.5)
  const [clearScore, setClearScore] = useState(4)

  return (
    <div className="flex flex-col gap-4">
      <Rate value={score} onValueChange={setScore} aria-label="基础评分" />
      <Rate count={8} half value={halfScore} onValueChange={setHalfScore} aria-label="半星评分" />
      <Rate half clearable value={clearScore} onValueChange={setClearScore} aria-label="可清除评分" />
      <span className="text-sm text-on-surface-variant">
        评分: {score}，半星: {halfScore}，可清除: {clearScore}
      </span>
    </div>
  )
}`,
        },
        {
          title: '自定义图标、颜色、尺寸与间距',
          code: `import { Rate } from '@clencat/varlet-react'

export default function RateCustomExample() {
  return (
    <div className="flex flex-col gap-5">
      <Rate
        defaultValue={3}
        color="danger"
        emptyColor="var(--color-danger)"
        icon={<span>♥</span>}
        emptyIcon={<span>♡</span>}
        aria-label="爱心评分"
      />
      <Rate
        count={10}
        defaultValue={7}
        color="#7c3aed"
        size={28}
        gap={8}
        aria-label="十分制评分"
      />
      <Rate
        defaultValue={2.5}
        half
        color="warning"
        emptyColor="var(--color-outline)"
        halfIcon={<span>★</span>}
        size="1.75rem"
        gap="0.5rem"
        aria-label="自定义半星"
      />
    </div>
  )
}`,
        },
        {
          title: '禁用、只读、颜色与 Form 上下文',
          code: `import { Form, Rate } from '@clencat/varlet-react'

export default function RateStatesExample() {
  return (
    <div className="flex flex-col gap-5">
      <Rate defaultValue={4} disabled disabledColor="var(--color-text-disabled)" aria-label="禁用评分" />
      <Rate defaultValue={4} readOnly aria-label="只读评分" />
      <Rate defaultValue={3} color="success" classNames={{ item: 'mx-0.5' }} aria-label="成功色评分" />
      <Form disabled>
        <Rate defaultValue={3} aria-label="表单禁用继承" />
      </Form>
      <Form readOnly>
        <Rate defaultValue={3} aria-label="表单只读继承" />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Rate` is an accessible rating component with built-in inline MD3 star SVGs, half-star precision, clearable selection, custom icons/colors/sizes/gap, and keyboard support for arrow keys, `Home`, and `End`.',
      notes: [
        '`count` defaults to `5`. `value` / `defaultValue` (default `0`) / `onValueChange(value: number)`. `half` defaults to `false` (when enabled, steps are `0.5` and pointer position in the left/right half of a star decides the value). `clearable` defaults to `false` (clicking the currently selected value resets it to `0`).',
        '`color` accepts `RateSemanticColor` (`"default"` / `"primary"` / `"info"` / `"success"` / `"warning"` / `"danger"`, default `"primary"`) or any CSS color string. `emptyColor` is the CSS color of empty icons, and `disabledColor` is the CSS color of all icons while disabled. `size` defaults to `24` (number in px or CSS size), and `gap` defaults to `4` (number in px or CSS size).',
        '`icon` / `emptyIcon` / `halfIcon` accept `ReactNode`; the defaults are inline MD3 filled/outline star SVGs. When `halfIcon` is omitted, the filled icon is clipped to the left half over the empty icon for half states. `disabled` and `readOnly` default to `false`.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()` (the component has no `name` prop; form values are managed externally through `Field` `value`/`rules`). Read-only prevents changes while remaining readable, and icons remain visible when interaction is cancelled.',
        'Accessibility: the root has `role="slider"` with `aria-valuemin` / `aria-valuemax` / `aria-valuenow`, `aria-label` (default `"Rate"`), `aria-disabled` / `aria-readonly`, and `data-disabled` / `data-readonly`. Each star item exposes `data-state="full" | "half" | "empty"`. Keyboard support: `ArrowLeft`/`ArrowDown` decreases, `ArrowRight`/`ArrowUp` increases, `Home` resets to 0, and `End` sets it to `count`. `classNames` supports `root` / `item` / `icon`; `ref` points to the root `<div>`.',
      ],
      examples: [
        {
          title: 'Basic Rating, Half Stars, and Clearable',
          code: `import { useState } from 'react'
import { Rate } from '@clencat/varlet-react'

export default function RateBasicExample() {
  const [score, setScore] = useState(3)
  const [halfScore, setHalfScore] = useState(3.5)
  const [clearScore, setClearScore] = useState(4)

  return (
    <div className="flex flex-col gap-4">
      <Rate value={score} onValueChange={setScore} aria-label="Basic rating" />
      <Rate count={8} half value={halfScore} onValueChange={setHalfScore} aria-label="Half-star rating" />
      <Rate half clearable value={clearScore} onValueChange={setClearScore} aria-label="Clearable rating" />
      <span className="text-sm text-on-surface-variant">
        Score: {score}, half: {halfScore}, clearable: {clearScore}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Custom Icons, Colors, Size, and Gap',
          code: `import { Rate } from '@clencat/varlet-react'

export default function RateCustomExample() {
  return (
    <div className="flex flex-col gap-5">
      <Rate
        defaultValue={3}
        color="danger"
        emptyColor="var(--color-danger)"
        icon={<span>♥</span>}
        emptyIcon={<span>♡</span>}
        aria-label="Heart rating"
      />
      <Rate
        count={10}
        defaultValue={7}
        color="#7c3aed"
        size={28}
        gap={8}
        aria-label="Ten point rating"
      />
      <Rate
        defaultValue={2.5}
        half
        color="warning"
        emptyColor="var(--color-outline)"
        halfIcon={<span>★</span>}
        size="1.75rem"
        gap="0.5rem"
        aria-label="Custom half star"
      />
    </div>
  )
}`,
        },
        {
          title: 'Disabled, ReadOnly, Colors, and Form Context',
          code: `import { Form, Rate } from '@clencat/varlet-react'

export default function RateStatesExample() {
  return (
    <div className="flex flex-col gap-5">
      <Rate defaultValue={4} disabled disabledColor="var(--color-text-disabled)" aria-label="Disabled rating" />
      <Rate defaultValue={4} readOnly aria-label="ReadOnly rating" />
      <Rate defaultValue={3} color="success" classNames={{ item: 'mx-0.5' }} aria-label="Success color rating" />
      <Form disabled>
        <Rate defaultValue={3} aria-label="Inherited form disabled" />
      </Form>
      <Form readOnly>
        <Rate defaultValue={3} aria-label="Inherited form readOnly" />
      </Form>
    </div>
  )
}`,
        },
      ],
    },
  },
  uploader: {
    title: 'Uploader',
    zh: {
      summary:
        '`Uploader` 是 Material Design 3 缩略图网格文件上传组件，支持拖放区域、多选、`UploaderFile` 预览与状态徽标、`maxSize` 字节大小校验、`maxLength` 数量上限、多种文件解析模式、上传前/后钩子与命令式预览关闭句柄。',
      notes: [
        '`UploaderFile` 字段：`id?: string`（新选择文件自动生成）、`file?: File`（浏览器原始文件）、`name?: string`、`url?: string`（data URL / object URL / 远程 URL 预览）、`cover?: string`（非图片文件的自定义封面）、`type?: string`（MIME 类型）、`state?: "loading" | "success" | "error"`（缩略图状态徽标）、`progress?: number`（`0` 到 `100` 的上传进度）、`fit?: "fill" | "contain" | "cover" | "none" | "scale-down"`（缩略图 `object-fit`）、`message?: string`（状态旁文案）。',
        '`files?: readonly UploaderFile[]`（受控）/ `defaultFiles`（默认 `[]`）/ `onFilesChange(files: UploaderFile[])`；`UploaderHandle` 通过 `actionsRef` 传入，仅暴露 `closePreview()` 用于关闭由上传器打开的图片预览浮层；`ref` 指向根 `<div>`。',
        '`accept` 传给原生 `<input type="file">`；`multiple` 默认 `false`；`maxSize` 为单文件最大字节数，超过的文件触发 `onOversize(file)` 并被排除；`maxLength` 为文件总数上限，选中的多余文件会被截断，达到上限时上传触发器隐藏（`showTrigger = !reachedMaxLength`）；大小与数量校验在 `onBeforeFilter` 之后、`resolveType`/`onBeforeRead` 之前执行。',
        '`resolveType` 控制选中文件如何解析为 `UploaderFile`：`"default"`（默认）同步生成 object URL 作为 `url` 预览（卸载或移除时自动回收）；`"file"` 仅保留原始 `file` 而不生成 `url`/`cover`；`"data-url"` 异步读取为 Base64 data URL 并写入 `url`（图片同时写入 `cover`）。',
        '`variant` 可选 `"standard"` / `"outlined"` / `"filled"`，默认 `"standard"`；`preview` 默认 `true`；`hideList` 默认 `false`；`preventDefaultPreview` 默认 `false`；`elevation` 默认 `true`（`standard` 下映射到 2 级阴影）；`ripple` 默认 `true`；`removable` 默认 `true`；`dropzone` 默认 `false`；`capture` 为 `"user" | "environment"`；`uploadText?: ReactNode` 为触发区提示文案；`children` 自定义触发器内容（仅在 `dropzone` 为 `false` 时使用）。',
        '回调顺序与语义：`onBeforeFilter(files)` 在大小/数量校验前同步或异步过滤/转换 `UploaderFile[]`；`onBeforeRead(file)` 在每个已解析文件追加前调用，返回 `false`（或 Promise 解析为 `false`）跳过该文件；`onAfterRead(files)` 在有效文件读取并追加后触发；`onOversize(file)` 针对超过 `maxSize` 的文件；`onBeforeRemove(file, index)` 返回 `false` 可取消移除（支持异步）；`onRemove(file, index)`、`onClickFile(file, index)`、`onPreview(file, index)`、`onClickAction(chooseFile, event)`（调用 `chooseFile()` 打开原生文件选择器）。',
        '`disabled` 与 `readOnly` 通过 `useFormContext()` 继承父级 `<Form>` 的 `disabled` / `readOnly`：`readOnly` 禁止添加/移除但保留预览点击，`disabled` 连同预览点击一起禁用。`classNames` 支持 `root` / `grid` / `item` / `thumbnail` / `removeButton` / `trigger` / `status`；其余根元素属性透传。',
      ],
      examples: [
        {
          title: '受控文件列表、多选与数量上限',
          code: `import { useState } from 'react'
import { Uploader } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'

const initialFiles: UploaderFile[] = [
  {
    id: 'doc-1',
    name: 'report.pdf',
    type: 'application/pdf',
    state: 'success',
    message: '已上传',
  },
  {
    id: 'img-1',
    name: 'cover.svg',
    type: 'image/svg+xml',
    url: 'https://example.com/cover.svg',
    state: 'success',
  },
]

export default function UploaderBasicExample() {
  const [files, setFiles] = useState<UploaderFile[]>(initialFiles)
  const [removed, setRemoved] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Uploader
        variant="outlined"
        multiple
        maxLength={4}
        accept="image/*,.pdf"
        files={files}
        onFilesChange={setFiles}
        removable
        preview
        uploadText="上传文件"
        onRemove={(file, index) => setRemoved('已移除 ' + String(file.name) + ' (#' + String(index) + ')')}
      />
      <span className="text-sm text-on-surface-variant">
        文件数: {files.length} / 4，{removed}
      </span>
    </div>
  )
}`,
        },
        {
          title: '拖放区域、maxSize、onBeforeRead 与 onAfterRead',
          code: `import { useState } from 'react'
import { Uploader } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'

export default function UploaderDropzoneExample() {
  const [files, setFiles] = useState<UploaderFile[]>([])
  const [log, setLog] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Uploader
        dropzone
        multiple
        maxSize={500 * 1024}
        maxLength={3}
        files={files}
        onFilesChange={setFiles}
        uploadText="点击或拖拽文件到此处"
        onBeforeFilter={(selected) => selected.filter((item) => item.name !== 'skip.txt')}
        onBeforeRead={(file) => {
          if (file.name === 'blocked.txt') {
            setLog('已跳过 ' + String(file.name))
            return false
          }
          return true
        }}
        onAfterRead={(accepted) => setLog('已添加 ' + String(accepted.length) + ' 个文件')}
        onOversize={(file) => setLog('文件过大: ' + String(file.name))}
        onBeforeRemove={(file) => file.name !== 'locked.txt'}
        onClickFile={(file, index) => setLog('点击 ' + String(file.name) + ' #' + String(index))}
      />
      {log ? <span className="text-sm text-on-surface-variant">{log}</span> : null}
    </div>
  )
}`,
        },
        {
          title: 'resolveType、UploaderHandle 与自定义触发器',
          code: `import { useRef, useState } from 'react'
import { Button, Uploader } from '@clencat/varlet-react'
import type { UploaderFile, UploaderHandle } from '@clencat/varlet-react'

export default function UploaderHandleExample() {
  const actionsRef = useRef<UploaderHandle>(null)
  const [files, setFiles] = useState<UploaderFile[]>([])
  const [previewing, setPreviewing] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Uploader
        actionsRef={actionsRef}
        resolveType="data-url"
        variant="filled"
        multiple
        files={files}
        onFilesChange={setFiles}
        onPreview={(file, index) => setPreviewing('预览 ' + String(file.name) + ' #' + String(index))}
        onRemove={(file) => setPreviewing('移除 ' + String(file.name))}
        onClickAction={(chooseFile) => {
          setPreviewing('打开文件选择器')
          chooseFile()
        }}
        uploadText="上传图片"
        classNames={{ trigger: 'rounded-shape-lg' }}
      >
        <span className="text-sm">自定义上传触发器</span>
      </Uploader>
      <Button
        type="button"
        variant="outlined"
        onClick={() => actionsRef.current?.closePreview()}
      >
        关闭图片预览
      </Button>
      <Uploader
        variant="standard"
        dropzone={false}
        disabled
        defaultFiles={[
          {
            id: 'state-1',
            name: 'loading.png',
            url: 'https://example.com/loading.png',
            state: 'loading',
            progress: 60,
            fit: 'cover',
          },
        ]}
        uploadText="禁用上传"
      />
      {previewing ? <span className="text-sm text-on-surface-variant">{previewing}</span> : null}
    </div>
  )
}`,
        },
      ],
    },
    en: {
      summary:
        '`Uploader` is a Material Design 3 thumbnail-grid file uploader with a drag-and-drop zone, multiple selection, `UploaderFile` previews and status badges, `maxSize` byte validation, `maxLength` count limits, multiple resolution modes, before/after hooks, and an imperative preview-close handle.',
      notes: [
        '`UploaderFile` fields: `id?: string` (auto-generated for newly picked files), `file?: File` (raw browser file), `name?: string`, `url?: string` (data URL / object URL / remote URL preview), `cover?: string` (custom cover for non-image files), `type?: string` (MIME type), `state?: "loading" | "success" | "error"` (thumbnail status badge), `progress?: number` (upload progress `0` to `100`), `fit?: "fill" | "contain" | "cover" | "none" | "scale-down"` (thumbnail `object-fit`), and `message?: string` (text beside the status icon).',
        '`files?: readonly UploaderFile[]` (controlled) / `defaultFiles` (default `[]`) / `onFilesChange(files: UploaderFile[])`. `UploaderHandle` is passed via `actionsRef` and only exposes `closePreview()`, which closes the image preview overlay opened by the uploader. `ref` points to the root `<div>`.',
        '`accept` is passed to the native `<input type="file">`. `multiple` defaults to `false`. `maxSize` is the maximum file size in bytes; oversized files fire `onOversize(file)` and are excluded. `maxLength` is the maximum total file count; extra selected files are truncated and the upload trigger is hidden once the limit is reached (`showTrigger = !reachedMaxLength`). Size and count checks run after `onBeforeFilter` and before `resolveType` / `onBeforeRead`.',
        '`resolveType` controls how selected files resolve into `UploaderFile`: `"default"` (default) synchronously creates an object URL as `url` for preview (revoked on unmount/removal); `"file"` keeps only the raw `file` without generating `url`/`cover`; `"data-url"` asynchronously reads each file as a Base64 data URL into `url` (and also sets `cover` for images).',
        '`variant` accepts `"standard"` / `"outlined"` / `"filled"` (default `"standard"`). `preview` defaults to `true`; `hideList` defaults to `false`; `preventDefaultPreview` defaults to `false`; `elevation` defaults to `true` (maps to level 2 shadow in `standard`); `ripple` defaults to `true`; `removable` defaults to `true`; `dropzone` defaults to `false`; `capture` is `"user" | "environment"`; `uploadText?: ReactNode` is the helper label inside the trigger; `children` provides custom trigger content (used only when `dropzone` is `false`).',
        'Callback order and semantics: `onBeforeFilter(files)` filters/transforms the `UploaderFile[]` before size/count validation (sync or async). `onBeforeRead(file)` runs before each resolved file is appended and returning `false` (or a Promise resolving to `false`) skips it. `onAfterRead(files)` fires after valid files have been read and appended. `onOversize(file)` fires for each file exceeding `maxSize`. `onBeforeRemove(file, index)` returning `false` cancels removal (async supported). `onRemove(file, index)`, `onClickFile(file, index)`, `onPreview(file, index)`, and `onClickAction(chooseFile, event)` (call `chooseFile()` to open the native file picker) are also available.',
        '`disabled` and `readOnly` are inherited from the parent `<Form>` through `useFormContext()`. `readOnly` blocks adding/removing files while preserving preview clicks; `disabled` also blocks preview clicks. `classNames` supports `root` / `grid` / `item` / `thumbnail` / `removeButton` / `trigger` / `status`. Remaining root attributes are forwarded.',
      ],
      examples: [
        {
          title: 'Controlled File List, Multiple Selection, and Count Limit',
          code: `import { useState } from 'react'
import { Uploader } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'

const initialFiles: UploaderFile[] = [
  {
    id: 'doc-1',
    name: 'report.pdf',
    type: 'application/pdf',
    state: 'success',
    message: 'Uploaded',
  },
  {
    id: 'img-1',
    name: 'cover.svg',
    type: 'image/svg+xml',
    url: 'https://example.com/cover.svg',
    state: 'success',
  },
]

export default function UploaderBasicExample() {
  const [files, setFiles] = useState<UploaderFile[]>(initialFiles)
  const [removed, setRemoved] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Uploader
        variant="outlined"
        multiple
        maxLength={4}
        accept="image/*,.pdf"
        files={files}
        onFilesChange={setFiles}
        removable
        preview
        uploadText="Upload files"
        onRemove={(file, index) => setRemoved('Removed ' + String(file.name) + ' (#' + String(index) + ')')}
      />
      <span className="text-sm text-on-surface-variant">
        Files: {files.length} / 4, {removed}
      </span>
    </div>
  )
}`,
        },
        {
          title: 'Dropzone, maxSize, onBeforeRead, and onAfterRead',
          code: `import { useState } from 'react'
import { Uploader } from '@clencat/varlet-react'
import type { UploaderFile } from '@clencat/varlet-react'

export default function UploaderDropzoneExample() {
  const [files, setFiles] = useState<UploaderFile[]>([])
  const [log, setLog] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Uploader
        dropzone
        multiple
        maxSize={500 * 1024}
        maxLength={3}
        files={files}
        onFilesChange={setFiles}
        uploadText="Click or drop files here"
        onBeforeFilter={(selected) => selected.filter((item) => item.name !== 'skip.txt')}
        onBeforeRead={(file) => {
          if (file.name === 'blocked.txt') {
            setLog('Skipped ' + String(file.name))
            return false
          }
          return true
        }}
        onAfterRead={(accepted) => setLog('Added ' + String(accepted.length) + ' file(s)')}
        onOversize={(file) => setLog('File too large: ' + String(file.name))}
        onBeforeRemove={(file) => file.name !== 'locked.txt'}
        onClickFile={(file, index) => setLog('Clicked ' + String(file.name) + ' #' + String(index))}
      />
      {log ? <span className="text-sm text-on-surface-variant">{log}</span> : null}
    </div>
  )
}`,
        },
        {
          title: 'resolveType, UploaderHandle, and Custom Trigger',
          code: `import { useRef, useState } from 'react'
import { Button, Uploader } from '@clencat/varlet-react'
import type { UploaderFile, UploaderHandle } from '@clencat/varlet-react'

export default function UploaderHandleExample() {
  const actionsRef = useRef<UploaderHandle>(null)
  const [files, setFiles] = useState<UploaderFile[]>([])
  const [previewing, setPreviewing] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <Uploader
        actionsRef={actionsRef}
        resolveType="data-url"
        variant="filled"
        multiple
        files={files}
        onFilesChange={setFiles}
        onPreview={(file, index) => setPreviewing('Preview ' + String(file.name) + ' #' + String(index))}
        onRemove={(file) => setPreviewing('Removed ' + String(file.name))}
        onClickAction={(chooseFile) => {
          setPreviewing('Opening file picker')
          chooseFile()
        }}
        uploadText="Upload images"
        classNames={{ trigger: 'rounded-shape-lg' }}
      >
        <span className="text-sm">Custom upload trigger</span>
      </Uploader>
      <Button
        type="button"
        variant="outlined"
        onClick={() => actionsRef.current?.closePreview()}
      >
        Close image preview
      </Button>
      <Uploader
        variant="standard"
        dropzone={false}
        disabled
        defaultFiles={[
          {
            id: 'state-1',
            name: 'loading.png',
            url: 'https://example.com/loading.png',
            state: 'loading',
            progress: 60,
            fit: 'cover',
          },
        ]}
        uploadText="Disabled uploader"
      />
      {previewing ? <span className="text-sm text-on-surface-variant">{previewing}</span> : null}
    </div>
  )
}`,
        },
      ],
    },
  },
}
