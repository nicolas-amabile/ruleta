import type { Collection } from '../types'
import { NameForm } from './NameForm'

interface ItemEditorProps {
  collection: Collection
  onAddItem: (label: string) => void
  onRemoveItem: (id: string) => void
  onDeleteCollection: () => void
}

export function ItemEditor({
  collection,
  onAddItem,
  onRemoveItem,
  onDeleteCollection,
}: ItemEditorProps) {
  return (
    <section className="editor" aria-labelledby="items-title">
      <div className="editor__header">
        <h2 id="items-title">{collection.name}</h2>
        <button
          type="button"
          className="text-btn text-btn--danger"
          onClick={onDeleteCollection}
        >
          Eliminar colección
        </button>
      </div>

      {collection.items.length === 0 ? (
        <p className="muted">Esta colección no tiene opciones.</p>
      ) : (
        <ul className="tags">
          {collection.items.map((item) => (
            <li key={item.id} className="tag">
              <span>{item.label}</span>
              <button
                type="button"
                className="tag__remove"
                aria-label={`Quitar ${item.label}`}
                onClick={() => onRemoveItem(item.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <NameForm
        label="Nueva opción"
        placeholder="Nueva opción"
        submitLabel="Agregar"
        existing={collection.items.map((item) => item.label)}
        onSubmit={onAddItem}
      />
    </section>
  )
}
