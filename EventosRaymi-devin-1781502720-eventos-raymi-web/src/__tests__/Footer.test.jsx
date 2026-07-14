import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from '../components/Footer'
import { CONTACT } from '../data'

const renderFooter = () =>
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  )

describe('Footer', () => {
  it('renders the quick links', () => {
    renderFooter()
    expect(screen.getByRole('link', { name: 'Paquetes' })).toHaveAttribute('href', '/paquetes')
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute('href', '/servicios')
  })

  it('renders tel and mailto links from CONTACT', () => {
    renderFooter()
    expect(screen.getByRole('link', { name: CONTACT.phone })).toHaveAttribute(
      'href',
      `tel:${CONTACT.phoneRaw}`,
    )
    expect(screen.getByRole('link', { name: CONTACT.email })).toHaveAttribute(
      'href',
      `mailto:${CONTACT.email}`,
    )
  })

  it('shows the current year in the copyright notice', () => {
    renderFooter()
    const year = String(new Date().getFullYear())
    expect(screen.getByText(new RegExp(`© ${year} Salón de Eventos RAYMI`))).toBeInTheDocument()
  })
})
