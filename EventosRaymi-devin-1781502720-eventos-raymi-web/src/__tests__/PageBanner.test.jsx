import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PageBanner from '../components/PageBanner'

describe('PageBanner', () => {
  it('renders eyebrow, title and subtitle', () => {
    render(<PageBanner eyebrow="Lo que ofrecemos" title="Nuestros Servicios" subtitle="Sub" />)
    expect(screen.getByText('Lo que ofrecemos')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Nuestros Servicios' })).toBeInTheDocument()
    expect(screen.getByText('Sub')).toBeInTheDocument()
  })

  it('omits the subtitle paragraph when no subtitle is given', () => {
    render(<PageBanner eyebrow="E" title="T" />)
    expect(screen.getByRole('heading', { name: 'T' })).toBeInTheDocument()
    expect(screen.queryByText('Sub')).not.toBeInTheDocument()
  })
})
