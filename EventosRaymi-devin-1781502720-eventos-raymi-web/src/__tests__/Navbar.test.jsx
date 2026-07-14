import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Navbar from '../components/Navbar'

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  )

describe('Navbar', () => {
  it('renders every navigation link (desktop + hidden mobile menu)', () => {
    renderNavbar()
    // Each label exists in both the desktop nav and the mobile nav markup.
    expect(screen.getAllByRole('link', { name: 'Inicio' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Paquetes' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Contacto' }).length).toBeGreaterThan(0)
  })

  it('has call-to-action links to login and reservas', () => {
    renderNavbar()
    expect(screen.getAllByRole('link', { name: /Iniciar sesión/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Reservar Ahora' })).toHaveAttribute('href', '/reservas')
  })

  it('toggles the mobile menu open and closed', async () => {
    const user = userEvent.setup()
    renderNavbar()
    const toggle = screen.getByRole('button', { name: 'Abrir menú' })

    // Closed initially: the mobile-only "Reservar" CTA is not rendered.
    expect(screen.queryByRole('link', { name: 'Reservar' })).not.toBeInTheDocument()

    await user.click(toggle)
    expect(screen.getByRole('link', { name: 'Reservar' })).toBeInTheDocument()

    await user.click(toggle)
    expect(screen.queryByRole('link', { name: 'Reservar' })).not.toBeInTheDocument()
  })

  it('closes the mobile menu when a menu link is clicked', async () => {
    const user = userEvent.setup()
    renderNavbar()
    await user.click(screen.getByRole('button', { name: 'Abrir menú' }))
    const mobileReservar = screen.getByRole('link', { name: 'Reservar' })
    await user.click(mobileReservar)
    expect(screen.queryByRole('link', { name: 'Reservar' })).not.toBeInTheDocument()
  })
})
