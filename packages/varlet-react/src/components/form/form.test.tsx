import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import type { StandardSchemaV1 } from '../../utils/validation'
import { Checkbox, CheckboxGroup } from '../checkbox'
import { Counter } from '../counter'
import { Input } from '../input'
import { Radio, RadioGroup } from '../radio'
import { SegmentedButton, SegmentedButtons } from '../segmented-buttons'
import { Select } from '../select'
import { Slider } from '../slider'
import { Switch } from '../switch'
import { Field, Form, useFormContext } from './index'
import type { FormHandle } from './index'

describe('Form & Field', () => {
  it('validates sync and async function rules via FormHandle ref', async () => {
    const formRef = createRef<FormHandle>()

    function TestForm() {
      const [username, setUsername] = useState('')
      const [email, setEmail] = useState('')

      return (
        <Form ref={formRef}>
          <Field
            name="username"
            label="Username"
            required
            value={username}
            rules={(val) => (String(val).trim().length > 0 ? true : 'Username is required')}
            onReset={() => setUsername('')}
          >
            <Input value={username} onValueChange={setUsername} />
          </Field>
          <Field
            name="email"
            label="Email"
            value={email}
            rules={[
              async (val) => {
                await Promise.resolve()
                return String(val).includes('@') ? true : 'Invalid email'
              },
            ]}
            onReset={() => setEmail('')}
          >
            <Input value={email} onValueChange={setEmail} />
          </Field>
        </Form>
      )
    }

    render(<TestForm />)

    let valid = true
    await act(async () => {
      valid = (await formRef.current?.validate()) ?? false
    })

    expect(valid).toBe(false)
    expect(screen.getByText('Username is required')).toBeInTheDocument()
    expect(screen.getByText('Invalid email')).toBeInTheDocument()

    act(() => {
      formRef.current?.resetValidation()
    })

    expect(screen.queryByText('Username is required')).not.toBeInTheDocument()
    expect(screen.queryByText('Invalid email')).not.toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/Username/), { target: { value: 'alice' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alice@example.com' } })

    await act(async () => {
      valid = (await formRef.current?.validate()) ?? false
    })

    expect(valid).toBe(true)

    act(() => {
      formRef.current?.reset()
    })

    expect(screen.getByLabelText(/Username/)).toHaveValue('')
    expect(screen.getByLabelText('Email')).toHaveValue('')
  })

  it('supports Standard Schema v1 (~standard) validators', async () => {
    const formRef = createRef<FormHandle>()
    const zodLikeSchema: StandardSchemaV1<string> = {
      '~standard': {
        version: 1,
        vendor: 'zod',
        validate: (val) => {
          if (typeof val === 'string' && val.length >= 6) {
            return { value: val }
          }
          return { issues: [{ message: 'Must be at least 6 characters' }] }
        },
      },
    }

    function SchemaForm() {
      const [password, setPassword] = useState('123')
      return (
        <Form ref={formRef}>
          <Field name="password" label="Password" value={password} rules={zodLikeSchema}>
            <Input type="password" value={password} onValueChange={setPassword} />
          </Field>
        </Form>
      )
    }

    render(<SchemaForm />)

    let valid = true
    await act(async () => {
      valid = (await formRef.current?.validate()) ?? false
    })

    expect(valid).toBe(false)
    expect(screen.getByText('Must be at least 6 characters')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Password'), { target: { value: '123456' } })

    await act(async () => {
      valid = (await formRef.current?.validate()) ?? false
    })

    expect(valid).toBe(true)
    expect(screen.queryByText('Must be at least 6 characters')).not.toBeInTheDocument()
  })

  it('calls onValidationSubmit on form submission and prevents native submit', async () => {
    const onValidationSubmit = vi.fn()
    const onSubmit = vi.fn()

    function SubmitForm() {
      const [name, setName] = useState('')
      return (
        <Form onSubmit={onSubmit} onValidationSubmit={onValidationSubmit}>
          <Field
            name="name"
            label="Name"
            value={name}
            rules={(val) => (val ? true : 'Name required')}
          >
            <Input value={name} onValueChange={setName} />
          </Field>
          <button type="submit">Submit</button>
        </Form>
      )
    }

    render(<SubmitForm />)
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

    await waitFor(() => {
      expect(onValidationSubmit).toHaveBeenCalledWith(false)
    })
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Name required')).toBeInTheDocument()
  })

  it('propagates disabled and readOnly via useFormContext to descendants', () => {
    function ContextReader() {
      const ctx = useFormContext()
      return (
        <div data-testid="ctx">
          {String(ctx?.disabled)}-{String(ctx?.readOnly)}
        </div>
      )
    }

    render(
      <Form disabled readOnly>
        <ContextReader />
        <Input label="Disabled Input" defaultValue="hello" />
        <Select label="Disabled Select" options={[{ label: 'One', value: '1' }]} defaultValue="1" />
      </Form>,
    )

    expect(screen.getByTestId('ctx')).toHaveTextContent('true-true')
    expect(screen.getByLabelText('Disabled Input')).toBeDisabled()
    expect(screen.getByLabelText('Disabled Input')).toHaveAttribute('readonly')
    expect(screen.getByRole('combobox')).toHaveAttribute('data-disabled')
  })

  it('renders Field description, external errorMessage, and forwards ref', () => {
    const fieldRef = createRef<HTMLDivElement>()
    render(
      <Field
        ref={fieldRef}
        label="Bio"
        description="Tell us about yourself"
        errorMessage="Too short"
        classNames={{ error: 'custom-error' }}
      >
        <Input />
      </Field>,
    )

    expect(fieldRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('Tell us about yourself')).toBeInTheDocument()
    const errorEl = screen.getByText('Too short')
    expect(errorEl).toBeInTheDocument()
    expect(errorEl).toHaveClass('custom-error')
    expect(errorEl).toHaveClass('mr-1', 'text-danger')
    expect(errorEl.parentElement).toHaveClass('mt-1.5', 'text-xs', 'leading-[inherit]')
  })

  it('supports scrollToError, scrollToErrorOffsetY, onReset, extraMessage, and rest forwarding', async () => {
    const formRef = createRef<FormHandle>()
    const onReset = vi.fn()
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    const scrollIntoViewMock = vi.fn()

    function ScrollForm() {
      const [first, setFirst] = useState('')
      const [second, setSecond] = useState('')
      return (
        <Form
          ref={formRef}
          data-testid="my-form"
          scrollToError="start"
          scrollToErrorOffsetY={40}
          onReset={onReset}
        >
          <Field
            data-testid="field-first"
            name="first"
            label="First"
            value={first}
            extraMessage="0/10"
            classNames={{ extraMessage: 'custom-extra' }}
            rules={(val) => (val ? true : 'First required')}
            onReset={() => setFirst('')}
            ref={(el) => {
              if (el) {
                el.scrollIntoView = scrollIntoViewMock
              }
            }}
          >
            <Input value={first} onValueChange={setFirst} />
          </Field>
          <Field
            data-testid="field-second"
            name="second"
            label="Second"
            value={second}
            rules={(val) => (val ? true : 'Second required')}
            onReset={() => setSecond('')}
          >
            <Input value={second} onValueChange={setSecond} />
          </Field>
          <button type="reset">Reset</button>
        </Form>
      )
    }

    render(<ScrollForm />)
    expect(screen.getByTestId('my-form')).toBeInTheDocument()
    expect(screen.getByTestId('field-first')).toBeInTheDocument()
    expect(screen.getByText('0/10')).toHaveClass('custom-extra')
    expect(screen.getByText('0/10')).toHaveClass('ml-auto', 'text-right', 'text-on-surface-variant')

    await act(async () => {
      await formRef.current?.validate()
    })

    expect(scrollToSpy).toHaveBeenCalledWith({
      top: expect.any(Number),
      behavior: 'smooth',
    })

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(onReset).toHaveBeenCalledTimes(1)
    scrollToSpy.mockRestore()
  })

  it('propagates disabled and readOnly to RadioGroup, CheckboxGroup, Switch, Slider, Counter, and SegmentedButtons', () => {
    const onSegChange = vi.fn()
    const onSwitchChange = vi.fn()
    const onCounterChange = vi.fn()
    const onSliderChange = vi.fn()
    const onCheckboxChange = vi.fn()

    const { rerender } = render(
      <Form disabled>
        <RadioGroup aria-label="Radio group" defaultValue="a">
          <Radio value="a">A</Radio>
        </RadioGroup>
        <CheckboxGroup defaultValue={['x']} onValueChange={onCheckboxChange}>
          <Checkbox value="x">X</Checkbox>
        </CheckboxGroup>
        <Switch aria-label="Notify" onCheckedChange={onSwitchChange} />
        <Slider aria-label="Volume" defaultValue={30} onValueChange={onSliderChange} />
        <Counter defaultValue={2} onValueChange={onCounterChange} />
        <SegmentedButtons aria-label="Segments" defaultValue="one" onValueChange={onSegChange}>
          <SegmentedButton value="one">One</SegmentedButton>
          <SegmentedButton value="two">Two</SegmentedButton>
        </SegmentedButtons>
      </Form>,
    )

    expect(screen.getByRole('radio', { name: 'A' })).toBeDisabled()
    expect(screen.getByRole('checkbox', { name: 'X' })).toBeDisabled()
    expect(screen.getByRole('switch', { name: 'Notify' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Increment' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Decrement' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'One' })).toBeDisabled()

    rerender(
      <Form readOnly>
        <RadioGroup aria-label="Radio group" defaultValue="a">
          <Radio value="a">A</Radio>
        </RadioGroup>
        <CheckboxGroup defaultValue={['x']} onValueChange={onCheckboxChange}>
          <Checkbox value="x">X</Checkbox>
        </CheckboxGroup>
        <Switch aria-label="Notify" onCheckedChange={onSwitchChange} />
        <Slider aria-label="Volume" defaultValue={30} onValueChange={onSliderChange} />
        <Counter defaultValue={2} onValueChange={onCounterChange} />
        <SegmentedButtons aria-label="Segments" defaultValue="one" onValueChange={onSegChange}>
          <SegmentedButton value="one">One</SegmentedButton>
          <SegmentedButton value="two">Two</SegmentedButton>
        </SegmentedButtons>
      </Form>,
    )

    expect(screen.getByRole('radio', { name: 'A' })).toHaveAttribute('data-readonly', '')
    expect(screen.getByRole('checkbox', { name: 'X' })).toHaveAttribute('data-readonly', '')
    expect(screen.getByRole('switch', { name: 'Notify' })).toHaveAttribute('data-readonly', '')
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly')

    fireEvent.click(screen.getByRole('switch', { name: 'Notify' }))
    expect(onSwitchChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(onCounterChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Two' }))
    expect(onSegChange).not.toHaveBeenCalled()
    expect(screen.getByRole('group', { name: 'Segments' })).toHaveAttribute('data-readonly')
  })
})
