import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  AutoComplete,
  Button,
  Checkbox,
  CheckboxGroup,
  Counter,
  Field,
  Form,
  Input,
  Radio,
  RadioGroup,
  Rate,
  SegmentedButton,
  SegmentedButtons,
  Select,
  Slider,
  Switch,
  snackbar,
} from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const EMAIL_SUFFIXES = ['@qq.com', '@163.com', '@gmail.com']

const ZH = {
  example: '表单示例',
  username: '请输入用户名',
  usernameMessage: '用户名不能为空',
  password: '请输入密码',
  passwordMessage: '密码不能为空',
  passwordMinLengthMessage: '密码长度不能低于8位',
  email: '请输入邮箱',
  emailMessage: '邮箱不能为空',
  department: '请选择部门',
  departmentMessage: '必须选一个部门',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
  departmentUnit: '部',
  group: '请选择组织',
  groupMessage: '至少选择一个组织',
  groupUnit: '组',
  day: '天',
  week: '周',
  month: '月',
  periodMessage: '必须选择一个周期',
  genderMessage: '必须选择一个性别',
  male: '男',
  female: '女',
  rateMessage: '必须大于2',
  likeMessage: '至少选择一个爱好',
  licenseMessage: '您必须开启',
  countMessage: '必须大于10',
  rangeMessage: '必须大于10',
  controller: '表单控制',
  reset: '清空表单',
  resetValidation: '清空验证',
  validate: '触发验证',
  disabled: '表单禁用',
  readonly: '表单只读',
  passed: '校验通过',
  failed: '请修正高亮的错误项',
}

const EN = {
  example: 'Form Example',
  username: 'Please input username',
  usernameMessage: 'The username cannot be empty',
  password: 'Please input password',
  passwordMessage: 'The password cannot be empty',
  passwordMinLengthMessage: 'The password cannot be less than 8 characters',
  email: 'Please input email',
  emailMessage: 'The email cannot be empty',
  department: 'Please select department',
  departmentMessage: 'The select cannot be empty',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
  departmentUnit: ' department',
  group: 'Please select group',
  groupMessage: 'The select cannot be empty',
  groupUnit: ' group',
  day: 'Day',
  week: 'Week',
  month: 'Month',
  periodMessage: 'A period must be selected',
  genderMessage: 'The gender cannot be empty',
  male: 'Male',
  female: 'Female',
  rateMessage: 'It has to be greater than 2',
  likeMessage: 'The select cannot be empty',
  licenseMessage: 'You must turn on',
  countMessage: 'It has to be greater than 10',
  rangeMessage: 'It has to be greater than 10',
  controller: 'Form control',
  reset: 'Empty form',
  resetValidation: 'Empty the validation',
  validate: 'Trigger validation',
  disabled: 'Form disabled',
  readonly: 'Form readonly',
  passed: 'Validation passed',
  failed: 'Please fix the highlighted errors',
}

