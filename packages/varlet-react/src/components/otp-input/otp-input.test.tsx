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
      expect(input).toHaveClass('h-12', 'w-12', 'max-w-12', 'leading-[inherit]')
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

  it('supports digit and alphanumeric types with proper inputMode and filtering', () => {
    const onValueChange = vi.fn()
    const onInvalid = vi.fn()
    const { rerender } = render(
      <OtpInput
        length={4}
        type="digit"
        onValueChange={onValueChange}
        onValueInvalid={onInvalid}
        aria-label="Digit OTP"
      />,
    )

    let inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    expect(inputs[0]).toHaveAttribute('inputmode', 'numeric')
    fireEvent.paste(inputs[0], {
      clipboardData: { getData: () => '1a2b' },
    })
    expect(onValueChange).toHaveBeenLastCalledWith('12')

    rerender(
      <OtpInput
        length={4}
        type="alphanumeric"
        defaultValue=""
        onValueChange={onValueChange}
        aria-label="Alphanumeric OTP"
      />,
    )
    inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    expect(inputs[0]).toHaveAttribute('inputmode', 'text')
    fireEvent.paste(inputs[0], {
      clipboardData: { getData: () => 'A-1b!' },
    })
    expect(onValueChange).toHaveBeenLastCalledWith('A1b')
  })

  it('supports align start, center, and end classes', () => {
    const { container, rerender } = render(<OtpInput length={4} align="start" />)
    expect(container.firstChild).toHaveAttribute('data-align', 'start')
    expect(container.querySelector('[role="group"]')).toHaveClass('justify-start', 'gap-2')

    rerender(<OtpInput length={4} align="center" />)
    expect(container.firstChild).toHaveAttribute('data-align', 'center')
    expect(container.querySelector('[role="group"]')).toHaveClass('justify-center')

    rerender(<OtpInput length={4} align="end" />)
    expect(container.firstChild).toHaveAttribute('data-align', 'end')
    expect(container.querySelector('[role="group"]')).toHaveClass('justify-end')
  })

  it('supports allowPaste=false, pasteTransform, onPaste, maskSymbol, gutter, and rest forwarding', () => {
    const onValueChange = vi.fn()
    const onPaste = vi.fn()
    const onComplete = vi.fn()
    const { rerender } = render(
      <OtpInput
        data-testid="otp-root"
        length={4}
        allowPaste={false}
        gutter={12}
        onValueChange={onValueChange}
        onPaste={onPaste}
        aria-label="OTP"
      />,
    )

    const root = screen.getByTestId('otp-root')
    const group = root.querySelector('[role="group"]') as HTMLElement
    expect(group.style.gap).toBe('12px')

    let inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    fireEvent.paste(inputs[0], {
      clipboardData: { getData: () => '1234' },
    })
    expect(onValueChange).not.toHaveBeenCalled()
    expect(onPaste).not.toHaveBeenCalled()

    rerender(
      <OtpInput
        data-testid="otp-root"
        length={4}
        allowPaste
        pasteTransform={(raw) => raw.replaceAll('-', '')}
        onValueChange={onValueChange}
        onPaste={onPaste}
        onComplete={onComplete}
        aria-label="OTP"
      />,
    )
    inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    fireEvent.paste(inputs[0], {
      clipboardData: { getData: () => '12-34' },
    })
    expect(onPaste).toHaveBeenCalledWith('1234', expect.anything())
    expect(onValueChange).toHaveBeenCalledWith('1234')
    expect(onComplete).toHaveBeenCalledWith('1234')

    rerender(
      <OtpInput
        data-testid="otp-root"
        length={4}
        mask
        maskSymbol="*"
        value="12"
        aria-label="OTP"
      />,
    )
    const maskedOverlays = screen.getByTestId('otp-root').querySelectorAll('[data-mask-symbol="*"]')
    expect(maskedOverlays).toHaveLength(2)
    expect(maskedOverlays[0]).toHaveTextContent('*')
    const passwordInputs = document.querySelectorAll('input[type="password"]')
    expect(passwordInputs).toHaveLength(4)
    expect(passwordInputs[0]).toHaveClass('text-transparent', 'selection:text-transparent')
  })
})
