import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Logo from '../components/Logo'
import { CONTACT } from '../data'

const renderLogo = (props) =>
  render(
    <MemoryRouter>
      <Logo {...props} />
    </MemoryRouter>,
  )

describe('Logo', () => {
  it('shows the brand and name from CONTACT', () => {
    renderLogo()
    expect(screen.getByText(CONTACT.brand)).toBeInTheDocument()
    expect(screen.getByText(CONTACT.name)).toBeInTheDocument()
  })

  it('links to home by default', () => {
    renderLogo()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/')
  })

  it('links to a custom destination when the "to" prop is given', () => {
    renderLogo({ to: '/servicios' })
    expect(screen.getByRole('link')).toHaveAttribute('href', '/servicios')
  })

  it('uses navy text for the name when dark is true', () => {
    renderLogo({ dark: true })
    expect(screen.getByText(CONTACT.name)).toHaveClass('text-navy')
  })

  it('uses white text for the name by default', () => {
    renderLogo()
    expect(screen.getByText(CONTACT.name)).toHaveClass('text-white')
  })
})
