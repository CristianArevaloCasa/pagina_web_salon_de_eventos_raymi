import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Icon from '../components/Icon'

const getSvg = (container) => container.querySelector('svg')

describe('Icon', () => {
  it('renders an aria-hidden svg with the standard viewBox', () => {
    const { container } = render(<Icon name="check" />)
    const svg = getSvg(container)
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24')
  })

  it('applies the default className when none is provided', () => {
    const { container } = render(<Icon name="check" />)
    expect(getSvg(container)).toHaveClass('h-6', 'w-6')
  })

  it('applies a custom className and stroke width', () => {
    const { container } = render(<Icon name="phone" className="h-10 w-10 text-gold" stroke={3} />)
    const svg = getSvg(container)
    expect(svg).toHaveClass('h-10', 'w-10', 'text-gold')
    expect(svg).toHaveAttribute('stroke-width', '3')
  })

  it('renders inner path markup for a known icon name', () => {
    const { container } = render(<Icon name="users" />)
    expect(getSvg(container).querySelectorAll('path').length).toBeGreaterThan(0)
  })

  it('renders an empty svg for an unknown icon name', () => {
    const { container } = render(<Icon name="does-not-exist" />)
    const svg = getSvg(container)
    expect(svg).toBeInTheDocument()
    expect(svg.querySelectorAll('path, circle, rect')).toHaveLength(0)
  })
})
