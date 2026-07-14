import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Reservas from '../pages/Reservas'
import { CONTACT } from '../data'

describe('Reservas', () => {
  it('renders the request form heading and submit button', () => {
    render(<Reservas />)
    expect(screen.getByRole('heading', { name: 'Solicitar Reserva' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enviar Solicitud' })).toBeInTheDocument()
  })

  it('shows the reservation process steps and WhatsApp link', () => {
    render(<Reservas />)
    expect(screen.getByText('Envías tu solicitud')).toBeInTheDocument()
    expect(screen.getByText('¡Tu evento listo!')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Chatear ahora' })).toHaveAttribute(
      'href',
      `https://wa.me/${CONTACT.phoneRaw}`,
    )
  })

  it('shows a success message after submitting a valid form', async () => {
    const user = userEvent.setup()
    render(<Reservas />)

    await user.type(screen.getByPlaceholderText('Tu nombre y apellido'), 'Ana Perez')
    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'ana@correo.com')
    await user.type(screen.getByPlaceholderText('+51 ....'), '+51 999 999 999')
    await user.click(screen.getByRole('button', { name: 'Enviar Solicitud' }))

    expect(screen.getByText('¡Solicitud enviada!')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Enviar Solicitud' })).not.toBeInTheDocument()
  })
})
