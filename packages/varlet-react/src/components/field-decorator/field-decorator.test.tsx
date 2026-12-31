import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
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

  it('aligns outlined fieldset top edge with wrapper when no label is rendered', () => {
    const { container, rerender } = render(
      <FieldDecorator variant="outlined" size="small" focused={false} floating={false}>
        <input aria-label="Small no label" />
      </FieldDecorator>,
    )

    const fieldset = container.querySelector('fieldset')
    expect(fieldset).toHaveClass('top-0')
    expect(fieldset).not.toHaveClass('-top-[7.5px]')
    expect(fieldset).not.toHaveClass('-top-[9px]')

    rerender(
      <FieldDecorator
        variant="outlined"
        size="small"
        label="Small"
        focused={false}
        floating={false}
      >
        <input aria-label="Small" />
      </FieldDecorator>,
    )
    expect(container.querySelector('fieldset')).toHaveClass('-top-[7.5px]')

    rerender(
      <FieldDecorator
        variant="outlined"
        size="normal"
        label="Normal"
        focused={false}
        floating={false}
      >
        <input aria-label="Normal" />
      </FieldDecorator>,
    )
    expect(container.querySelector('fieldset')).toHaveClass('-top-[9px]')
  })

  it('forwards wrapperRef to the inner control wrapper element', () => {
    const wrapperRef = createRef<HTMLDivElement>()
    render(
      <FieldDecorator
        variant="filled"
        size="normal"
        label="Field"
        focused={false}
        floating={false}
        wrapperRef={wrapperRef}
      >
        <input aria-label="Field" />
      </FieldDecorator>,
    )

    expect(wrapperRef.current).toBeInstanceOf(HTMLDivElement)
    expect(wrapperRef.current).toHaveClass('relative', 'flex', 'w-full')
  })
})
