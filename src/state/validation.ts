export const MAX_NAME_LENGTH = 40

/** Returns an error message in Spanish, or null when the value is acceptable. */
export function validateName(raw: string, existing: string[]): string | null {
  const value = raw.trim()
  if (!value) return 'Escribí un nombre.'
  if (value.length > MAX_NAME_LENGTH) return `Máximo ${MAX_NAME_LENGTH} caracteres.`
  const lower = value.toLocaleLowerCase()
  if (existing.some((name) => name.trim().toLocaleLowerCase() === lower)) {
    return 'Ya existe.'
  }
  return null
}
