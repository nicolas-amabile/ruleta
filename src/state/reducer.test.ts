import { describe, expect, it } from 'vitest'
import { createDefaultState } from '../data/defaults'
import { reducer } from './reducer'

describe('reducer', () => {
  it('starts with the two default collections', () => {
    const state = createDefaultState()
    expect(state.collections.map((c) => c.name)).toEqual([
      'Una para la semana',
      'Destino',
    ])
    expect(state.collections[0]?.items).toHaveLength(7)
    expect(state.collections[1]?.items).toHaveLength(18)
    expect(state.collections[1]?.items.map((i) => i.label)).not.toContain('Montevideo')
    expect(state.selectedId).toBe('semana')
  })

  it('selects an existing collection and ignores unknown ids', () => {
    const state = createDefaultState()
    expect(reducer(state, { type: 'select', id: 'destino' }).selectedId).toBe('destino')
    expect(reducer(state, { type: 'select', id: 'nope' })).toBe(state)
  })

  it('adds a collection, trims the name and selects it', () => {
    const next = reducer(createDefaultState(), {
      type: 'addCollection',
      id: 'x',
      name: '  Cena  ',
    })
    expect(next.collections.at(-1)).toEqual({ id: 'x', name: 'Cena', items: [] })
    expect(next.selectedId).toBe('x')
  })

  it('deletes the selected collection and falls back to the first remaining', () => {
    const next = reducer(createDefaultState(), { type: 'deleteCollection', id: 'semana' })
    expect(next.collections.map((c) => c.id)).toEqual(['destino'])
    expect(next.selectedId).toBe('destino')
  })

  it('keeps the selection when deleting another collection', () => {
    const next = reducer(createDefaultState(), {
      type: 'deleteCollection',
      id: 'destino',
    })
    expect(next.selectedId).toBe('semana')
  })

  it('ends with no selection when the last collection is deleted', () => {
    let state = createDefaultState()
    state = reducer(state, { type: 'deleteCollection', id: 'semana' })
    state = reducer(state, { type: 'deleteCollection', id: 'destino' })
    expect(state).toEqual({ collections: [], selectedId: null })
  })

  it('adds and removes items only within the target collection', () => {
    const added = reducer(createDefaultState(), {
      type: 'addItem',
      collectionId: 'semana',
      id: 'i1',
      label: ' Leer ',
    })
    expect(added.collections[0]?.items.at(-1)).toEqual({ id: 'i1', label: 'Leer' })
    expect(added.collections[1]?.items).toHaveLength(18)

    const removed = reducer(added, {
      type: 'removeItem',
      collectionId: 'semana',
      id: 'i1',
    })
    expect(removed.collections[0]?.items).toHaveLength(7)
  })

  it('restores defaults', () => {
    const changed = reducer(createDefaultState(), {
      type: 'deleteCollection',
      id: 'semana',
    })
    expect(reducer(changed, { type: 'restoreDefaults' })).toEqual(createDefaultState())
  })
})
