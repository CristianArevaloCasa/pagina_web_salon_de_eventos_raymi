import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Servicios from '../pages/Servicios'
import Paquetes from '../pages/Paquetes'
import { packages, services, heroFeatures } from '../data'

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('Home', () => {
  it('renders the hero call-to-action links', () => {
    renderWithRouter(<Home />)
    expect(screen.getByRole('link', { name: 'Ver Galería' })).toHaveAttribute('href', '/galeria')
    expect(screen.getAllByRole('link', { name: 'Reservar Ahora' }).length).toBeGreaterThan(0)
  })

  it('renders every hero feature title', () => {
    renderWithRouter(<Home />)
    for (const f of heroFeatures) {
      expect(screen.getByText(f.title)).toBeInTheDocument()
    }
  })

  it('renders a card for each package', () => {
    renderWithRouter(<Home />)
    for (const p of packages) {
      expect(screen.getByText(p.name)).toBeInTheDocument()
    }
  })
})

describe('Servicios', () => {
  it('renders the banner heading and every service', () => {
    renderWithRouter(<Servicios />)
    expect(screen.getByRole('heading', { name: 'Nuestros Servicios' })).toBeInTheDocument()
    for (const s of services) {
      expect(screen.getByText(s.title)).toBeInTheDocument()
    }
  })

  it('links the CTA to the reservas route', () => {
    renderWithRouter(<Servicios />)
    expect(screen.getByRole('link', { name: /Reservar Ahora/i })).toHaveAttribute('href', '/reservas')
  })
})

describe('Paquetes', () => {
  it('renders a card for each package', () => {
    renderWithRouter(<Paquetes />)
    for (const p of packages) {
      expect(screen.getByText(p.name)).toBeInTheDocument()
    }
    expect(screen.getAllByRole('link', { name: 'Seleccionar' })).toHaveLength(packages.length)
  })

  it('links the custom-package note to the contacto route', () => {
    renderWithRouter(<Paquetes />)
    expect(
      screen.getByRole('link', { name: /Contáctanos para un paquete a medida/i }),
    ).toHaveAttribute('href', '/contacto')
  })
})
