import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { STORAGE_KEY } from './state/storage'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App', () => {
  it('shows the default collections with the first one selected', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: 'Una para la semana' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Destino' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(screen.getByRole('button', { name: 'Quitar Cine' })).toBeInTheDocument()
  })

  it('switches collection', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Destino' }))
    expect(screen.getByRole('button', { name: 'Destino' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Quitar Rocha' })).toBeInTheDocument()
  })

  it('adds and removes an item and persists it', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('Nueva opción'), 'Leer')
    await user.click(screen.getByRole('button', { name: 'Agregar' }))
    expect(screen.getByRole('button', { name: 'Quitar Leer' })).toBeInTheDocument()
    expect(localStorage.getItem(STORAGE_KEY)).toContain('Leer')

    await user.click(screen.getByRole('button', { name: 'Quitar Leer' }))
    expect(screen.queryByRole('button', { name: 'Quitar Leer' })).not.toBeInTheDocument()
  })

  it('rejects duplicate items', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('Nueva opción'), 'cine')
    await user.click(screen.getByRole('button', { name: 'Agregar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Ya existe.')
  })

  it('creates a collection and selects it', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Nueva colección' }))
    await user.type(screen.getByLabelText('Nombre de la nueva colección'), 'Cena')
    await user.click(screen.getByRole('button', { name: 'Crear' }))
    expect(screen.getByRole('button', { name: 'Cena' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByText('Esta colección no tiene opciones.')).toBeInTheDocument()
    expect(
      screen.queryByLabelText('Nombre de la nueva colección'),
    ).not.toBeInTheDocument()
  })

  it('shows the new-collection input only after pressing +, and Escape closes it', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(
      screen.queryByLabelText('Nombre de la nueva colección'),
    ).not.toBeInTheDocument()
    const toggle = screen.getByRole('button', { name: 'Nueva colección' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByLabelText('Nombre de la nueva colección')).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(
      screen.queryByLabelText('Nombre de la nueva colección'),
    ).not.toBeInTheDocument()
  })

  it('deletes a collection after confirmation', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Eliminar colección' }))
    expect(
      screen.queryByRole('button', { name: 'Una para la semana' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Destino' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('keeps the collection when deletion is cancelled', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Eliminar colección' }))
    expect(screen.getByRole('button', { name: 'Una para la semana' })).toBeInTheDocument()
  })

  it('restores the defaults', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Eliminar colección' }))
    await user.click(screen.getByRole('button', { name: 'Restaurar valores originales' }))
    expect(screen.getByRole('button', { name: 'Una para la semana' })).toBeInTheDocument()
  })

  it('loads previously saved data', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        collections: [{ id: 'a', name: 'Guardada', items: [{ id: '1', label: 'Uno' }] }],
        selectedId: 'a',
      }),
    )
    render(<App />)
    expect(screen.getByRole('button', { name: 'Guardada' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Destino' })).not.toBeInTheDocument()
  })

  it('spins and announces a result', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    window.matchMedia = vi
      .fn()
      .mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia
    const user = userEvent.setup()
    render(<App />)
    const hub = screen.getByRole('button', { name: 'Girar la ruleta' })
    expect(hub).toHaveTextContent('Girar')
    await user.click(hub)
    expect(hub).toHaveTextContent('Cine')
    expect(screen.getByRole('status')).toHaveTextContent('Salió Cine')
  })
})
