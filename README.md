# Misión M6 · El jefe final

Catálogo de películas con Next.js 16 (App Router), React 19 y Tailwind CSS v4.

## Uso de IA

Usé Gemini como consultora paso a paso para dividir la aplicación en 5 commits usando únicamente los patrones del PDF de la unidad (App Router, layouts anidados, ruta dinámica `[slug]`, Route Handlers y frontera servidor/cliente).

Ejemplos de prompts reales:
- *"¿Por qué cuando añado una película por `POST /api/peliculas` no me aparece luego al recargar `/peliculas` si estoy usando un array normal en un fichero compartido?"*
- *"Si `peliculas/page.js` es un Server Component y no puedo usar `useState` ni `onSubmit`, ¿cómo separo el formulario y el botón de favoritos sin convertir toda la página en `'use client'`?"*
- *"Al crear el proyecto con Tailwind v4 los enlaces de la barra de navegación apenas se ven sobre fondo claro porque el `globals.css` aplica estilos de modo oscuro, ¿qué debería dejar en ese archivo?"*

Al revisar la web en el navegador detecté que el `globals.css` que genera `create-next-app` por defecto activaba variables de modo oscuro que chocaban con las clases claras del layout y dejaban enlaces ilegibles; lo corregí limpiando `globals.css` para dejar únicamente `@import "tailwindcss";`.

## Autopsia

1. Guardé el array de películas en memoria dentro de `globalThis` (`src/lib/datos.js`) en vez de usar un `const peliculas = []` normal de módulo. Descarté el array de módulo porque Next.js empaqueta por separado las páginas y los Route Handlers, y sin `globalThis` las películas creadas mediante `POST /api/peliculas` no aparecerían en el listado.
2. Mantuve los layouts y las páginas (`/peliculas` y `/peliculas/[slug]`) como Server Components haciendo el `fetch` en servidor con `cache: 'no-store'`, y aislé `'use client'` únicamente en dos componentes hoja (`BotonFavorito` y `FormularioPelicula`). Descarté marcar las páginas enteras como cliente para no enviar JavaScript innecesario al navegador y respetar la frontera servidor/cliente del App Router.
