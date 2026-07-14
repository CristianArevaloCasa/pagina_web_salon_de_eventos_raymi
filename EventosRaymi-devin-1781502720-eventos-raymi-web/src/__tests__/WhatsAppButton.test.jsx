import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import WhatsAppButton from '../components/WhatsAppButton'
import { CONTACT } from '../data'

describe('WhatsAppButton', () => {
  it('links to the wa.me chat using the raw phone number', () => {
    render(<WhatsAppButton />)
    const link = screen.getByRole('link', { name: 'Chatear por WhatsApp' })
    expect(link).toHaveAttribute('href', `https://wa.me/${CONTACT.phoneRaw}`)
  })

  it('opens in a new tab safely', () => {
    render(<WhatsAppButton />)
    const link = screen.getByRole('link', { name: 'Chatear por WhatsApp' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