export default function FormBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [disabled, setDisabled] = useState(false)
  const [readOnly, setReadOnly] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [group, setGroup] = useState<string[]>([])
  const [period, setPeriod] = useState('')
  const [gender, setGender] = useState<string | number>('')
  const [like, setLike] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [license, setLicense] = useState(false)
  const [count, setCount] = useState<number | null>(0)
  const [range, setRange] = useState(0)
  const t = useDemoLocale(ZH, EN)

  const [emailPrefix = ''] = email.split('@')
  const emailOptions = EMAIL_SUFFIXES.map((suffix) => ({
    label: `${emailPrefix}${suffix}`,
    value: `${emailPrefix}${suffix}`,
  }))

  const departmentOptions = [
    { label: `${t.eat}${t.departmentUnit}`, value: 'eat' },
    { label: `${t.sleep}${t.departmentUnit}`, value: 'sleep' },
    { label: `${t.play}${t.departmentUnit}`, value: 'play' },
  ]

  const groupOptions = [
    { label: `${t.eat}${t.groupUnit}`, value: 'eat' },
    { label: `${t.sleep}${t.groupUnit}`, value: 'sleep' },
    { label: `${t.play}${t.groupUnit}`, value: 'play' },
  ]

  async function handleValidate(): Promise<void> {
    const valid = await formRef.current?.validate()
    if (valid) {
      snackbar.success(t.passed)
    } else {
      snackbar.warning(t.failed)
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.example}</h3>
      <Form ref={formRef} disabled={disabled} readOnly={readOnly} className="flex flex-col gap-4">
        <Field
          name="username"
          value={username}
          rules={(val) => (String(val ?? '').trim() ? true : t.usernameMessage)}
          onReset={() => setUsername('')}
        >
          <Input
            variant="outlined"
            placeholder={t.username}
            value={username}
            onValueChange={setUsername}
            clearable
          />
        </Field>

        <Field
          name="password"
          value={password}
          rules={[
            (val) => (String(val ?? '').length > 0 ? true : t.passwordMessage),
            (val) => (String(val ?? '').length >= 8 ? true : t.passwordMinLengthMessage),
          ]}
          onReset={() => setPassword('')}
        >
          <Input
            variant="outlined"
            type="password"
            placeholder={t.password}
            value={password}
            onValueChange={setPassword}
            clearable
          />
        </Field>

        <Field
          name="email"
          value={email}
          rules={(val) => (String(val ?? '').trim() ? true : t.emailMessage)}
          onReset={() => setEmail('')}
        >
          <AutoComplete
            variant="outlined"
            placeholder={t.email}
            options={emailOptions}
            value={email}
            onValueChange={setEmail}
          />
        </Field>

        <Field
          name="department"
          value={department}
          rules={(val) => (val ? true : t.departmentMessage)}
          onReset={() => setDepartment('')}
        >
          <Select
            variant="outlined"
            placeholder={t.department}
            options={departmentOptions}
            value={department}
            onValueChange={(next) => {
              if (typeof next === 'string') setDepartment(next)
            }}
          />
        </Field>

        <Field
          name="group"
          value={group}
          rules={(val) => (Array.isArray(val) && val.length >= 1 ? true : t.groupMessage)}
          onReset={() => setGroup([])}
        >
          <Select
            variant="outlined"
            multiple
            placeholder={t.group}
            options={groupOptions}
            value={group}
            onValueChange={(next) => {
              if (Array.isArray(next)) setGroup(next)
            }}
          />
        </Field>

        <Field
          name="period"
          value={period}
          rules={(val) => (val ? true : t.periodMessage)}
          onReset={() => setPeriod('')}
        >
          <SegmentedButtons value={period} onValueChange={(val) => setPeriod(String(val))}>
            <SegmentedButton value="day">{t.day}</SegmentedButton>
            <SegmentedButton value="week">{t.week}</SegmentedButton>
            <SegmentedButton value="month">{t.month}</SegmentedButton>
          </SegmentedButtons>
        </Field>

        <Field
          name="gender"
          value={gender}
          rules={(val) => (val ? true : t.genderMessage)}
          onReset={() => setGender('')}
        >
          <RadioGroup value={gender} onValueChange={setGender}>
            <Radio value="male">{t.male}</Radio>
            <Radio value="female">{t.female}</Radio>
          </RadioGroup>
        </Field>

        <Field
          name="like"
          value={like}
          rules={(val) => (Array.isArray(val) && val.length > 0 ? true : t.likeMessage)}
          onReset={() => setLike([])}
        >
          <CheckboxGroup value={like} onValueChange={setLike}>
            <Checkbox value="eat">{t.eat}</Checkbox>
            <Checkbox value="sleep">{t.sleep}</Checkbox>
            <Checkbox value="play">{t.play}</Checkbox>
          </CheckboxGroup>
        </Field>

        <Field
          name="score"
          value={score}
          rules={(val) => (Number(val) >= 3 ? true : t.rateMessage)}
          onReset={() => setScore(0)}
        >
          <Rate value={score} onValueChange={setScore} />
        </Field>

        <Field
          name="license"
          value={license}
          rules={(val) => (val === true ? true : t.licenseMessage)}
          onReset={() => setLicense(false)}
        >
          <Switch variant="md3" checked={license} onCheckedChange={setLicense} />
        </Field>

        <Field
          name="count"
          value={count}
          rules={(val) => (Number(val) > 10 ? true : t.countMessage)}
          onReset={() => setCount(0)}
        >
          <Counter value={count} onValueChange={setCount} min={0} max={20} />
        </Field>

        <Field
          name="range"
          value={range}
          rules={(val) => (Number(val) > 10 ? true : t.rangeMessage)}
          onReset={() => setRange(0)}
        >
          <Slider
            value={range}
            onValueChange={(next) => {
              if (typeof next === 'number') setRange(next)
            }}
          />
        </Field>
      </Form>

      <h3 className="demo-title">{t.controller}</h3>
      <div className="flex flex-col gap-3">
        <Button type="button" color="danger" block onClick={() => formRef.current?.reset()}>
          {t.reset}
        </Button>
        <Button
          type="button"
          color="warning"
          block
          onClick={() => formRef.current?.resetValidation()}
        >
          {t.resetValidation}
        </Button>
        <Button type="button" color="success" block onClick={() => void handleValidate()}>
          {t.validate}
        </Button>
        <Button type="button" color="info" block onClick={() => setDisabled((prev) => !prev)}>
          {t.disabled}
        </Button>
        <Button type="button" color="primary" block onClick={() => setReadOnly((prev) => !prev)}>
          {t.readonly}
        </Button>
      </div>
    </section>
  )
}
