import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import PackageCard from '../components/PackageCard'

const basePkg = {
  name: 'PREMIUM',
  price: 'S/ 2,800',
  featured: true,
  img: '/images/paquete-premium.jpg',
  features: ['Salón hasta 200 personas', 'Catering incluido'],
}

const renderCard = (pkg) =>
  render(
    <MemoryRouter>
      <PackageCard pkg={pkg} />
    </MemoryRouter>,
  )

describe('PackageCard', () => {
  it('shows the package name, price and image', () => {
    renderCard(basePkg)
    expect(screen.getByText('PREMIUM')).toBeInTheDocument()
    expect(screen.getByText('S/ 2,800')).toBeInTheDocument()
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', '/images/paquete-premium.jpg')
    expect(img).toHaveAttribute('alt', 'PREMIUM')
  })

  it('renders one list item per feature', () => {
    renderCard(basePkg)
    for (const f of basePkg.features) {
      expect(screen.getByText(f)).toBeInTheDocument()
    }
    expect(screen.getAllByRole('listitem')).toHaveLength(basePkg.features.length)
  })

  it('links the select button to the reservas route', () => {
    renderCard(basePkg)
    const link = screen.getByRole('link', { name: 'Seleccionar' })
    expect(link).toHaveAttribute('href', '/reservas')
  })

  it('uses the gold button style for featured packages', () => {
    renderCard(basePkg)
    expect(screen.getByRole('link', { name: 'Seleccionar' })).toHaveClass('btn-gold')
  })

  it('uses the navy button style for non-featured packages', () => {
    renderCard({ ...basePkg, featured: false })
    expect(screen.getByRole('link', { name: 'Seleccionar' })).toHaveClass('btn-navy')
  })
})
