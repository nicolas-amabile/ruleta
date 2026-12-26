import { useEffect, useRef, useState } from 'react'
import type { Collection } from '../types'
import { NameForm } from './NameForm'

interface CollectionPickerProps {
  collections: Collection[]
  selectedId: string | null
  onSelect: (id: string) => void
  onAdd: (name: string) => void
}

export function CollectionPicker({
  collections,
  selectedId,
  onSelect,
  onAdd,
}: CollectionPickerProps) {
  const [adding, setAdding] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)

  // The row scrolls horizontally when it grows: keep the selected one visible.
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView?.({ inline: 'nearest', block: 'nearest' })
  }, [selectedId])

  return (
    <nav className="collections" aria-label="Colecciones">
      <div className="collections__bar">
        <ul className="collections__list" ref={listRef}>
          {collections.map((collection) => (
            <li key={collection.id}>
              <button
                type="button"
                className="tab"
                aria-pressed={collection.id === selectedId}
                onClick={() => onSelect(collection.id)}
              >
                {collection.name}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="add-btn"
          aria-label="Nueva colección"
          aria-expanded={adding}
          onClick={() => setAdding((open) => !open)}
        >
          +
        </button>
      </div>

      {collections.length === 0 && !adding && (
        <p className="muted">No hay colecciones. Creá una con +.</p>
      )}

      {adding && (
        <NameForm
          label="Nombre de la nueva colección"
          placeholder="Nombre de la colección"
          submitLabel="Crear"
          existing={collections.map((c) => c.name)}
          onSubmit={(name) => {
            onAdd(name)
            setAdding(false)
          }}
          onCancel={() => setAdding(false)}
          focusOnMount
        />
      )}
    </nav>
  )
}
