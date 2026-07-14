import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contacto from '../pages/Contacto'
import { CONTACT } from '../data'

describe('Contacto', () => {
  it('renders the contact information from CONTACT', () => {
    render(<Contacto />)
    expect(screen.getByText(CONTACT.address)).toBeInTheDocument()
    expect(screen.getByText(CONTACT.phone)).toBeInTheDocument()
    expect(screen.getByText(CONTACT.email)).toBeInTheDocument()
  })

  it('links the WhatsApp CTA to the wa.me chat', () => {
    render(<Contacto />)
    const link = screen.getByRole('link', { name: /Chat por WhatsApp/i })
    expect(link).toHaveAttribute('href', `https://wa.me/${CONTACT.phoneRaw}`)
  })

  it('shows a success message after submitting a valid message', async () => {
    const user = userEvent.setup()
    render(<Contacto />)

    await user.type(screen.getByPlaceholderText('Tu nombre y apellido'), 'Ana Perez')
    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'ana@correo.com')
    await user.type(
      screen.getByPlaceholderText('Cuéntanos más sobre tu evento ....'),
      'Quiero cotizar una boda',
    )
    await user.click(screen.getByRole('button', { name: 'Enviar Mensaje' }))

    expect(screen.getByText('¡Mensaje enviado!')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar Mensaje' })).not.toBeInTheDocument()
  })
})
