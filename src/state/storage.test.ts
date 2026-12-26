import { describe, expect, it } from 'vitest'
import { createDefaultState } from '../data/defaults'
import { loadState, saveState, STORAGE_KEY } from './storage'

describe('storage', () => {
  it('returns defaults when nothing is saved', () => {
    expect(loadState()).toEqual(createDefaultState())
  })

  it('round-trips a saved state', () => {
    const state = {
      collections: [{ id: 'a', name: 'A', items: [{ id: '1', label: 'Uno' }] }],
      selectedId: 'a',
    }
    saveState(state)
    expect(loadState()).toEqual(state)
  })

  it('falls back to defaults on invalid JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{not json')
    expect(loadState()).toEqual(createDefaultState())
  })

  it('falls back to defaults on a wrong shape', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ collections: [{ id: 1 }], selectedId: null }),
    )
    expect(loadState()).toEqual(createDefaultState())
  })

  it('rejects a selectedId that points to no collection', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ collections: [], selectedId: 'ghost' }),
    )
    expect(loadState()).toEqual(createDefaultState())
  })
})
