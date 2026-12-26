import { createDefaultState } from '../data/defaults'
import type { AppState } from '../types'

export const STORAGE_KEY = 'ruleta:v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isValidState(value: unknown): value is AppState {
  if (!isRecord(value) || !Array.isArray(value.collections)) return false
  const { collections, selectedId } = value
  const validCollections = collections.every(
    (c) =>
      isRecord(c) &&
      typeof c.id === 'string' &&
      typeof c.name === 'string' &&
      Array.isArray(c.items) &&
      c.items.every(
        (item) =>
          isRecord(item) && typeof item.id === 'string' && typeof item.label === 'string',
      ),
  )
  return (
    validCollections &&
    (selectedId === null ||
      (typeof selectedId === 'string' && collections.some((c) => c.id === selectedId)))
  )
}

/** Reads the saved state; falls back to defaults when missing, corrupt or unavailable. */
export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isValidState(parsed)) return parsed
    }
  } catch {
    // Storage blocked or invalid JSON: use defaults.
  }
  return createDefaultState()
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Quota exceeded or storage blocked: the app keeps working in memory.
  }
}
