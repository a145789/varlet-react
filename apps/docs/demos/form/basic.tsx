import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Counter,
  Field,
  Form,
  Input,
  Radio,
  RadioGroup,
  Select,
  Slider,
  Switch,
} from 'varlet-react'
import type { FormHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function FormBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [disabled, setDisabled] = useState(false)
  const [readOnly, setReadOnly] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('')
  const [skills, setSkills] = useState<string[]>([])
  const [gender, setGender] = useState<string | number>('male')
  const [likes, setLikes] = useState<string[]>([])
  const [count, setCount] = useState<number | null>(0)
  const [range, setRange] = useState<number>(0)
  const [newsletter, setNewsletter] = useState(true)
  const [accepted, setAccepted] = useState(false)
  const [status, setStatus] = useState('')

  const t = useDemoLocale(
    {
      title: '完整表单示例',
      username: '用户名',
      usernameDesc: '输入 "admin" 可体验异步校验失败',
      usernamePlaceholder: '例如 varlet-dev',
      usernameMin: '至少输入 3 个字符',
      usernameTaken: '用户名 "admin" 已被占用',
      password: '密码',
      passwordPlaceholder: '至少 8 位密码',
      passwordReq: '密码不能为空',
      passwordMin: '密码长度不能少于 8 位',
      role: '角色',
      rolePlaceholder: '请选择角色',
      roleReq: '请选择一个角色',
      frontend: '前端工程师',
      design: '设计工程师',
      fullstack: '全栈工程师',
      skills: '技术栈（多选）',
      skillsPlaceholder: '至少选择 1 项',
      skillsReq: '至少选择一项技术栈',
      gender: '性别',
      male: '男',
      female: '女',
      likes: '兴趣爱好',
      eat: '吃饭',
      sleep: '睡觉',
      play: '玩耍',
      likesReq: '至少选择一项兴趣',
      count: '数量（需大于 10）',
      countReq: '数量必须大于 10',
      range: '评分滑块（需大于 10）',
      rangeReq: '滑块值必须大于 10',
      updates: '订阅产品更新',
      agree: '我同意服务条款',
      agreeReq: '必须同意服务条款',
      controller: '表单控制',
      submit: '提交表单',
      validate: '校验',
      clearErrors: '清空校验',
      reset: '重置表单',
      toggleDisabled: '切换禁用',
      toggleReadonly: '切换只读',
      notSubmitted: '尚未提交',
      passed: '校验通过！',
      failed: '请修正高亮的错误项。',
      submitted: '表单提交成功！',
      cleared: '已清空校验信息。',
      resetDone: '表单已重置。',
    },
    {
      title: 'Complete Form Example',
      username: 'Username',
      usernameDesc: 'Try "admin" to see async validation fail',
      usernamePlaceholder: 'e.g. varlet-dev',
      usernameMin: 'At least 3 characters',
      usernameTaken: 'Username "admin" is already taken',
      password: 'Password',
      passwordPlaceholder: 'Minimum 8 characters',
      passwordReq: 'Password is required',
      passwordMin: 'Password must be at least 8 characters',
      role: 'Role',
      rolePlaceholder: 'Choose your role',
      roleReq: 'Please select a role',
      frontend: 'Frontend Engineer',
      design: 'Design Engineer',
      fullstack: 'Full-Stack Engineer',
      skills: 'Skills (Multiple)',
      skillsPlaceholder: 'Select at least 1 skill',
      skillsReq: 'Please pick at least 1 skill',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      likes: 'Interests',
      eat: 'Eat',
      sleep: 'Sleep',
      play: 'Play',
      likesReq: 'Select at least one interest',
      count: 'Count (must be > 10)',
      countReq: 'Count must be greater than 10',
      range: 'Slider Score (must be > 10)',
      rangeReq: 'Value must be greater than 10',
      updates: 'Product updates',
      agree: 'I agree to the terms of service',
      agreeReq: 'You must accept the terms',
      controller: 'Form Controls',
      submit: 'Submit',
      validate: 'Validate',
      clearErrors: 'Clear Errors',
      reset: 'Reset',
      toggleDisabled: 'Toggle Disabled',
      toggleReadonly: 'Toggle ReadOnly',
      notSubmitted: 'Not submitted yet',
      passed: 'Validation passed!',
      failed: 'Please fix the highlighted errors.',
      submitted: 'Form submitted successfully!',
      cleared: 'Validation cleared.',
      resetDone: 'Form reset.',
    },
  )

  const handleValidate = async (): Promise<void> => {
    const valid = await formRef.current?.validate()
    setStatus(valid ? t.passed : t.failed)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Form
        ref={formRef}
        disabled={disabled}
        readOnly={readOnly}
        className="flex flex-col gap-4"
        onValidationSubmit={(valid) => {
          setStatus(valid ? t.submitted : t.failed)
        }}
      >
        <Field
          name="username"
          label={t.username}
          description={t.usernameDesc}
          value={username}
          required
          rules={[
            (val) => (String(val ?? '').trim().length >= 3 ? true : t.usernameMin),
            async (val) => {
              await new Promise((resolve) => setTimeout(resolve, 250))
              return String(val).trim().toLowerCase() !== 'admin' ? true : t.usernameTaken
            },
          ]}
          onReset={() => setUsername('')}
        >
          <Input
            variant="outlined"
            placeholder={t.usernamePlaceholder}
            value={username}
            onValueChange={setUsername}
            clearable
          />
        </Field>

        <Field
          name="password"
          label={t.password}
          value={password}
          required
          rules={[
            (val) => (String(val ?? '').length > 0 ? true : t.passwordReq),
            (val) => (String(val ?? '').length >= 8 ? true : t.passwordMin),
          ]}
          onReset={() => setPassword('')}
        >
          <Input
            variant="outlined"
            type="password"
            placeholder={t.passwordPlaceholder}
            value={password}
            onValueChange={setPassword}
            clearable
          />
        </Field>

        <Field
          name="role"
          label={t.role}
          value={role}
          required
          rules={(val) => (val ? true : t.roleReq)}
          onReset={() => setRole('')}
        >
          <Select
            variant="outlined"
            placeholder={t.rolePlaceholder}
            options={[
              { label: t.frontend, value: 'frontend' },
              { label: t.design, value: 'design' },
              { label: t.fullstack, value: 'fullstack' },
            ]}
            value={role}
            onValueChange={(next) => {
              if (typeof next === 'string') setRole(next)
            }}
          />
        </Field>

        <Field
          name="skills"
          label={t.skills}
          value={skills}
          required
          rules={(val) => (Array.isArray(val) && val.length >= 1 ? true : t.skillsReq)}
          onReset={() => setSkills([])}
        >
          <Select
            variant="outlined"
            multiple
            clearable
            placeholder={t.skillsPlaceholder}
            options={[
              { label: 'React 19', value: 'react' },
              { label: 'TypeScript', value: 'ts' },
              { label: 'Tailwind CSS', value: 'tw' },
            ]}
            value={skills}
            onValueChange={(next) => {
              if (Array.isArray(next)) setSkills(next)
            }}
          />
        </Field>

        <Field name="gender" label={t.gender} value={gender} onReset={() => setGender('male')}>
          <RadioGroup value={gender} onValueChange={setGender}>
            <Radio value="male">{t.male}</Radio>
            <Radio value="female">{t.female}</Radio>
          </RadioGroup>
        </Field>

        <Field
          name="likes"
          label={t.likes}
          value={likes}
          rules={(val) => (Array.isArray(val) && val.length > 0 ? true : t.likesReq)}
          onReset={() => setLikes([])}
        >
          <CheckboxGroup value={likes} onValueChange={setLikes}>
            <Checkbox value="eat">{t.eat}</Checkbox>
            <Checkbox value="sleep">{t.sleep}</Checkbox>
            <Checkbox value="play">{t.play}</Checkbox>
          </CheckboxGroup>
        </Field>

        <Field
          name="count"
          label={t.count}
          value={count}
          rules={(val) => (Number(val) > 10 ? true : t.countReq)}
          onReset={() => setCount(0)}
        >
          <Counter value={count} onValueChange={setCount} min={0} max={20} />
        </Field>

        <Field
          name="range"
          label={t.range}
          value={range}
          rules={(val) => (Number(val) > 10 ? true : t.rangeReq)}
          onReset={() => setRange(0)}
        >
          <Slider
            value={range}
            onValueChange={(next) => {
              if (typeof next === 'number') setRange(next)
            }}
          />
        </Field>

        <Field
          name="newsletter"
          label={t.updates}
          value={newsletter}
          onReset={() => setNewsletter(true)}
        >
          <Switch checked={newsletter} onCheckedChange={setNewsletter} />
        </Field>

        <Field
          name="accepted"
          value={accepted}
          rules={(val) => (val === true ? true : t.agreeReq)}
          onReset={() => setAccepted(false)}
        >
          <Checkbox checked={accepted} onCheckedChange={setAccepted}>
            {t.agree}
          </Checkbox>
        </Field>

        <h3 className="demo-title">{t.controller}</h3>
        <div className="demo-row">
          <Button type="submit" color="primary">
            {t.submit}
          </Button>
          <Button type="button" variant="tonal" onClick={handleValidate}>
            {t.validate}
          </Button>
          <Button
            type="button"
            variant="outlined"
            onClick={() => {
              formRef.current?.resetValidation()
              setStatus(t.cleared)
            }}
          >
            {t.clearErrors}
          </Button>
          <Button
            type="button"
            variant="text"
            onClick={() => {
              formRef.current?.reset()
              setStatus(t.resetDone)
            }}
          >
            {t.reset}
          </Button>
        </div>
      </Form>

      <div className="demo-row mt-3">
        <Button
          type="button"
          size="small"
          color="info"
          variant={disabled ? 'filled' : 'tonal'}
          onClick={() => setDisabled((prev) => !prev)}
        >
          {t.toggleDisabled}
        </Button>
        <Button
          type="button"
          size="small"
          color="warning"
          variant={readOnly ? 'filled' : 'tonal'}
          onClick={() => setReadOnly((prev) => !prev)}
        >
          {t.toggleReadonly}
        </Button>
      </div>
      <p className="demo-status">{status || t.notSubmitted}</p>
    </section>
  )
}
