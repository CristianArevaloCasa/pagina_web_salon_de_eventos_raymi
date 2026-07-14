import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Galeria from '../pages/Galeria'
import { gallery } from '../data'

const countFor = (cat) => gallery.filter((g) => g.cat === cat).length

describe('Galeria', () => {
  it('shows every photo under the default "Todos" filter', () => {
    render(<Galeria />)
    expect(screen.getAllByRole('img')).toHaveLength(gallery.length)
    expect(screen.getByText(new RegExp(`Mostrando ${gallery.length} fotos`))).toBeInTheDocument()
  })

  it('filters the photos when a category is selected', async () => {
    const user = userEvent.setup()
    render(<Galeria />)
    await user.click(screen.getByRole('button', { name: 'Boda' }))
    const expected = countFor('Boda')
    expect(screen.getAllByRole('img')).toHaveLength(expected)
    expect(screen.getByText(new RegExp(`Mostrando ${expected} fotos`))).toBeInTheDocument()
  })

  it('marks the selected category button as active', async () => {
    const user = userEvent.setup()
    render(<Galeria />)
    const bodaBtn = screen.getByRole('button', { name: 'Boda' })
    expect(bodaBtn).not.toHaveClass('bg-gold')
    await user.click(bodaBtn)
    expect(bodaBtn).toHaveClass('bg-gold')
  })

  it('returns to the full gallery when "Todos" is reselected', async () => {
    const user = userEvent.setup()
    render(<Galeria />)
    await user.click(screen.getByRole('button', { name: 'Quinceañera' }))
    expect(screen.getAllByRole('img')).toHaveLength(countFor('Quinceañera'))
    await user.click(screen.getByRole('button', { name: 'Todos' }))
    expect(screen.getAllByRole('img')).toHaveLength(gallery.length)
  })
})
