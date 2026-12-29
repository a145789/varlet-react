import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { OtpInput } from './index'

describe('OtpInput', () => {
  it('renders the requested number of slots and supports mask', () => {
    render(<OtpInput length={4} mask aria-label="Verification code" />)
    const inputs = screen.queryAllByRole('textbox')
    expect(inputs).toHaveLength(0)

    const allInputs = document.querySelectorAll('input[type="password"]')
    expect(allInputs).toHaveLength(4)
    for (const input of allInputs) {
      expect(input).toHaveAttribute('type', 'password')
    }
  })

  it('calls onValueChange and onComplete when filling via paste', () => {
    const onValueChange = vi.fn()
    const onComplete = vi.fn()
    render(
      <OtpInput
        length={4}
        onValueChange={onValueChange}
        onComplete={onComplete}
        aria-label="OTP"
      />,
    )

    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    expect(inputs).toHaveLength(4)

    fireEvent.paste(inputs[0], {
      clipboardData: {
        getData: () => '1234',
      },
    })

    expect(onValueChange).toHaveBeenCalledWith('1234')
    expect(onComplete).toHaveBeenCalledWith('1234')
    expect(inputs[0].value).toBe('1')
    expect(inputs[3].value).toBe('4')
  })

  it('supports controlled value, errorMessage, disabled, and readOnly', () => {
    const { rerender } = render(
      <OtpInput length={4} value="12" errorMessage="Invalid code" aria-label="OTP" />,
    )

    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    expect(inputs[0].value).toBe('1')
    expect(inputs[1].value).toBe('2')
    expect(inputs[2].value).toBe('')
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid code')

    rerender(<OtpInput length={4} value="12" disabled readOnly aria-label="OTP" />)
    for (const input of inputs) {
      expect(input).toBeDisabled()
      expect(input).toHaveAttribute('readonly')
    }
  })

  it('allows text input when type is text', () => {
    const onComplete = vi.fn()
    render(<OtpInput length={4} type="text" onComplete={onComplete} />)

    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    fireEvent.paste(inputs[0], {
      clipboardData: {
        getData: () => 'ab12',
      },
    })

    expect(onComplete).toHaveBeenCalledWith('ab12')
  })
})
