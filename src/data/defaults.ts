import type { AppState, Collection } from '../types'

function collection(id: string, name: string, labels: string[]): Collection {
  return {
    id,
    name,
    items: labels.map((label, index) => ({ id: `${id}-${index}`, label })),
  }
}

export function createDefaultState(): AppState {
  const collections = [
    collection('semana', 'Una para la semana', [
      'Cine',
      'Cocinar',
      'Bailar',
      'Dibujar/pintar',
      'Jugar',
      'Conocer un lugar nuevo',
      'Hacer música',
    ]),
    collection('destino', 'Destino', [
      'Artigas',
      'Canelones',
      'Cerro Largo',
      'Colonia',
      'Durazno',
      'Flores',
      'Florida',
      'Lavalleja',
      'Maldonado',
      'Paysandú',
      'Río Negro',
      'Rivera',
      'Rocha',
      'Salto',
      'San José',
      'Soriano',
      'Tacuarembó',
      'Treinta y Tres',
    ]),
  ]
  return { collections, selectedId: collections[0]?.id ?? null }
}
