import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

describe('App routing', () => {
  it('renders the home page with layout chrome and the WhatsApp button', () => {
    renderAt('/')
    // Navbar CTA (layout) is present on the home route.
    expect(screen.getAllByRole('link', { name: 'Reservar Ahora' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Chatear por WhatsApp' })).toBeInTheDocument()
  })

  it('renders the contacto page for the /contacto route', () => {
    renderAt('/contacto')
    expect(screen.getByRole('heading', { name: 'Envíanos un mensaje' })).toBeInTheDocument()
  })

  it('renders the login page without the layout navbar', () => {
    renderAt('/login')
    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
    // The floating WhatsApp button lives inside Layout, so it is absent on /login.
    expect(screen.queryByRole('link', { name: 'Chatear por WhatsApp' })).not.toBeInTheDocument()
  })
})
