---
title: Astro y Tailwind, una combinación directa
description: Cómo se integran Tailwind CSS 4 y el plugin de tipografía en un proyecto de Astro.
pubDate: 2026-11-24
tags:
  - astro
  - tailwind
draft: false
---

Astro y Tailwind se llevan bien porque ambos trabajan con HTML y CSS al final del día. No hay un
runtime de componentes que interfiera: Tailwind genera las clases que usas y Astro las deja tal cual
en el HTML.

## Instalación

Con Tailwind 4 ya no hace falta el antiguo `@astrojs/tailwind`. Se usa el plugin oficial de Vite:

```bash
npm install tailwindcss @tailwindcss/vite
```

Después se registra en `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
```

## El CSS global

Todo el setup de Tailwind vive en una sola hoja de estilos:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}
```

El plugin de tipografía es clave para este blog: las clases `prose` dan formato automático al
contenido Markdown sin escribir estilos para cada etiqueta.

## Pros y contras

**A favor:**

- Menos configuración que con versiones anteriores.
- Los estilos están junto al marcado, así que es fácil ver qué afecta a qué.
- El contenido Markdown se estiliza con una sola clase.

**En contra:**

- Las clases largas pueden ensuciar el HTML.
- Conviene definir componentes o utilidades cuando un patrón se repite.

Para un blog como este, el equilibrio me parece correcto: Tailwind para la estructura y `prose`
para el texto.
