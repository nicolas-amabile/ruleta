# Ruleta

Ruleta de opciones con colecciones editables. React + TypeScript + Vite, instalable como PWA.

## Funciones

- Colecciones predefinidas: "Una para la semana" y "Destino" (los 18 departamentos de Uruguay excepto Montevideo).
- Crear y eliminar colecciones; agregar y quitar opciones.
- Los datos se guardan en `localStorage` sin vencimiento. No hay reinicio automático: el botón "Restaurar valores originales" vuelve a los datos por defecto.
- Rueda SVG con animación (respeta `prefers-reduced-motion`) y resultado anunciado a lectores de pantalla.
- PWA: manifest, service worker (funciona sin conexión) e íconos.

## Scripts

```sh
npm install
npm run dev            # servidor de desarrollo
npm run build          # type-check + build de producción en dist/
npm run preview        # sirve dist/ (útil para probar la instalación PWA)
npm test               # Vitest + Testing Library
npm run lint
npm run format:check
npm run generate-icons # regenera los PNG de public/ desde public/icon.svg
```

## Estructura

```
src/
  data/defaults.ts       colecciones por defecto
  state/                 reducer puro, storage, validación y hook useAppState
  lib/wheel.ts           geometría de la rueda y cálculo del giro
  components/            Wheel, CollectionPicker, ItemEditor, NameForm
```

`vite.config.ts` usa `base: './'`, así que el build funciona desde cualquier subruta.
