import { CollectionPicker } from './components/CollectionPicker'
import { ItemEditor } from './components/ItemEditor'
import { Wheel } from './components/Wheel'
import { useAppState } from './state/useAppState'

export default function App() {
  const [state, dispatch] = useAppState()
  const selected = state.collections.find((c) => c.id === state.selectedId) ?? null

  function deleteSelected() {
    if (!selected) return
    if (window.confirm(`¿Eliminar la colección "${selected.name}"?`)) {
      dispatch({ type: 'deleteCollection', id: selected.id })
    }
  }

  function restoreDefaults() {
    if (
      window.confirm(
        'Se perderán tus cambios y volverán las colecciones originales. ¿Continuar?',
      )
    ) {
      dispatch({ type: 'restoreDefaults' })
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Ruleta</h1>
      </header>

      <main className="app__main">
        <CollectionPicker
          collections={state.collections}
          selectedId={state.selectedId}
          onSelect={(id) => dispatch({ type: 'select', id })}
          onAdd={(name) =>
            dispatch({ type: 'addCollection', id: crypto.randomUUID(), name })
          }
        />

        {selected && (
          <>
            {/* Remount per collection so spin state never leaks between lists. */}
            <Wheel key={selected.id} items={selected.items} />
            <ItemEditor
              collection={selected}
              onAddItem={(label) =>
                dispatch({
                  type: 'addItem',
                  collectionId: selected.id,
                  id: crypto.randomUUID(),
                  label,
                })
              }
              onRemoveItem={(id) =>
                dispatch({ type: 'removeItem', collectionId: selected.id, id })
              }
              onDeleteCollection={deleteSelected}
            />
          </>
        )}
      </main>

      <footer className="app__footer">
        <button type="button" className="text-btn" onClick={restoreDefaults}>
          Restaurar valores originales
        </button>
      </footer>
    </div>
  )
}
