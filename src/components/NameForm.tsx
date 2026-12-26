import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { MAX_NAME_LENGTH, validateName } from '../state/validation'

interface NameFormProps {
  label: string
  placeholder: string
  submitLabel: string
  existing: string[]
  onSubmit: (value: string) => void
  /** Escape calls it. */
  onCancel?: () => void
  focusOnMount?: boolean
}

export function NameForm({
  label,
  placeholder,
  submitLabel,
  existing,
  onSubmit,
  onCancel,
  focusOnMount = false,
}: NameFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const errorId = useId()

  useEffect(() => {
    if (focusOnMount) inputRef.current?.focus()
  }, [focusOnMount])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const message = validateName(value, existing)
    setError(message)
    if (message) return
    onSubmit(value.trim())
    setValue('')
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape' && onCancel) onCancel()
  }

  return (
    <form className="name-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="visually-hidden">
        {label}
      </label>
      <div className="name-form__row">
        <input
          ref={inputRef}
          id={inputId}
          className="input"
          type="text"
          value={value}
          placeholder={placeholder}
          maxLength={MAX_NAME_LENGTH + 10}
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setValue(event.target.value)
            if (error) setError(null)
          }}
          onKeyDown={handleKeyDown}
        />
        <button type="submit" className="text-btn">
          {submitLabel}
        </button>
      </div>
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
