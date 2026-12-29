import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Col, Row } from './index'

describe('Layout (Row / Col)', () => {
  it('renders 24-column span and offset classes', () => {
    const colRef = createRef<HTMLDivElement>()
    render(
      <Row>
        <Col ref={colRef} span={12} offset={6}>
          Centered Half
        </Col>
      </Row>,
    )

    expect(colRef.current).toHaveClass('basis-[50%]', 'max-w-[50%]', 'ml-[25%]')
    expect(screen.getByText('Centered Half')).toBeInTheDocument()
  })

  it('applies horizontal and vertical gutter styles', () => {
    const rowRef = createRef<HTMLDivElement>()
    const colRef = createRef<HTMLDivElement>()
    render(
      <Row ref={rowRef} gutter={[16, 12]}>
        <Col ref={colRef} span={12}>
          A
        </Col>
        <Col span={12}>B</Col>
      </Row>,
    )

    expect(rowRef.current).toHaveStyle({
      marginLeft: 'calc(-16px / 2)',
      marginRight: 'calc(-16px / 2)',
      rowGap: '12px',
    })
    expect(colRef.current).toHaveStyle({
      paddingLeft: 'calc(16px / 2)',
      paddingRight: 'calc(16px / 2)',
    })
  })

  it('applies justify, align, direction, and responsive breakpoint classes', () => {
    const rowRef = createRef<HTMLDivElement>()
    const colRef = createRef<HTMLDivElement>()
    render(
      <Row ref={rowRef} justify="space-between" align="center" wrap={false}>
        <Col
          ref={colRef}
          span={24}
          direction="column"
          justify="center"
          align="end"
          xs={{ span: 12, offset: 0 }}
          sm={8}
          md={{ span: 6, offset: 2 }}
          lg={4}
          xl={0}
        >
          Responsive
        </Col>
      </Row>,
    )

    expect(rowRef.current).toHaveClass('justify-between', 'items-center', 'flex-nowrap')
    expect(colRef.current).toHaveClass(
      'flex-col',
      'justify-center',
      'items-end',
      'sm:basis-[33.333333%]',
      'md:basis-[25%]',
      'md:ml-[8.333333%]',
      'lg:basis-[16.666667%]',
      'xl:hidden',
    )
  })

  it('forwards click events and clamps out-of-range span', () => {
    const onRowClick = vi.fn()
    const onColClick = vi.fn()
    const colRef = createRef<HTMLDivElement>()

    render(
      <Row onClick={onRowClick}>
        <Col ref={colRef} span={30} onClick={onColClick}>
          Clamped
        </Col>
      </Row>,
    )

    expect(colRef.current).toHaveClass('basis-full', 'max-w-full')
    fireEvent.click(screen.getByText('Clamped'))
    expect(onColClick).toHaveBeenCalledTimes(1)
    expect(onRowClick).toHaveBeenCalledTimes(1)
  })
})
