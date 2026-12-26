export interface Item {
  id: string
  label: string
}

export interface Collection {
  id: string
  name: string
  items: Item[]
}

export interface AppState {
  collections: Collection[]
  selectedId: string | null
}
