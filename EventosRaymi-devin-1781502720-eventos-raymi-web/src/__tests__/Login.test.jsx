import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Login from '../pages/Login'

const renderLogin = () =>
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  )

describe('Login', () => {
  it('renders the sign-in form with email and password fields', () => {
    renderLogin()
    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('tu@correo.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'INGRESAR' })).toBeInTheDocument()
  })

  it('links back to home and to services from the side nav', () => {
    renderLogin()
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute('href', '/servicios')
  })

  it('does not navigate away when the form is submitted', async () => {
    const user = userEvent.setup()
    renderLogin()
    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'ana@correo.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'secret123')
    await user.click(screen.getByRole('button', { name: 'INGRESAR' }))
    // The form only prevents default; the fields remain rendered.
    expect(screen.getByRole('button', { name: 'INGRESAR' })).toBeInTheDocument()
  })
})
