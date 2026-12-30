import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vite-plus/test'
import { FieldDecorator } from './index'

describe('FieldDecorator', () => {
  it('uses component text and blur tokens for root, affix, label, and outlined fieldset', () => {
    const { container } = render(
      <FieldDecorator
        variant="outlined"
        size="normal"
        label="Name"
        prefix={<span>@</span>}
        focused={false}
        floating={false}
      >
        <input aria-label="Name" />
      </FieldDecorator>,
    )

    expect(container.firstElementChild).toHaveClass('text-[var(--field-decorator-text-color)]')
    expect(screen.getByText('@').parentElement).toHaveClass(
      'text-[var(--field-decorator-text-color)]',
    )
    expect(container.querySelector('label')).toHaveClass('text-[var(--field-decorator-blur-color)]')
    expect(container.querySelector('fieldset')).toHaveClass(
      'border-[var(--field-decorator-blur-color)]',
    )
  })

  it('uses the blur token for the standard underline', () => {
    const { container } = render(
      <FieldDecorator variant="standard" size="normal" focused={false} floating={false}>
        <input aria-label="Name" />
      </FieldDecorator>,
    )

    expect(container.querySelector('span[aria-hidden="true"]')).toHaveClass(
      'bg-[var(--field-decorator-blur-color)]',
    )
  })
})
