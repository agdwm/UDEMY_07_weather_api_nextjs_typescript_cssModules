# UDEMY 07 · Weather API · React + TypeScript + CSS Modules

Proyecto personal de práctica del curso de Udemy.

La aplicación permite buscar el clima actual por ciudad consumiendo **WeatherAPI** a través de un formulario.

## Tecnologías

- React 19
- TypeScript
- Vite
- Sass + CSS Modules
- ESLint

## Características

- Búsqueda de clima por ciudad
- Consulta a `current.json` de WeatherAPI
- Manejo de estado de carga y errores
- Validación de variables de entorno en tiempo de ejecución
- Estilos modulares con CSS Modules

## Variables de entorno

1. Crea un archivo `.env` en la raíz del proyecto.
2. Usa `.env.example` como referencia.

Variables disponibles:

- `VITE_API_KEY` (requerida): API key de WeatherAPI.

Ejemplo:

```env
VITE_API_KEY=tu_api_key_real
```

## Instalación y ejecución

```bash
pnpm install
pnpm dev
```

La app se ejecutará en el host local que indique Vite (normalmente `http://localhost:5173`).

## Scripts

- `pnpm dev` → servidor de desarrollo
- `pnpm build` → build de producción
- `pnpm preview` → previsualizar build
- `pnpm lint` → ejecutar ESLint

## Nota

Este repositorio está orientado a práctica y aprendizaje sobre consumo de APIs con React + TypeScript y organización de estilos con CSS Modules.
